#!/usr/bin/env node
/* Werkzeug von Fundus.
 *
 * Wozu: Es rechnet die mechanischen Schritte eines Wiki-Ordners deterministisch aus (Prüfbericht,
 * Sitzungsstand, lokale Datenschutz-Inventur für den Bestand, wortgetreue [!ich]-Blöcke, sauberer
 * Versand-Export aus ausgaben/, Kalenderrechnung), damit der Agent nicht zählen, schätzen oder
 * Texte aus dem Gedächtnis kopieren muss.
 *
 * Das Werkzeug braucht kein Netz und keine Fremdpakete (nur Node-Bordmittel + „fundus-kern“ aus
 * ansicht/uebersicht.html). Alle Prüf- und Scan-Befehle lesen nur; einzig „export --out <ziel>“
 * schreibt eine vom Menschen angegebene Zieldatei.
 *
 * Aufruf:
 *   node agent/werkzeug/pruefen.js [--heute JJJJ-MM-TT] [ordner]
 *   node agent/werkzeug/pruefen.js pruefen [--heute JJJJ-MM-TT] [ordner]
 *   node agent/werkzeug/pruefen.js tag [JJJJ-MM-TT] [+n|-n]
 *   node agent/werkzeug/pruefen.js stand [--heute JJJJ-MM-TT] [--json] [ordner]
 *   node agent/werkzeug/pruefen.js bestand-scan [ordner] [--json]
 *   node agent/werkzeug/pruefen.js insert-ich <quelldatei> [--lines A-B | --match "text"]
 *   node agent/werkzeug/pruefen.js verify-ich <wikidatei> [--root <ordner>] [--json]
 *   node agent/werkzeug/pruefen.js export <ausgabedatei> [--out <ziel>]
 *   node agent/werkzeug/pruefen.js --help
 *
 * Ende: 0 bei Erfolg, 1 bei fehlgeschlagener Prüfung in verify-ich, 2 bei Aufruf- oder Laufzeitfehler.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');

const HILFE = [
  'Aufruf:',
  '  node agent/werkzeug/pruefen.js [--heute JJJJ-MM-TT] [ordner]                 Prüfbericht (Standard)',
  '  node agent/werkzeug/pruefen.js pruefen [--heute JJJJ-MM-TT] [ordner]         Prüfbericht (explizit)',
  '  node agent/werkzeug/pruefen.js tag [JJJJ-MM-TT] [+n|-n]                      Wochentag und Datumsabstand',
  '  node agent/werkzeug/pruefen.js stand [--heute JJJJ-MM-TT] [--json] [ordner]  Sitzungsstand und Übergabe-Zahlen',
  '  node agent/werkzeug/pruefen.js bestand-scan [ordner] [--json]                Lokale Bestands- & Datenschutzprüfung (.md, .txt, .docx)',
  '  node agent/werkzeug/pruefen.js insert-ich <quelle> [--lines A-B | --match "text"]  Wortgetreuen [!ich]-Block erzeugen',
  '  node agent/werkzeug/pruefen.js verify-ich <wikidatei> [--root <ordner>] [--json]   [!ich]-Blöcke gegen Rohdatei prüfen',
  '  node agent/werkzeug/pruefen.js export <ausgabe> [--out <ziel>]               Ausgabe ohne Frontmatter & Belege exportieren',
  '  node agent/werkzeug/pruefen.js --help                                        Diese Hilfe anzeigen'
].join('\n');

const BILD_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'avif', 'heic', 'tif', 'tiff']);
const MAX_TEXT_BYTES = 5 * 1024 * 1024;
const STANDARD_WURZEL = path.resolve(__dirname, '..', '..');

function abbruch(text) { process.stderr.write(text + '\n'); process.exit(2); }

function ladeKern() {
  const datei = path.join(STANDARD_WURZEL, 'ansicht', 'uebersicht.html');
  const html = fs.readFileSync(datei, 'utf8');
  const kern = /<script id="fundus-kern">([\s\S]*?)<\/script>/.exec(html);
  if (!kern) throw new Error('In ' + datei + ' fehlt das Skript „fundus-kern“.');
  const csp = /<meta\s+http-equiv=["']Content-Security-Policy["']\s+content=(["'])([\s\S]*?)\1/i.exec(html);
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(kern[1] + '\nthis.K = FundusKern;', ctx, { filename: 'fundus-kern' });
  return { K: ctx.K, referenz: { csp: csp ? csp[2] : '', kern: kern[1] } };
}

/* Alle Dateien des Ordners, nur lesend. Text nur, wo der Kern ihn braucht: .md, .txt in quellen/, HTML in eigen/ und
   ausgaben/. Ordner mit Punkt vorn und Verknüpfungen auf Ordner bleiben draußen. */
function dateien(wurzel) {
  const aus = [];
  (function lauf(dir, rel) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name.charAt(0) === '.') continue;
      const p = rel ? rel + '/' + e.name : e.name, abs = path.join(dir, e.name);
      if (e.isDirectory()) { lauf(abs, p); continue; }
      let st;
      try { st = fs.statSync(abs); } catch (err) { continue; }
      if (!st.isFile()) continue;
      const mitText = /\.md$/i.test(p) || (/\.html?$/i.test(p) && /^(eigen|ausgaben)\//.test(p)) || (/\.txt$/i.test(p) && /^quellen\//.test(p) && st.size <= 2097152);
      aus.push({ pfad: p, groesse: st.size, geaendert: st.mtimeMs, text: mitText ? fs.readFileSync(abs, 'utf8') : undefined });
    }
  })(wurzel, '');
  return aus;
}

function ladeVaultIndex(K, ordnerArg) {
  const wurzel = path.resolve(ordnerArg == null ? STANDARD_WURZEL : ordnerArg);
  if (!fs.existsSync(wurzel) || !fs.statSync(wurzel).isDirectory()) abbruch('Kein Ordner: ' + wurzel);
  const idx = K.baueIndex(path.basename(wurzel), dateien(wurzel));
  if (!idx.docs.some(function (d) { return d.zone === 'wiki'; })) abbruch('In ' + wurzel + ' liegt kein wiki/. Gemeint ist der Ordner, in dem AGENTS.md liegt.');
  return { wurzel, idx };
}

/* ---------- Protokoll-Hilfe (spiegelt logEintraege in fundus-kern) ---------- */

function parseLog(K, logDoc) {
  if (!logDoc) return { eintraege: [], letztesDatum: null, quellenSeitPruefung: 0 };
  const eintraege = [];
  let zaun = false, letztesDatum = null, quellenSeitPruefung = 0;
  String(logDoc.koerper || '').split('\n').forEach(function (z) {
    if (/^ {0,3}(`{3,}|~{3,})/.test(z)) { zaun = !zaun; return; }
    if (zaun || !/^##(\s|$)/.test(z)) return;
    const m = /^##\s+\[([^\]]*)\]\s*([^|]*?)\s*(?:\|\s*(.*?))?\s*$/.exec(z);
    if (!m) return;
    const d = K.datum(m[1]), vorgang = m[2].trim(), titel = (m[3] || '').trim();
    if (d) letztesDatum = d;
    if (vorgang === 'pruefen') quellenSeitPruefung = 0;
    else if (vorgang === 'aufnehmen') quellenSeitPruefung++;
    eintraege.push({ datum: d || null, vorgang, titel });
  });
  return { eintraege, letztesDatum, quellenSeitPruefung };
}

/* ---------- Unterbefehl: stand ---------- */

function cmdStand(K, referenz, arg) {
  let heute = K.heuteIso(), ordner = null, alsJson = false;
  for (let i = 0; i < arg.length; i++) {
    if (arg[i] === '--heute') { heute = K.datum(arg[++i] || ''); if (!heute) abbruch('--heute braucht ein Datum JJJJ-MM-TT.\n' + HILFE); }
    else if (arg[i] === '--json') alsJson = true;
    else if (arg[i] === '--help' || arg[i] === '-h' || arg[i] === '--hilfe') { process.stdout.write(HILFE + '\n'); return; }
    else if (arg[i].charAt(0) === '-' || ordner != null) abbruch('Unbekannte Angabe: ' + arg[i] + '\n' + HILFE);
    else ordner = arg[i];
  }
  const { idx } = ladeVaultIndex(K, ordner);
  const bericht = K.pruefbericht(idx, heute, referenz);
  const faell = K.faelligkeiten(idx, heute, 14);
  const ein = K.eingang(idx).map(function (d) { return d.pfad.replace(/^quellen\/eingang\//, ''); });
  const bestandZahl = idx.docs.filter(function (d) { return d.pfad.indexOf('quellen/bestand/') === 0; }).length;
  const wikiDocs = idx.docs.filter(function (d) { return d.zone === 'wiki' && d.istMd; });
  const nachTyp = Object.create(null);
  wikiDocs.forEach(function (d) { const t = d.typ || 'ohne Typ'; nachTyp[t] = (nachTyp[t] || 0) + 1; });
  const mods = K.module(idx).map(function (m) {
    return { name: m.name, titel: m.titel || m.name, version: m.version || '', pruefen_bis: m.pruefen_bis || '', lokal: !!m.lokal };
  });
  const luecken = K.offeneZeilen(idx.nachPfad['wiki/meta/luecken.md']) || [];
  const widersprueche = K.offeneZeilen(idx.nachPfad['wiki/meta/widersprueche.md']) || [];
  const log = parseLog(K, idx.nachPfad['wiki/log.md']);
  const quellenSeitPruefung = bericht.zahlen.quellenSeitPruefung;
  const naechstes = bericht.zahlen.naechstesPruefdatum ? {
    datum: bericht.zahlen.naechstesPruefdatum.datum,
    pfade: bericht.zahlen.naechstesPruefdatum.pfade.slice()
  } : null;

  const daten = {
    vault: idx.vault,
    heute,
    wochentag: K.wochentag(heute),
    letztesLogDatum: log.letztesDatum,
    eingang: { anzahl: ein.length, dateien: ein },
    bestand: { anzahl: bestandZahl },
    wiki: { gesamt: wikiDocs.length, nachTyp: Object.assign({}, nachTyp) },
    module: mods,
    lueckenOffen: { anzahl: luecken.length, eintraege: luecken },
    widerspruecheOffen: { anzahl: widersprueche.length, eintraege: widersprueche },
    faellig: faell.faellig,
    baldFaellig: faell.bald,
    naechstesPruefdatum: naechstes,
    quellenSeitPruefung,
    pruefungVorgeschlagen: quellenSeitPruefung >= 10 || faell.faellig.length > 0,
    uebergabeZeilen: bericht.zahlen.uebergabe
  };

  if (alsJson) {
    process.stdout.write(JSON.stringify(daten, null, 2) + '\n');
    return;
  }

  const typenText = Object.keys(nachTyp).sort().map(function (t) { return t + ' ' + nachTyp[t]; }).join(', ') || 'keine';
  const zeilen = [
    'Stand · ' + idx.vault + ' · heute ' + heute + ' (' + daten.wochentag + ')',
    '',
    '- Wiki-Seiten: ' + wikiDocs.length + ' (' + typenText + ')',
    '- Eingang (quellen/eingang/): ' + ein.length + (ein.length ? ' — ' + ein.join(', ') : ''),
    '- Bestand (quellen/bestand/): ' + bestandZahl,
    '- Module: ' + (mods.length ? mods.map(function (m) { return m.name + (m.titel && m.titel !== m.name ? ' („' + m.titel + '“)' : ''); }).join(', ') : 'keine'),
    '- Offene Lücken: ' + luecken.length,
    '- Offene Widersprüche: ' + widersprueche.length,
    '- Quellen seit letzter Prüfung: ' + quellenSeitPruefung + (daten.pruefungVorgeschlagen ? ' (Prüfung vorschlagen)' : ''),
    '- Letztes Datum in wiki/log.md: ' + (log.letztesDatum || 'keins'),
    '- Fällig: ' + (faell.faellig.length ? faell.faellig.map(function (e) { return e.pfad + ' (' + e.feld + ' ' + e.datum + ')'; }).join(', ') : 'nichts fällig'),
    '- Bald fällig (14 Tage): ' + (faell.bald.length ? faell.bald.map(function (e) { return e.pfad + ' (' + e.feld + ' ' + e.datum + ')'; }).join(', ') : 'nichts bald fällig'),
    '',
    'Zeilen für die Übergabe unter „Nicht vergessen“'
  ].concat(bericht.zahlen.uebergabe.map(function (z) { return '- ' + z; }));

  process.stdout.write(zeilen.join('\n') + '\n');
}

/* ---------- Minimaler nativer ZIP/DOCX-Leser (ohne Fremdpakete) ---------- */

function decodeXmlEntities(s) {
  return s.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, function (_, ent) {
    if (ent === 'amp') return '&';
    if (ent === 'lt') return '<';
    if (ent === 'gt') return '>';
    if (ent === 'quot') return '"';
    if (ent === 'apos') return "'";
    if (ent.charAt(0) === '#') {
      const code = ent.charAt(1).toLowerCase() === 'x' ? parseInt(ent.slice(2), 16) : parseInt(ent.slice(1), 10);
      return isNaN(code) ? '' : String.fromCodePoint(code);
    }
    return '';
  });
}

function xmlZuText(xml) {
  return decodeXmlEntities(
    xml
      .replace(/<w:tab\b[^>]*\/?>/gi, '\t')
      .replace(/<w:br\b[^>]*\/?>/gi, '\n')
      .replace(/<\/w:(?:p|tr)>/gi, '\n')
      .replace(/<\/w:tc>/gi, '\t')
      .replace(/<[^>]+>/g, '')
  );
}

function leseZipEintraege(buf, filterFn) {
  const ergebnis = [];
  if (buf.length < 22) throw new Error('Datei zu kurz für ZIP');
  // End of Central Directory (0x06054b50) rückwärts suchen
  const minOff = Math.max(0, buf.length - 65557);
  let eocd = -1;
  for (let i = buf.length - 22; i >= minOff; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd >= 0) {
    const anzahl = buf.readUInt16LE(eocd + 10);
    const cdStart = buf.readUInt32LE(eocd + 16);
    let pos = cdStart;
    for (let k = 0; k < anzahl && pos + 46 <= buf.length; k++) {
      if (buf.readUInt32LE(pos) !== 0x02014b50) break;
      const methode = buf.readUInt16LE(pos + 10);
      const kompGroesse = buf.readUInt32LE(pos + 20);
      const nameLen = buf.readUInt16LE(pos + 28);
      const extraLen = buf.readUInt16LE(pos + 30);
      const kommLen = buf.readUInt16LE(pos + 32);
      const lokalOff = buf.readUInt32LE(pos + 42);
      const name = buf.toString('utf8', pos + 46, pos + 46 + nameLen);
      pos += 46 + nameLen + extraLen + kommLen;
      if (!filterFn(name)) continue;
      if (lokalOff + 30 > buf.length || buf.readUInt32LE(lokalOff) !== 0x04034b50) continue;
      const lhNameLen = buf.readUInt16LE(lokalOff + 26);
      const lhExtraLen = buf.readUInt16LE(lokalOff + 28);
      const datenStart = lokalOff + 30 + lhNameLen + lhExtraLen;
      if (datenStart + kompGroesse > buf.length) continue;
      const roh = buf.subarray(datenStart, datenStart + kompGroesse);
      let inhalt;
      if (methode === 0) inhalt = roh;
      else if (methode === 8) inhalt = zlib.inflateRawSync(roh);
      else continue;
      ergebnis.push({ name, text: inhalt.toString('utf8') });
    }
    return ergebnis;
  }
  // Fallback: sequentielle Local File Header (0x04034b50)
  let pos = 0;
  while (pos + 30 <= buf.length && buf.readUInt32LE(pos) === 0x04034b50) {
    const methode = buf.readUInt16LE(pos + 8);
    const kompGroesse = buf.readUInt32LE(pos + 18);
    const nameLen = buf.readUInt16LE(pos + 26);
    const extraLen = buf.readUInt16LE(pos + 28);
    const name = buf.toString('utf8', pos + 30, pos + 30 + nameLen);
    const datenStart = pos + 30 + nameLen + extraLen;
    if (datenStart + kompGroesse > buf.length) break;
    if (filterFn(name)) {
      const roh = buf.subarray(datenStart, datenStart + kompGroesse);
      const inhalt = methode === 0 ? roh : methode === 8 ? zlib.inflateRawSync(roh) : null;
      if (inhalt) ergebnis.push({ name, text: inhalt.toString('utf8') });
    }
    pos = datenStart + kompGroesse;
  }
  return ergebnis;
}

function leseDocxText(absPfad) {
  const buf = fs.readFileSync(absPfad);
  const teile = leseZipEintraege(buf, function (name) {
    return /^word\/(document|header\d+|footer\d+|comments)\.xml$/i.test(name);
  });
  if (!teile.length) throw new Error('Kein word/document.xml gefunden');
  return teile.map(function (t) { return xmlZuText(t.text); }).join('\n');
}

/* ---------- Datenschutz-Erkennung (100 % lokal) ---------- */

const RISIKO_DATEINAME_RE = /(?:fallnotiz|protokoll|klient|familie|elterngespr(?:ä|ae)ch|akte\b|akten|personal|arzt|diagnose|kindeswohl|gef(?:ä|ae)hrdung|jugendamt|sorgerecht|entwicklungsbericht|beschwerde|mitarbeiter|zeugnis|bewerbung|krank|attest|gutachten|schweigepflicht|einzelfall|vorfall|meldebogen|f(?:ö|oe)rderplan|therapie|befund|patient|sch(?:ü|ue)ler|f(?:ä|ae)lle\b|\b8a\b|\binsa\b)/i;
const RISIKO_PERSON_RE = /(?:^|[\s/_-])(?:familie|frau|herr|kind|klient(?:in)?|patient(?:in)?)\s+[a-zäöüß]/i;

const INHALT_MUSTER = [
  { kategorie: 'E-Mail', re: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/ },
  { kategorie: 'Telefon', re: /(?:(?:\+49|0049|0[1-9]\d{1,4})[\s./-]?\d{3,}[\s./-]?\d{2,}|\b(?:Tel(?:efon)?|Mobil|Handy|Fax|Durchwahl)\s*[:.]?\s*(?:\+?\d[\d\s/.-]{4,}|\d{2,5})\b)/i },
  { kategorie: 'IBAN', re: /\bDE\d{2}(?:\s?\d{4}){4}\s?\d{2}\b/i },
  { kategorie: 'Geburtsdatum', re: /\b(?:geb(?:\.|oren)?|geburtsdatum|geb\.-?dat\.?)\s*[:.]?\s*(?:\d{1,2}\.\d{1,2}\.\d{2,4}|\d{4}-\d{2}-\d{2})/i },
  { kategorie: 'sensible Stichwörter', re: /\b(?:sorgerecht|jugendamt|kindeswohlgef(?:ä|ae)hrdung|§\s*8a|diagnose|entwicklungsverz(?:ö|oe)gerung|elternzeit|krankschreibung|schweigepflicht|arztbericht|therapiebericht|fallnotiz|elterngespr(?:ä|ae)ch|f(?:ö|oe)rderbedarf|kinderarzt|psycholog(?:e|in|isch)|klient(?:in|en)?)\b/i }
];

function istRisikoSegment(seg) {
  const s = seg.normalize ? seg.normalize('NFC') : seg;
  return RISIKO_DATEINAME_RE.test(s) || RISIKO_PERSON_RE.test(s);
}

function schwaerzePfad(relPfad) {
  const teile = relPfad.split('/');
  const ordner = teile.slice(0, -1);
  const sichere = [];
  for (let i = 0; i < ordner.length; i++) {
    if (istRisikoSegment(ordner[i])) break;
    sichere.push(ordner[i]);
  }
  return sichere.length ? '`' + sichere.join('/') + '/` · ohne Namensteil' : '`(ohne Namensteil)`';
}

function schwaerzePfadPlain(relPfad) {
  const teile = relPfad.split('/');
  const ordner = teile.slice(0, -1);
  const sichere = [];
  for (let i = 0; i < ordner.length; i++) {
    if (istRisikoSegment(ordner[i])) break;
    sichere.push(ordner[i]);
  }
  return sichere.length ? sichere.join('/') + '/ · ohne Namensteil' : '(ohne Namensteil)';
}

function pruefeInhaltPii(text) {
  const treffer = [];
  for (const m of INHALT_MUSTER) {
    if (m.re.test(text)) treffer.push(m.kategorie);
  }
  return treffer;
}

function zaehleToteBestandsLinks(K, mdDateien, alleRelPfade) {
  const pfadSet = new Set(), nameSet = new Set();
  alleRelPfade.forEach(function (p) {
    const low = K.schluessel(p);
    pfadSet.add(low);
    pfadSet.add(low.replace(/\.md$/i, ''));
    const b = K.schluessel(K.basisname(p));
    nameSet.add(b);
    nameSet.add(b.replace(/\.md$/i, ''));
  });
  let tot = 0;
  mdDateien.forEach(function (d) {
    // Codeblöcke und Inline-Code entfernen
    const zeilen = d.text.replace(/\r\n?/g, '\n').split('\n'), sauber = [];
    let zaun = false;
    for (const z of zeilen) {
      if (/^ {0,3}(`{3,}|~{3,})/.test(z)) { zaun = !zaun; continue; }
      if (!zaun) sauber.push(z);
    }
    const bereinigt = sauber.join('\n').replace(/`[^`\n]+`/g, '');
    const re = /!?\[\[([^\[\]\n]+?)\]\]/g;
    let m;
    while ((m = re.exec(bereinigt)) !== null) {
      const w = K.teileWiki(m[1]);
      if (!w.ziel) continue;
      const z = K.schluessel(w.ziel).replace(/^\/+/, '');
      const ohne = z.replace(/\.md$/i, '');
      const gefunden = pfadSet.has(z) || pfadSet.has(ohne) || nameSet.has(z) || nameSet.has(ohne);
      if (!gefunden) tot++;
    }
  });
  return tot;
}

/* ---------- Unterbefehl: bestand-scan ---------- */

function cmdBestandScan(K, arg) {
  let zielDir = null, alsJson = false;
  for (let i = 0; i < arg.length; i++) {
    if (arg[i] === '--json') alsJson = true;
    else if (arg[i] === '--help' || arg[i] === '-h' || arg[i] === '--hilfe') { process.stdout.write(HILFE + '\n'); return; }
    else if (arg[i].charAt(0) === '-' || zielDir != null) abbruch('Unbekannte Angabe: ' + arg[i] + '\n' + HILFE);
    else zielDir = arg[i];
  }
  const dir = path.resolve(zielDir == null ? path.join(STANDARD_WURZEL, 'quellen', 'bestand') : zielDir);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) abbruch('Bestandsordner nicht gefunden: ' + dir);

  const gesammelt = [];
  (function lauf(d, rel) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.name.charAt(0) === '.') continue;
      const p = rel ? rel + '/' + e.name : e.name, abs = path.join(d, e.name);
      if (e.isDirectory()) { lauf(abs, p); continue; }
      let st;
      try { st = fs.statSync(abs); } catch (err) { continue; }
      if (!st.isFile()) continue;
      gesammelt.push({ rel: K.nfc(p), abs, groesse: st.size });
    }
  })(dir, '');
  gesammelt.sort(function (a, b) { return a.rel.localeCompare(b.rel, 'de'); });

  const allePfade = gesammelt.map(function (x) { return x.rel; });
  const mdFuerLinks = [];
  const eintraege = [];
  let bilder = 0, offen = 0, zurueckgestellt = 0, nichtLesbar = 0;

  for (const item of gesammelt) {
    const ext = path.extname(item.rel).slice(1).toLowerCase();
    const istBild = BILD_EXT.has(ext);
    const teile = item.rel.split('/');
    const dateinameRisiko = teile.some(istRisikoSegment);
    const treffer = [];
    if (dateinameRisiko) treffer.push('Dateiname');

    let inhaltGeprueft = false;
    let lesefehler = false;
    let art = 'Datei';
    let thema = '';

    if (istBild) {
      bilder++;
      art = 'Bild';
      if (!dateinameRisiko) continue; // Saubere Bilder werden nur gezählt (SCHEMA/uebernehmen § 1)
    } else if (ext === 'md' || ext === 'txt') {
      art = ext === 'md' ? 'Notiz' : 'Text';
      if (item.groesse <= MAX_TEXT_BYTES) {
        try {
          const text = fs.readFileSync(item.abs, 'utf8');
          inhaltGeprueft = true;
          if (ext === 'md') mdFuerLinks.push({ rel: item.rel, text });
          pruefeInhaltPii(text).forEach(function (k) { treffer.push(k); });
          if (!treffer.length) {
            const h1 = /^#\s+(.+?)\s*$/m.exec(text.replace(/^---[\s\S]*?---\s*/, ''));
            thema = h1 ? h1[1].slice(0, 60) : '';
          }
        } catch (e) { lesefehler = true; }
      } else { lesefehler = true; }
    } else if (ext === 'docx') {
      art = 'Word';
      try {
        const text = leseDocxText(item.abs);
        inhaltGeprueft = true;
        pruefeInhaltPii(text).forEach(function (k) { treffer.push(k); });
        if (!treffer.length) thema = 'Word-Datei (lokal geprüft)';
      } catch (e) { lesefehler = true; }
    } else if (ext === 'pdf') {
      art = 'PDF';
      thema = 'PDF (Inhalt lokal nicht geprüft)';
    } else {
      art = ext ? ext.toUpperCase() : 'Datei';
      lesefehler = true;
    }

    const eindeutigTreffer = Array.from(new Set(treffer));
    const flagged = eindeutigTreffer.length > 0;
    let status;
    if (flagged) {
      status = 'zurückgestellt: Personendaten';
      zurueckgestellt++;
      thema = art + ' (' + eindeutigTreffer.join(', ') + ')';
    } else if (lesefehler) {
      status = 'nicht lesbar: ' + (ext || 'unbekannt');
      nichtLesbar++;
      thema = thema || 'nicht lesbar';
    } else {
      status = 'offen';
      offen++;
    }

    const geschwaerzt = flagged;
    eintraege.push({
      pfad: geschwaerzt ? schwaerzePfadPlain(item.rel) : item.rel,
      pfadMarkdown: geschwaerzt ? schwaerzePfad(item.rel) : '`' + item.rel + '`',
      art,
      thema: thema || '—',
      status,
      endung: ext,
      groesse: item.groesse,
      inhaltGeprueft,
      zurueckgestellt: flagged,
      dateinameGeschwaerzt: geschwaerzt,
      trefferKategorien: eindeutigTreffer
    });
  }

  const toteLinks = zaehleToteBestandsLinks(K, mdFuerLinks, allePfade);
  const gesamtOhneSaubereBilder = eintraege.length;

  const daten = {
    verzeichnis: dir,
    zusammenfassung: {
      gesamtDateien: gesammelt.length,
      inventarZeilen: gesamtOhneSaubereBilder,
      erschlossen: 0,
      ausgelassen: 0,
      zurueckgestellt,
      nichtLesbar,
      offen,
      bilder,
      toteLinks
    },
    dateien: eintraege.map(function (e) {
      return {
        pfad: e.pfad,
        art: e.art,
        thema: e.thema,
        status: e.status,
        endung: e.endung,
        groesse: e.groesse,
        inhaltGeprueft: e.inhaltGeprueft,
        zurueckgestellt: e.zurueckgestellt,
        dateinameGeschwaerzt: e.dateinameGeschwaerzt,
        trefferKategorien: e.trefferKategorien
      };
    })
  };

  if (alsJson) {
    process.stdout.write(JSON.stringify(daten, null, 2) + '\n');
    return;
  }

  const zeilen = [
    'Bestand: 0 von ' + gesamtOhneSaubereBilder + ' erschlossen · 0 ausgelassen · ' + zurueckgestellt + ' zurückgestellt · ' + nichtLesbar + ' nicht lesbar · ' + offen + ' offen',
    'Bilder im Bestand: ' + bilder,
    'Tote Links im Bestand: ' + toteLinks,
    '',
    '| Datei | Art | Thema | Status | Seite |',
    '|---|---|---|---|---|'
  ];
  eintraege.forEach(function (e) {
    const tClean = e.thema.replace(/\|/g, '/').replace(/\r?\n/g, ' ');
    zeilen.push('| ' + e.pfadMarkdown + ' | ' + e.art + ' | ' + tClean + ' | ' + e.status + ' | |');
  });

  const markiert = eintraege.filter(function (e) { return e.zurueckgestellt; });
  if (markiert.length) {
    zeilen.push('', '## Datenschutz-Hinweise (100 % lokal geprüft, ohne Dateiinhalte)');
    markiert.forEach(function (e) {
      zeilen.push('- ' + e.pfadMarkdown + ' (' + e.art + ') — Hinweise: ' + e.trefferKategorien.join(', '));
    });
  }

  process.stdout.write(zeilen.join('\n') + '\n');
}

/* ---------- Unterbefehl: insert-ich ---------- */

function formatiereIchCallout(text) {
  const zeilen = text.replace(/\r\n?/g, '\n').split('\n');
  return ['> [!ich]'].concat(zeilen.map(function (z) { return z === '' ? '>' : '> ' + z; })).join('\n');
}

function cmdInsertIch(arg) {
  let quelle = null, linesSpec = null, matchSpec = null;
  for (let i = 0; i < arg.length; i++) {
    if (arg[i] === '--lines') { linesSpec = arg[++i]; if (linesSpec == null) abbruch('--lines braucht A-B oder N.\n' + HILFE); }
    else if (arg[i] === '--match') { matchSpec = arg[++i]; if (matchSpec == null) abbruch('--match braucht einen Suchtext.\n' + HILFE); }
    else if (arg[i] === '--help' || arg[i] === '-h' || arg[i] === '--hilfe') { process.stdout.write(HILFE + '\n'); return; }
    else if (arg[i].charAt(0) === '-' || quelle != null) abbruch('Unbekannte Angabe: ' + arg[i] + '\n' + HILFE);
    else quelle = arg[i];
  }
  if (!quelle) abbruch('insert-ich braucht eine Quelldatei.\n' + HILFE);
  if (linesSpec != null && matchSpec != null) abbruch('--lines und --match schließen sich gegenseitig aus.');
  const abs = path.resolve(quelle);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) abbruch('Quelldatei nicht gefunden: ' + abs);
  const roh = fs.readFileSync(abs, 'utf8').replace(/\r\n?/g, '\n');

  let auszug;
  if (linesSpec != null) {
    const m = /^(\d+)(?:-(\d+))?$/.exec(linesSpec.trim());
    if (!m) abbruch('Ungültiger Zeilenbereich für --lines: ' + linesSpec + ' (erwartet A-B oder N)');
    const von = parseInt(m[1], 10), bis = m[2] ? parseInt(m[2], 10) : von;
    const alleZeilen = roh.endsWith('\n') ? roh.slice(0, -1).split('\n') : roh.split('\n');
    if (von < 1 || bis < von || bis > alleZeilen.length) {
      abbruch('Zeilenbereich ' + von + '-' + bis + ' außerhalb der Datei (1-' + alleZeilen.length + ').');
    }
    auszug = alleZeilen.slice(von - 1, bis).join('\n');
  } else if (matchSpec != null) {
    const such = matchSpec.replace(/\r\n?/g, '\n');
    const pos = roh.indexOf(such);
    if (pos < 0) abbruch('Textstelle in ' + quelle + ' nicht wortgetreu gefunden.');
    auszug = roh.slice(pos, pos + such.length);
  } else {
    auszug = roh.endsWith('\n') ? roh.slice(0, -1) : roh;
  }

  process.stdout.write(formatiereIchCallout(auszug) + '\n');
}

/* ---------- Unterbefehl: verify-ich ---------- */

function findeVaultWurzel(startDatei, rootArg) {
  if (rootArg) return path.resolve(rootArg);
  let cur = path.dirname(path.resolve(startDatei));
  for (let i = 0; i < 12; i++) {
    if (fs.existsSync(path.join(cur, 'wiki')) || fs.existsSync(path.join(cur, 'AGENTS.md'))) return cur;
    const parent = path.dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return STANDARD_WURZEL;
}

function extrahiereIchBloecke(koerper) {
  const z = String(koerper).replace(/\r\n?/g, '\n').split('\n');
  const aus = [];
  let zaun = false;
  for (let i = 0; i < z.length; i++) {
    if (/^ {0,3}(`{3,}|~{3,})/.test(z[i])) { zaun = !zaun; continue; }
    if (zaun || !/^ {0,3}>\s*\[!ich\]/i.test(z[i])) continue;
    const startZeile = i + 1;
    const b = [], danach = [];
    i++;
    while (i < z.length && /^ {0,3}>/.test(z[i])) {
      b.push(z[i].replace(/^ {0,3}> ?/, ''));
      i++;
    }
    for (let k = i; k < z.length && danach.length < 3; k++) {
      if (!/\S/.test(z[k])) continue;
      if (/^ {0,3}(#|>|[-*+]\s|\d+[.)]\s|`{3,}|~{3,})/.test(z[k])) break;
      danach.push(z[k].trim());
    }
    aus.push({ zeile: startZeile, zeilen: b, danach: danach.join(' ') });
    i--;
  }
  return aus;
}

function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

/* Strenger Abgleich: bewahrt innere Backticks! Erlaubt nur dokumentierte SCHEMA-Abweichungen
   (Zeilenumbruch im Absatz, \# statt #, # Überschrift ↔ **Überschrift**, Art-C-Rahmenbackticks,
   und [Rolle] nur mit L03-Hinweis). */
function blockPasstInRoh(K, blockZeilen, rohText, hatL03Hinweis) {
  const bereinigtZeilen = blockZeilen.filter(function (z) {
    return !/^\*Name durch Rolle ersetzt\b.*\*$/.test(z.trim());
  });
  const blockRoh = K.nfc(bereinigtZeilen.join('\n')).replace(/\r\n?/g, '\n');
  const quelle = K.nfc(rohText).replace(/\r\n?/g, '\n');
  if (!blockRoh.trim()) return { passt: true, art: 'leer' };
  // 1. Exakter Art-C-Treffer: umschließende Backticks in der Rohdatei, Inhalt bytegenau identisch
  if (quelle.indexOf('`' + blockRoh + '`') >= 0) return { passt: true, art: 'exakt-art-c' };
  // 2. Exakter Byte-Treffer (erhält Zeilenumbrüche & Backticks 1:1)
  if (quelle.indexOf(blockRoh) >= 0) return { passt: true, art: 'exakt' };
  // 3. Dokumentierte SCHEMA-Abweichungen (Backticks im Inneren bleiben Pflicht!)
  function normAbsaetze(t) {
    return t.split(/\n[ \t]*\n/).map(function (abs) {
      return abs.split('\n').map(function (z) {
        let s = z.replace(/^\s*#{1,6}[ \t]+/, '').trim();
        const m = /^\*\*(.+)\*\*$/.exec(s);
        if (m) s = m[1];
        return s;
      }).join(' ').replace(/\\#/g, '#').replace(/[ \t]+/g, ' ').trim();
    }).join('\n\n');
  }
  const nb = normAbsaetze(blockRoh);
  const nq = normAbsaetze(quelle);
  if (nq.indexOf(nb) >= 0 || nq.indexOf('`' + nb + '`') >= 0) return { passt: true, art: 'normalisiert' };
  if (hatL03Hinweis && /\[[^\[\]]+\]/.test(nb)) {
    try {
      const re = new RegExp(nb.split(/\[[^\[\]]+\]/).map(reEsc).join('[\\s\\S]{1,80}?'));
      if (re.test(nq)) return { passt: true, art: 'l03-rolle' };
    } catch (e) { /* weiter */ }
  }
  return { passt: false, art: 'abweichung' };
}

function cmdVerifyIch(K, arg) {
  let wikiDatei = null, rootArg = null, alsJson = false;
  for (let i = 0; i < arg.length; i++) {
    if (arg[i] === '--root') { rootArg = arg[++i]; if (!rootArg) abbruch('--root braucht einen Ordner.\n' + HILFE); }
    else if (arg[i] === '--json') alsJson = true;
    else if (arg[i] === '--help' || arg[i] === '-h' || arg[i] === '--hilfe') { process.stdout.write(HILFE + '\n'); return; }
    else if (arg[i].charAt(0) === '-' || wikiDatei != null) abbruch('Unbekannte Angabe: ' + arg[i] + '\n' + HILFE);
    else wikiDatei = arg[i];
  }
  if (!wikiDatei) abbruch('verify-ich braucht eine Wiki-Datei.\n' + HILFE);
  const absWiki = path.resolve(wikiDatei);
  if (!fs.existsSync(absWiki) || !fs.statSync(absWiki).isFile()) abbruch('Wiki-Datei nicht gefunden: ' + absWiki);

  const wurzel = findeVaultWurzel(absWiki, rootArg);
  const rohWiki = fs.readFileSync(absWiki, 'utf8');
  const parsed = K.parseFrontmatter(rohWiki);
  const fmZeilenOffset = parsed.hat ? rohWiki.replace(/\r\n?/g, '\n').split('\n').indexOf('---', 1) + 1 : 0;
  const bloecke = extrahiereIchBloecke(parsed.koerper);
  const eigeneQuellen = K.liste(parsed.daten.quellen);
  const stimme = K.text(parsed.daten.stimme);
  const stimmeFehler = bloecke.length > 0 && stimme === 'agent';

  // Bei Bedarf Wiki-Index laden, um verlinkte Quellseiten aufzulösen
  let idx = null;
  function holeIndex() {
    if (idx) return idx;
    if (fs.existsSync(path.join(wurzel, 'wiki'))) {
      idx = K.baueIndex(path.basename(wurzel), dateien(wurzel));
    }
    return idx;
  }

  const befunde = [];
  let fehlerZahl = stimmeFehler ? 1 : 0;

  bloecke.forEach(function (bl, bi) {
    const zeileInDatei = bl.zeile + fmZeilenOffset;
    if (/\*(im Gespräch|aus dem Steckbrief) am\b/.test(bl.danach)) {
      befunde.push({ block: bi + 1, zeile: zeileInDatei, status: 'uebersprungen', grund: 'ohne Rohdatei (Gespräch/Steckbrief)' });
      return;
    }
    const hatL03Hinweis = /\*Name durch Rolle ersetzt\b/.test(bl.danach) || bl.zeilen.some(function (z) { return /^\*Name durch Rolle ersetzt\b.*\*$/.test(z.trim()); });
    const kandidaten = eigeneQuellen.slice();
    const reWiki = /\[\[([^\[\]\n]+?)\]\]/g;
    let m;
    while ((m = reWiki.exec(bl.danach)) !== null) {
      const i2 = holeIndex();
      if (!i2) break;
      const ziel = K.teileWiki(m[1]).ziel;
      const relWiki = path.relative(wurzel, absWiki).split(path.sep).join('/');
      const r = K.loeseWiki(i2, ziel, relWiki);
      const qDoc = r && i2.nachPfad[r.pfad];
      if (qDoc && qDoc.zone === 'wiki') {
        K.liste(qDoc.fm.quellen).forEach(function (qp) { if (kandidaten.indexOf(qp) < 0) kandidaten.push(qp); });
      }
    }
    if (!kandidaten.length) {
      befunde.push({ block: bi + 1, zeile: zeileInDatei, status: 'uebersprungen', grund: 'kein quellen:-Verweis gefunden' });
      return;
    }
    const ausBestand = kandidaten.filter(function (q) { return /^quellen\/bestand\//.test(q); });
    if (ausBestand.length && ausBestand.length === kandidaten.length) {
      fehlerZahl++;
      befunde.push({ block: bi + 1, zeile: zeileInDatei, status: 'fehler', grund: '[!ich]-Block stammt aus quellen/bestand/ (verlinken statt kopieren)', quellen: ausBestand });
      return;
    }

    let okTreffer = null, fehlende = [], nichtText = [];
    for (const qp of kandidaten) {
      if (/^quellen\/bestand\//.test(qp)) continue;
      const absQ = path.resolve(wurzel, qp);
      if (!fs.existsSync(absQ) || !fs.statSync(absQ).isFile()) { fehlende.push(qp); continue; }
      if (!/\.(md|txt)$/i.test(qp)) { nichtText.push(qp); continue; }
      const qText = fs.readFileSync(absQ, 'utf8');
      const res = blockPasstInRoh(K, bl.zeilen, qText, hatL03Hinweis);
      if (res.passt) { okTreffer = { quelle: qp, art: res.art }; break; }
    }

    if (okTreffer) {
      befunde.push({ block: bi + 1, zeile: zeileInDatei, status: 'ok', quelle: okTreffer.quelle, abgleich: okTreffer.art });
    } else if (nichtText.length && !fehlende.length && kandidaten.every(function (q) { return !/\.(md|txt)$/i.test(q); })) {
      befunde.push({ block: bi + 1, zeile: zeileInDatei, status: 'uebersprungen', grund: 'Rohdatei kein Text (' + nichtText.join(', ') + ')' });
    } else if (fehlende.length && fehlende.length === kandidaten.length) {
      fehlerZahl++;
      befunde.push({ block: bi + 1, zeile: zeileInDatei, status: 'fehler', grund: 'Rohdatei nicht gefunden: ' + fehlende.join(', ') });
    } else {
      fehlerZahl++;
      befunde.push({ block: bi + 1, zeile: zeileInDatei, status: 'fehler', grund: 'Wortlaut oder Backticks weichen von der Rohdatei ab (' + kandidaten.join(', ') + ')' });
    }
  });

  const ergebnis = {
    datei: wikiDatei,
    bloecke: bloecke.length,
    stimme,
    stimmeFehler,
    ok: fehlerZahl === 0,
    befunde
  };

  if (alsJson) {
    process.stdout.write(JSON.stringify(ergebnis, null, 2) + '\n');
  } else {
    const out = ['verify-ich · ' + wikiDatei + ' (' + bloecke.length + ' [!ich]-Blöcke)'];
    if (stimmeFehler) out.push('- FEHLER: stimme: agent trotz [!ich]-Block (richtig: gemischt oder ich)');
    if (!bloecke.length) out.push('- Keine [!ich]-Blöcke gefunden.');
    befunde.forEach(function (b) {
      const label = b.status === 'ok' ? 'OK' : b.status === 'uebersprungen' ? 'ÜBERSPRUNGEN' : 'FEHLER';
      const detail = b.status === 'ok' ? b.quelle + ' (' + b.abgleich + ')' : b.grund;
      out.push('- Block ' + b.block + ' (Zeile ' + b.zeile + '): ' + label + ' — ' + detail);
    });
    process.stdout.write(out.join('\n') + '\n');
  }

  if (fehlerZahl > 0) process.exit(1);
}

/* ---------- Unterbefehl: export ---------- */

function bereinigeAusgabe(K, rohText) {
  const parsed = K.parseFrontmatter(rohText);
  const zeilen = parsed.koerper.replace(/\r\n?/g, '\n').split('\n');
  let zaun = false, schnitt = zeilen.length;
  for (let i = 0; i < zeilen.length; i++) {
    if (/^ {0,3}(`{3,}|~{3,})/.test(zeilen[i])) { zaun = !zaun; continue; }
    if (!zaun && /^##\s+Belege(?:\b|\s|\()/i.test(zeilen[i].trim())) {
      schnitt = i;
      break;
    }
  }
  const behalten = zeilen.slice(0, schnitt);
  // Leerzeilen und eine unmittelbar vor ## Belege stehende Trennlinie (---) am Ende entfernen
  while (behalten.length && /^\s*$/.test(behalten[behalten.length - 1])) behalten.pop();
  if (behalten.length && /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/.test(behalten[behalten.length - 1])) {
    behalten.pop();
    while (behalten.length && /^\s*$/.test(behalten[behalten.length - 1])) behalten.pop();
  }
  while (behalten.length && /^\s*$/.test(behalten[0])) behalten.shift();
  return behalten.join('\n') + (behalten.length ? '\n' : '');
}

function cmdExport(K, arg) {
  let quelle = null, outDatei = null;
  for (let i = 0; i < arg.length; i++) {
    if (arg[i] === '--out') { outDatei = arg[++i]; if (!outDatei) abbruch('--out braucht einen Zielpfad.\n' + HILFE); }
    else if (arg[i] === '--help' || arg[i] === '-h' || arg[i] === '--hilfe') { process.stdout.write(HILFE + '\n'); return; }
    else if (arg[i].charAt(0) === '-' || quelle != null) abbruch('Unbekannte Angabe: ' + arg[i] + '\n' + HILFE);
    else quelle = arg[i];
  }
  if (!quelle) abbruch('export braucht eine Ausgabedatei.\n' + HILFE);
  const abs = path.resolve(quelle);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) abbruch('Ausgabedatei nicht gefunden: ' + abs);
  const sauber = bereinigeAusgabe(K, fs.readFileSync(abs, 'utf8'));
  if (outDatei) {
    const absOut = path.resolve(outDatei);
    fs.writeFileSync(absOut, sauber, 'utf8');
    process.stdout.write('Exportiert: ' + absOut + '\n');
  } else {
    process.stdout.write(sauber);
  }
}

/* ---------- Unterbefehl: pruefen (Standard) ---------- */

function cmdPruefen(K, referenz, arg) {
  let heute = K.heuteIso(), ordner = null;
  for (let i = 0; i < arg.length; i++) {
    if (arg[i] === '--heute') { heute = K.datum(arg[++i] || ''); if (!heute) abbruch('--heute braucht ein Datum JJJJ-MM-TT.\n' + HILFE); }
    else if (arg[i] === '--hilfe' || arg[i] === '-h' || arg[i] === '--help') { process.stdout.write(HILFE + '\n'); return; }
    else if (arg[i].charAt(0) === '-' || ordner != null) abbruch('Unbekannte Angabe: ' + arg[i] + '\n' + HILFE);
    else ordner = arg[i];
  }
  const { idx } = ladeVaultIndex(K, ordner);
  process.stdout.write(K.pruefberichtText(K.pruefbericht(idx, heute, referenz), idx.vault) + '\n');
}

/* ---------- Einstieg ---------- */

function main(arg) {
  if (arg[0] === '--help' || arg[0] === '-h' || arg[0] === '--hilfe') {
    process.stdout.write(HILFE + '\n');
    return;
  }
  if (arg[0] === 'insert-ich') { cmdInsertIch(arg.slice(1)); return; }
  const { K, referenz } = ladeKern();
  if (arg[0] === 'tag') {
    const basis = arg[1] == null ? K.heuteIso() : K.datum(arg[1]), schub = arg[2] == null ? 0 : /^[+-]\d{1,5}$/.test(arg[2]) ? parseInt(arg[2], 10) : NaN;
    if (!basis || isNaN(schub) || arg.length > 3) abbruch('Kein gültiges Datum oder keine gültige Verschiebung.\n' + HILFE);
    const tag = K.plusTage(basis, schub);
    process.stdout.write(K.wochentag(tag) + ', ' + tag + '\n');
    return;
  }
  if (arg[0] === 'stand') { cmdStand(K, referenz, arg.slice(1)); return; }
  if (arg[0] === 'bestand-scan') { cmdBestandScan(K, arg.slice(1)); return; }
  if (arg[0] === 'verify-ich') { cmdVerifyIch(K, arg.slice(1)); return; }
  if (arg[0] === 'export') { cmdExport(K, arg.slice(1)); return; }
  if (arg[0] === 'pruefen') { cmdPruefen(K, referenz, arg.slice(1)); return; }
  cmdPruefen(K, referenz, arg);
}

try { main(process.argv.slice(2)); } catch (e) { abbruch('Prüfwerkzeug: ' + (e && e.message ? e.message : e)); }
