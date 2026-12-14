#!/usr/bin/env node
/* Automatisierte Tests für agent/werkzeug/pruefen.js (alle Unterbefehle).
 * Läuft mit reinen Node-Bordmitteln in einem temporären Ordner unter /tmp und räumt beim Ende auf.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const TOOL = path.join(REPO_ROOT, 'agent', 'werkzeug', 'pruefen.js');

function run(args, { expectCode = 0 } = {}) {
  try {
    const stdout = execFileSync(process.execPath, [TOOL, ...args], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe']
    });
    assert.equal(expectCode, 0, `Erwarteter Exit-Code ${expectCode}, erhalten 0 für: ${args.join(' ')}`);
    return { code: 0, stdout, stderr: '' };
  } catch (err) {
    const code = err.status ?? -1;
    assert.equal(code, expectCode, `Erwarteter Exit-Code ${expectCode}, erhalten ${code} für: ${args.join(' ')}\nstderr: ${err.stderr}`);
    return { code, stdout: String(err.stdout || ''), stderr: String(err.stderr || '') };
  }
}

/* Minimaler gültiger ZIP-Erzeuger (CRC32 + Deflate + Central Directory + EOCD) für echte .docx-Testdateien */
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;

  for (const { name, data, deflate = true } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const rawBuf = Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf8');
    const compBuf = deflate ? zlib.deflateRawSync(rawBuf) : rawBuf;
    const method = deflate ? 8 : 0;
    const crc = crc32(rawBuf);

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0, 6);
    lh.writeUInt16LE(method, 8);
    lh.writeUInt16LE(0, 10);
    lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(compBuf.length, 18);
    lh.writeUInt32LE(rawBuf.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);
    locals.push(lh, nameBuf, compBuf);

    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(0, 8);
    cd.writeUInt16LE(method, 10);
    cd.writeUInt16LE(0, 12);
    cd.writeUInt16LE(0, 14);
    cd.writeUInt32LE(crc, 16);
    cd.writeUInt32LE(compBuf.length, 20);
    cd.writeUInt32LE(rawBuf.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt16LE(0, 30);
    cd.writeUInt16LE(0, 32);
    cd.writeUInt16LE(0, 34);
    cd.writeUInt16LE(0, 36);
    cd.writeUInt32LE(0, 38);
    cd.writeUInt32LE(offset, 42);
    centrals.push(cd, nameBuf);

    offset += lh.length + nameBuf.length + compBuf.length;
  }

  const cdBuf = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cdBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...locals, cdBuf, eocd]);
}

function buildDocx(paragraphs, deflate = true) {
  const bodyXml = paragraphs.map((p) => `<w:p><w:r><w:t>${p}</w:t></w:r></w:p>`).join('');
  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${bodyXml}</w:body></w:document>`;
  return buildZip([
    { name: '[Content_Types].xml', data: '<?xml version="1.0"?><Types/>', deflate },
    { name: 'word/document.xml', data: docXml, deflate }
  ]);
}

function writeFile(root, rel, content) {
  const abs = path.join(root, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content);
}

const tmpBase = fs.existsSync('/tmp') ? '/tmp' : os.tmpdir();
const tmpDir = fs.mkdtempSync(path.join(tmpBase, 'fundus-werkzeug-test-'));
let passed = 0;

function test(name, fn) {
  fn();
  passed++;
  console.log(`✓ ${name}`);
}

try {
  // Synthetischen Test-Vault anlegen
  writeFile(tmpDir, 'AGENTS.md', '# Test\n');
  writeFile(tmpDir, 'quellen/eingang/.DS_Store', 'ignored');
  writeFile(tmpDir, 'quellen/eingang/artikel-neu.md', '# Neuer Artikel\nText\n');
  writeFile(tmpDir, 'quellen/eingang/notiz-idee.txt', 'Kurze Idee\n');
  writeFile(tmpDir, 'quellen/archiv/notiz-team.md', [
    '2026-12-01',
    '',
    'Die Runde dauerte `unbedingt` 45 Minuten.',
    '`#später` Protokoll kürzen',
    'Sonst nichts.'
  ].join('\n') + '\n');
  writeFile(tmpDir, 'quellen/archiv/quelle-art-c.md', [
    'Die Studie zeigt 12 Teilnehmer.',
    'Ein wichtiger Hinweis: `Bei uns in der Gruppe klappt das erst ab sechs Kindern.` Danach folgt der Anhang.'
  ].join('\n') + '\n');

  // Bestand mit sauberer .md, Risiko-Dateiname, sauberer .docx, PII-.docx, Bild, unlesbarer Datei, Dotfile
  writeFile(tmpDir, 'quellen/bestand/.gitkeep', '');
  writeFile(tmpDir, 'quellen/bestand/Paedagogik/wortschatz.md', '# Wortschatzkiste\nSiehe [[nicht-vorhanden]] und [[sprache-ideen]].\n');
  writeFile(tmpDir, 'quellen/bestand/Paedagogik/sprache-ideen.md', '# Sprachideen\nGute Übungen.\n');
  writeFile(tmpDir, 'quellen/bestand/Team/Fallnotiz_Familie_Mueller.md', '# Notiz\nAlles harmlos im Text, aber Name im Dateinamen.\n');
  writeFile(tmpDir, 'quellen/bestand/Dokumente/rundbrief-sauber.docx', buildDocx(['Einladung zum Sommerfest', 'Beginn 15 Uhr im Garten.'], true));
  writeFile(tmpDir, 'quellen/bestand/Dokumente/mitteilung.docx', buildDocx([
    'Betreff: Rücksprache Jugendamt &amp; Übergabe',
    'Kind geb. 14.03.2020, Rückruf Tel: 0611 987654 oder eltern@beispiel.de',
    'IBAN: DE89 3704 0044 0532 0130 00'
  ], true));
  writeFile(tmpDir, 'quellen/bestand/Dokumente/foto.png', Buffer.from([0x89, 0x50, 0x4e, 0x47]));
  writeFile(tmpDir, 'quellen/bestand/Dokumente/tabelle.xlsx', Buffer.from('binary'));

  // Modul
  writeFile(tmpDir, 'module/demo/MODUL.md', [
    '---',
    'modul: demo',
    "titel: 'Demo-Modul'",
    'version: 1.0.0',
    'stand: 2026-11-01',
    'pruefen_bis: 2027-06-01',
    '---',
    '# Demo\n'
  ].join('\n'));

  // Wiki-Seiten
  writeFile(tmpDir, 'wiki/index.md', [
    '---',
    "title: 'Index'",
    'type: meta',
    'tags: [meta]',
    'created: 2026-12-01',
    'updated: 2026-12-10',
    'sicherheit: hoch',
    'status: aktiv',
    'stimme: agent',
    '---',
    '# Index',
    '## Bereiche',
    '- **team** · Teamarbeit. Einstieg: [[teamrunde]]',
    '  Tempo: langsam · Auch: sitzung',
    '## Meta',
    '- [[luecken]]',
    '- [[widersprueche]]',
    '- [[log]]\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/meta/luecken.md', [
    '---',
    "title: 'Lücken'",
    'type: meta',
    'tags: [meta]',
    'created: 2026-12-01',
    'updated: 2026-12-10',
    'sicherheit: hoch',
    'status: aktiv',
    'stimme: agent',
    '---',
    '# Lücken',
    '## Offen',
    '- Frage eins? · seit 2026-12-01',
    '- Frage zwei? · seit 2026-12-05',
    '## Geschlossen\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/meta/widersprueche.md', [
    '---',
    "title: 'Widersprüche'",
    'type: meta',
    'tags: [meta]',
    'created: 2026-12-01',
    'updated: 2026-12-10',
    'sicherheit: hoch',
    'status: aktiv',
    'stimme: agent',
    '---',
    '# Widersprüche',
    '## Offen',
    '- [[teamrunde]] ↔ [[quelle-art-c-seite]]: Dauer · seit 2026-12-02 · offen',
    '## Entschieden\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/log.md', [
    '---',
    "title: 'Protokoll'",
    'type: meta',
    'tags: [meta]',
    'created: 2026-12-01',
    'updated: 2026-12-12',
    'sicherheit: hoch',
    'status: aktiv',
    'stimme: agent',
    '---',
    '# Protokoll',
    '## [2026-12-01] aufnehmen | Erste Quelle',
    '## [2026-12-05] pruefen | Erste Prüfung',
    '## [2026-12-10] aufnehmen | Zweite Quelle',
    '## [2026-12-12] aufnehmen | Dritte Quelle\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/team/teamrunde.md', [
    '---',
    "title: 'Teamrunde'",
    'type: begriff',
    'tags: [team]',
    'created: 2026-12-01',
    'updated: 2026-12-10',
    'sicherheit: mittel',
    'status: aktiv',
    'stimme: agent',
    "gegenposition: 'Kurze Runden sparen Zeit, verlieren aber Tiefe.'",
    'pruefen_bis: 2026-12-01',
    '---',
    '# Teamrunde',
    '## Kernaussagen',
    '- Dauer laut [[quelle-art-c-seite]].',
    '## Verbindungen',
    '- [[quelle-art-c-seite]]: Beleg',
    '## Verlauf',
    '- 2026-12-01: angelegt\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/team/quelle-art-c-seite.md', [
    '---',
    "title: 'Quelle Art C'",
    'type: quelle',
    'tags: [team]',
    'created: 2026-12-02',
    'updated: 2026-12-10',
    "quellen: ['quellen/archiv/quelle-art-c.md']",
    "gelesen: 'ganz'",
    'sicherheit: mittel',
    'status: aktiv',
    'stimme: gemischt',
    'pruefen_bis: 2026-12-20',
    '---',
    '# Quelle Art C',
    '## Kernaussagen',
    '- Studie mit 12 Teilnehmern.',
    '',
    '> [!ich]',
    '> Bei uns in der Gruppe klappt das erst ab sechs Kindern.',
    '',
    '## Verbindungen',
    '- [[teamrunde]]: Thema',
    '## Verlauf',
    '- 2026-12-02: angelegt\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/team/2026-12-01-notiz-ok.md', [
    '---',
    "title: 'Notiz Team'",
    'type: notiz',
    'tags: [team]',
    'created: 2026-12-01',
    'updated: 2026-12-01',
    "quellen: ['quellen/archiv/notiz-team.md']",
    'status: aktiv',
    'stimme: ich',
    '---',
    '# Notiz Team',
    '',
    '> [!ich]',
    '> 2026-12-01',
    '>',
    '> Die Runde dauerte `unbedingt` 45 Minuten.',
    '> `#später` Protokoll kürzen',
    '> Sonst nichts.',
    '',
    '> [!ich]',
    '> Mündliche Ergänzung aus der Runde.',
    '*im Gespräch am 2026-12-02*',
    '',
    '## Verlauf',
    '- 2026-12-01: angelegt\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/team/2026-12-01-notiz-kaputt.md', [
    '---',
    "title: 'Notiz Kaputt'",
    'type: notiz',
    'tags: [team]',
    'created: 2026-12-01',
    'updated: 2026-12-01',
    "quellen: ['quellen/archiv/notiz-team.md']",
    'status: aktiv',
    'stimme: ich',
    '---',
    '# Notiz Kaputt',
    '',
    '> [!ich]',
    '> Die Runde dauerte unbedingt 45 Minuten.',
    '> #später Protokoll kürzen',
    '',
    '## Verlauf',
    '- 2026-12-01: angelegt\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/team/falsch-stimme.md', [
    '---',
    "title: 'Falsche Stimme'",
    'type: quelle',
    'tags: [team]',
    'created: 2026-12-01',
    'updated: 2026-12-01',
    "quellen: ['quellen/archiv/quelle-art-c.md']",
    "gelesen: 'ganz'",
    'sicherheit: mittel',
    'status: aktiv',
    'stimme: agent',
    '---',
    '# Falsche Stimme',
    '> [!ich]',
    '> Bei uns in der Gruppe klappt das erst ab sechs Kindern.\n'
  ].join('\n'));

  writeFile(tmpDir, 'wiki/team/falsch-bestand.md', [
    '---',
    "title: 'Falsch Bestand'",
    'type: begriff',
    'tags: [team]',
    'created: 2026-12-01',
    'updated: 2026-12-01',
    "quellen: ['quellen/bestand/Paedagogik/wortschatz.md']",
    'sicherheit: mittel',
    'status: aktiv',
    'stimme: gemischt',
    "gegenposition: 'Test'",
    '---',
    '# Falsch Bestand',
    '> [!ich]',
    '> Wortschatzkiste\n'
  ].join('\n'));

  writeFile(tmpDir, 'ausgaben/2026-12-14-elternbrief.md', [
    '---',
    "title: 'Elternbrief Sprachbildung'",
    'created: 2026-12-14',
    "zielperson: 'Eltern'",
    "zweck: 'Einladung'",
    'stimme: agent',
    '---',
    '',
    '# Einladung zum Elternabend',
    '',
    'Liebe Eltern,',
    '',
    'wir laden Sie herzlich am Montag ein.',
    '',
    '```markdown',
    '## Belege im Codeblock bleiben erhalten',
    '```',
    '',
    'Freundliche Grüße',
    '',
    '---',
    '',
    '## Belege (vor dem Versand löschen)',
    '- Termin → [[teamrunde]]',
    '- Inhalt → [[quelle-art-c-seite]]\n'
  ].join('\n'));

  // 1. --help
  test('--help listet alle Unterbefehle', () => {
    const r = run(['--help']);
    for (const cmd of ['pruefen', 'tag', 'stand', 'bestand-scan', 'insert-ich', 'verify-ich', 'export']) {
      assert.ok(r.stdout.includes(cmd), `Hilfe fehlt Unterbefehl: ${cmd}`);
    }
  });

  // 2. Rückwärtskompatibilität: default pruefen & explizit pruefen
  test('pruefen (Standard & explizit) bleibt 100 % kompatibel', () => {
    const rDefault = run(['--heute', '2026-12-14', tmpDir]);
    const rExplicit = run(['pruefen', '--heute', '2026-12-14', tmpDir]);
    assert.equal(rDefault.stdout, rExplicit.stdout);
    assert.ok(rDefault.stdout.includes('Prüfbericht ·'));
    assert.ok(rDefault.stdout.includes('Quellen seit letzter Prüfung: 2'));
    const rRepo = run([]);
    assert.ok(rRepo.stdout.includes('Prüfbericht · fundus'));
  });

  // 3. tag
  test('tag berechnet Wochentag und Datumsabstand korrekt', () => {
    assert.equal(run(['tag', '2026-12-14']).stdout.trim(), 'Montag, 2026-12-14');
    assert.equal(run(['tag', '2026-12-14', '+14']).stdout.trim(), 'Montag, 2026-12-28');
    assert.equal(run(['tag', '2026-12-14', '-4']).stdout.trim(), 'Donnerstag, 2026-12-10');
    run(['tag', '2026-02-31'], { expectCode: 2 });
  });

  // 4. stand (--json & Text)
  test('stand --json liefert exakte deterministische Zähler & Fristen', () => {
    const r = run(['stand', '--heute', '2026-12-14', '--json', tmpDir]);
    const d = JSON.parse(r.stdout);
    assert.equal(d.heute, '2026-12-14');
    assert.equal(d.letztesLogDatum, '2026-12-12');
    assert.equal(d.eingang.anzahl, 2); // .DS_Store ignoriert
    assert.deepEqual(d.eingang.dateien, ['artikel-neu.md', 'notiz-idee.txt']);
    assert.equal(d.bestand.anzahl, 7); // .gitkeep ignoriert
    assert.equal(d.wiki.gesamt, 10);
    assert.equal(d.wiki.nachTyp.meta, 4);
    assert.equal(d.wiki.nachTyp.begriff, 2);
    assert.equal(d.wiki.nachTyp.quelle, 2);
    assert.equal(d.wiki.nachTyp.notiz, 2);
    assert.equal(d.module.length, 1);
    assert.equal(d.module[0].name, 'demo');
    assert.equal(d.module[0].titel, 'Demo-Modul');
    assert.equal(d.lueckenOffen.anzahl, 2);
    assert.equal(d.widerspruecheOffen.anzahl, 1);
    assert.equal(d.quellenSeitPruefung, 2);
    assert.equal(d.faellig.length, 1);
    assert.equal(d.faellig[0].pfad, 'wiki/team/teamrunde.md');
    assert.equal(d.baldFaellig.length, 1);
    assert.equal(d.baldFaellig[0].pfad, 'wiki/team/quelle-art-c-seite.md');
    assert.equal(d.pruefungVorgeschlagen, true); // wegen fälligem pruefen_bis
  });

  test('stand (Text) erzeugt lesbare Übersicht inkl. Übergabe-Zeilen', () => {
    const r = run(['stand', '--heute', '2026-12-14', tmpDir]);
    assert.ok(r.stdout.includes('Eingang (quellen/eingang/): 2'));
    assert.ok(r.stdout.includes('Bestand (quellen/bestand/): 7'));
    assert.ok(r.stdout.includes('Offene Lücken: 2'));
    assert.ok(r.stdout.includes('Offene Widersprüche: 1'));
    assert.ok(r.stdout.includes('Letztes Datum in wiki/log.md: 2026-12-12'));
    assert.ok(r.stdout.includes('Zeilen für die Übergabe unter „Nicht vergessen“'));
  });

  // 5. bestand-scan (.md, .docx mit PII, saubere .docx, Risiko-Dateiname, Bilder, unlesbar)
  test('bestand-scan erkennt PII in .docx & Risiko-Dateinamen lokal und schwärzt Dateinamen', () => {
    const bestandDir = path.join(tmpDir, 'quellen', 'bestand');
    const rJson = run(['bestand-scan', bestandDir, '--json']);
    const d = JSON.parse(rJson.stdout);

    assert.equal(d.zusammenfassung.gesamtDateien, 7);
    assert.equal(d.zusammenfassung.bilder, 1);
    assert.equal(d.zusammenfassung.inventarZeilen, 6); // ohne sauberes Bild
    assert.equal(d.zusammenfassung.zurueckgestellt, 2); // Fallnotiz_Familie_Mueller.md + mitteilung.docx
    assert.equal(d.zusammenfassung.nichtLesbar, 1); // tabelle.xlsx
    assert.equal(d.zusammenfassung.offen, 3); // wortschatz.md, sprache-ideen.md, rundbrief-sauber.docx
    assert.equal(d.zusammenfassung.toteLinks, 1); // [[nicht-vorhanden]]

    // Keine PII-Werte und kein Risiko-Dateiname im gesamten JSON-Output!
    for (const leak of ['Fallnotiz_Familie_Mueller', 'Mueller', 'eltern@beispiel.de', '0611 987654', 'DE89 3704', '14.03.2020']) {
      assert.ok(!rJson.stdout.includes(leak), `Datenschutz-Leck im JSON-Output: ${leak}`);
    }

    const docxPii = d.dateien.find((x) => x.endung === 'docx' && x.zurueckgestellt);
    assert.ok(docxPii, 'PII-.docx muss als zurückgestellt erkannt werden');
    assert.ok(docxPii.inhaltGeprueft);
    for (const kat of ['E-Mail', 'Telefon', 'IBAN', 'Geburtsdatum', 'sensible Stichwörter']) {
      assert.ok(docxPii.trefferKategorien.includes(kat), `Fehlende PII-Kategorie in .docx: ${kat}`);
    }

    const docxClean = d.dateien.find((x) => x.endung === 'docx' && !x.zurueckgestellt);
    assert.ok(docxClean && docxClean.pfad === 'Dokumente/rundbrief-sauber.docx' && docxClean.status === 'offen');

    // Markdown-Ausgabe prüfen
    const rMd = run(['bestand-scan', bestandDir]);
    assert.ok(rMd.stdout.includes('| Datei | Art | Thema | Status | Seite |'));
    assert.ok(rMd.stdout.includes('`Team/` · ohne Namensteil'));
    assert.ok(rMd.stdout.includes('Tote Links im Bestand: 1'));
    for (const leak of ['Fallnotiz_Familie_Mueller', 'Mueller', 'eltern@beispiel.de', '0611 987654', 'DE89 3704']) {
      assert.ok(!rMd.stdout.includes(leak), `Datenschutz-Leck im Markdown-Output: ${leak}`);
    }
  });

  // 6. insert-ich & verify-ich
  test('insert-ich extrahiert Wortlaut, Leerzeilen und Backticks bytegenau', () => {
    const srcB = path.join(tmpDir, 'quellen', 'archiv', 'notiz-team.md');
    const rFull = run(['insert-ich', srcB]);
    assert.equal(rFull.stdout, [
      '> [!ich]',
      '> 2026-12-01',
      '>',
      '> Die Runde dauerte `unbedingt` 45 Minuten.',
      '> `#später` Protokoll kürzen',
      '> Sonst nichts.'
    ].join('\n') + '\n');

    const rLines = run(['insert-ich', srcB, '--lines', '3-4']);
    assert.equal(rLines.stdout, [
      '> [!ich]',
      '> Die Runde dauerte `unbedingt` 45 Minuten.',
      '> `#später` Protokoll kürzen'
    ].join('\n') + '\n');

    const srcC = path.join(tmpDir, 'quellen', 'archiv', 'quelle-art-c.md');
    const rMatch = run(['insert-ich', srcC, '--match', 'Bei uns in der Gruppe klappt das erst ab sechs Kindern.']);
    assert.equal(rMatch.stdout, '> [!ich]\n> Bei uns in der Gruppe klappt das erst ab sechs Kindern.\n');

    run(['insert-ich', srcC, '--match', 'steht-hier-nicht'], { expectCode: 2 });
  });

  test('verify-ich prüft [!ich]-Blöcke streng inkl. Backticks, stimme und Bestand-Verbot', () => {
    const rOk = run(['verify-ich', path.join(tmpDir, 'wiki', 'team', '2026-12-01-notiz-ok.md'), '--json']);
    const dOk = JSON.parse(rOk.stdout);
    assert.equal(dOk.ok, true);
    assert.equal(dOk.befunde[0].status, 'ok');
    assert.equal(dOk.befunde[0].abgleich, 'exakt');
    assert.equal(dOk.befunde[1].status, 'uebersprungen');

    const rArtC = run(['verify-ich', path.join(tmpDir, 'wiki', 'team', 'quelle-art-c-seite.md'), '--json']);
    const dArtC = JSON.parse(rArtC.stdout);
    assert.equal(dArtC.ok, true);
    assert.equal(dArtC.befunde[0].abgleich, 'exakt-art-c');

    // Verlorene Backticks müssen fehlschlagen (Exit 1)
    const rBroken = run(['verify-ich', path.join(tmpDir, 'wiki', 'team', '2026-12-01-notiz-kaputt.md'), '--json'], { expectCode: 1 });
    assert.equal(JSON.parse(rBroken.stdout).ok, false);

    // stimme: agent trotz [!ich] muss fehlschlagen (Exit 1)
    const rStimme = run(['verify-ich', path.join(tmpDir, 'wiki', 'team', 'falsch-stimme.md'), '--json'], { expectCode: 1 });
    assert.equal(JSON.parse(rStimme.stdout).stimmeFehler, true);

    // [!ich] aus quellen/bestand/ muss fehlschlagen (Exit 1)
    run(['verify-ich', path.join(tmpDir, 'wiki', 'team', 'falsch-bestand.md')], { expectCode: 1 });
  });

  // 7. export
  test('export entfernt Frontmatter & abschließenden ## Belege-Abschnitt sauber', () => {
    const src = path.join(tmpDir, 'ausgaben', '2026-12-14-elternbrief.md');
    const rStdout = run(['export', src]);
    assert.ok(!rStdout.stdout.includes('zielperson:'), 'Frontmatter darf nicht enthalten sein');
    assert.ok(!rStdout.stdout.includes('## Belege (vor dem Versand löschen)'), 'Belege-Abschnitt muss entfernt sein');
    assert.ok(!rStdout.stdout.includes('[[teamrunde]]'), 'Beleg-Links müssen entfernt sein');
    assert.ok(rStdout.stdout.includes('# Einladung zum Elternabend'));
    assert.ok(rStdout.stdout.includes('## Belege im Codeblock bleiben erhalten'), 'Codeblock darf nicht abgeschnitten werden');
    assert.ok(rStdout.stdout.trimEnd().endsWith('Freundliche Grüße'));

    const outPath = path.join(tmpDir, 'export-clean.md');
    const rFile = run(['export', src, '--out', outPath]);
    assert.ok(rFile.stdout.includes('Exportiert:'));
    assert.equal(fs.readFileSync(outPath, 'utf8'), rStdout.stdout);
  });

  console.log(`\nAlle ${passed} Tests bestanden.`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
