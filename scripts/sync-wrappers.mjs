#!/usr/bin/env node
/**
 * Single-Source-of-Truth generator for all Fundus CLI wrappers
 * (.agents/skills/, .claude/commands/, .gemini/commands/, .opencode/commands/)
 * and agent/KERN.txt.
 *
 * Usage:
 *   node scripts/sync-wrappers.mjs          # regenerate all 44 wrappers + agent/KERN.txt
 *   node scripts/sync-wrappers.mjs --check  # verify everything is in sync (exit 0/1)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK_MODE = process.argv.includes('--check');

export const COMMANDS = [
  {
    name: 'aktualisieren',
    description: 'Eine neue Fundus-Version übernehmen, ohne dass sich an deinen Dateien etwas ändert',
    hint: '[ZIP-Datei]',
    explicitOnly: true,
  },
  {
    name: 'ansicht-bauen',
    description: 'Eine eigene Übersicht, Auswertung oder Grafik aus deinem Wiki für den Browser bauen',
    hint: '[was die Ansicht zeigen soll]',
    explicitOnly: false,
  },
  {
    name: 'aufnehmen',
    description: 'Neue Dateien aus dem Eingang ins Wiki holen',
    hint: '[Datei]',
    explicitOnly: false,
  },
  {
    name: 'einrichten',
    description: 'Dein Wiki auf dich zuschneiden: Themen, Fragen, Ton',
    hint: '[was sich ändern soll]',
    explicitOnly: true,
  },
  {
    name: 'feierabend',
    description: 'Stand für das nächste Mal festhalten',
    hint: null,
    explicitOnly: true,
  },
  {
    name: 'fragen',
    description: 'Im Wiki nachschlagen, mit Fundstellen',
    hint: '[deine Frage]',
    explicitOnly: false,
  },
  {
    name: 'pruefen',
    description: 'Wiki durchsehen: Fehler, Veraltetes, Widersprüche, Lücken',
    hint: null,
    explicitOnly: true,
  },
  {
    name: 'schreiben',
    description: 'Brief, Rundschreiben oder anderen Text aus deinem Wiki entwerfen',
    hint: '[was, für wen]',
    explicitOnly: false,
  },
  {
    name: 'stand',
    description: 'Wo stehen wir, und was ist als Nächstes dran?',
    hint: null,
    explicitOnly: false,
  },
  {
    name: 'uebernehmen',
    description: 'Alte Notizen und Ordner aus quellen/bestand/ ins Wiki einbinden',
    hint: '[Ordner]',
    explicitOnly: false,
  },
  {
    name: 'zusammenhaenge',
    description: 'Verbindungen zwischen Themen suchen und Brücken vorschlagen',
    hint: '[Seiten oder Zeitraum]',
    explicitOnly: false,
  },
];

const STATIC_KERN_PATHS = [
  'AGENTS.md',
  'CLAUDE.md',
  'GEMINI.md',
  'README.md',
  'CHANGELOG.md',
  'LICENSE',
  '.gitignore',
  'agent/VERSION',
  'agent/KERN.txt',
  'agent/ablaeufe/',
  'agent/leitplanken/',
  'agent/regeln/',
  'agent/migration/',
  'agent/werkzeug/',
  'ansicht/',
  'handbuch/',
  'module/.gitkeep',
  '.obsidian/snippets/ich-callout.css',
  'agent/vorlagen/akteur.md',
  'agent/vorlagen/begriff.md',
  'agent/vorlagen/bruecke.md',
  'agent/vorlagen/meta.md',
  'agent/vorlagen/notiz.md',
  'agent/vorlagen/projekt.md',
  'agent/vorlagen/quelle.md',
];

const KERN_HEADER = `# Kern-Dateien von Fundus
#
# Ein Update ersetzt genau diese Pfade (ein Pfad mit / am Ende: der ganze
# Ordner) und nichts sonst. Ersetzen heißt: löschen und die Fassung aus der
# neuen Version an dieselbe Stelle kopieren.
#
# Nicht von Fundus und nie ersetzt:
# - der Person: SOUL.md, EINRICHTUNG.md, eigen/, quellen/, ausgaben/,
#   module/<modulname>.lokal.md, agent/vorlagen/eigen-*.md, eigene Befehle
#   (.claude/commands/eigen-*.md, .agents/skills/eigen-*/,
#   .gemini/commands/eigen-*.toml, .opencode/commands/eigen-*.md),
#   .obsidian/*.json und alles Übrige in .claude/, .agents/, .gemini/,
#   .opencode/ und .obsidian/
# - dem Agenten: wiki/ (fehlt dort eine Datei, die eine neue Version braucht,
#   etwa wiki/meta/leitfragen.md, legt der Agent sie an)
# - den Autorinnen und Autoren eines Moduls: module/<modulname>/`;

function yamlQuote(str) {
  return `'${str.replace(/'/g, "''")}'`;
}

function tomlQuote(str) {
  return `"${str.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function renderSkill(cmd) {
  const sep = /[.!?]$/.test(cmd.description) ? ' ' : '. ';
  const suffix = cmd.explicitOnly
    ? 'Fundus-Ablauf; nur, wenn die Person es ausdrücklich verlangt.'
    : 'Fundus-Ablauf; verwenden, wenn AGENTS.md unter „Wenn … dann“ auf ihn zeigt.';
  return [
    '---',
    `name: ${cmd.name}`,
    `description: ${yamlQuote(`${cmd.description}${sep}${suffix}`)}`,
    '---',
    '',
    'Falls in dieser Sitzung noch nicht geschehen: erst `AGENTS.md` → *Sitzungsbeginn*.',
    `Dann lies \`agent/ablaeufe/${cmd.name}.md\` und folge ihm.`,
    '',
    'Zusatz der Person: was sie beim Aufruf dazugeschrieben hat (sonst keiner).',
    '',
  ].join('\n');
}

function renderClaude(cmd) {
  const lines = [
    '---',
    `description: ${yamlQuote(cmd.description)}`,
  ];
  if (cmd.hint) lines.push(`argument-hint: "${cmd.hint}"`);
  lines.push(
    'disable-model-invocation: true',
    '---',
    '',
    'Falls in dieser Sitzung noch nicht geschehen: erst `AGENTS.md` → *Sitzungsbeginn*.',
    `Dann lies \`agent/ablaeufe/${cmd.name}.md\` und folge ihm.`,
    '',
    'Zusatz der Person: $ARGUMENTS',
    '',
  );
  return lines.join('\n');
}

function renderGemini(cmd) {
  return [
    `description = ${tomlQuote(cmd.description)}`,
    'prompt = """',
    'Falls in dieser Sitzung noch nicht geschehen: erst `AGENTS.md` → *Sitzungsbeginn*.',
    `Dann lies \`agent/ablaeufe/${cmd.name}.md\` und folge ihm.`,
    '',
    'Zusatz der Person: {{args}}',
    '"""',
    '',
  ].join('\n');
}

function renderOpencode(cmd) {
  return [
    '---',
    `description: ${yamlQuote(cmd.description)}`,
    '---',
    '',
    'Falls in dieser Sitzung noch nicht geschehen: erst `AGENTS.md` → *Sitzungsbeginn*.',
    `Dann lies \`agent/ablaeufe/${cmd.name}.md\` und folge ihm.`,
    '',
    'Zusatz der Person: $ARGUMENTS',
    '',
  ].join('\n');
}

function renderKern(commands) {
  const names = commands.map((c) => c.name);
  const paths = [
    ...STATIC_KERN_PATHS,
    ...names.map((n) => `.claude/commands/${n}.md`),
    ...names.map((n) => `.agents/skills/${n}/`),
    ...names.map((n) => `.gemini/commands/${n}.toml`),
    ...names.map((n) => `.opencode/commands/${n}.md`),
  ];
  return `${KERN_HEADER}\n\n${paths.join('\n')}\n`;
}

function buildExpectedFiles() {
  const sorted = [...COMMANDS].sort((a, b) => a.name.localeCompare(b.name));
  const files = new Map();
  for (const cmd of sorted) {
    files.set(`.agents/skills/${cmd.name}/SKILL.md`, renderSkill(cmd));
    files.set(`.claude/commands/${cmd.name}.md`, renderClaude(cmd));
    files.set(`.gemini/commands/${cmd.name}.toml`, renderGemini(cmd));
    files.set(`.opencode/commands/${cmd.name}.md`, renderOpencode(cmd));
  }
  files.set('agent/KERN.txt', renderKern(sorted));
  return { sorted, files };
}

function findStaleWrappers(sorted) {
  const known = new Set(sorted.map((c) => c.name));
  const stale = [];
  const checks = [
    { dir: '.claude/commands', ext: '.md', isDir: false },
    { dir: '.gemini/commands', ext: '.toml', isDir: false },
    { dir: '.opencode/commands', ext: '.md', isDir: false },
    { dir: '.agents/skills', ext: '', isDir: true },
  ];
  for (const { dir, ext, isDir } of checks) {
    const absDir = path.join(ROOT, dir);
    if (!fs.existsSync(absDir)) continue;
    for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name.startsWith('eigen-')) continue;
      if (isDir && entry.isDirectory()) {
        if (!known.has(entry.name)) stale.push(`${dir}/${entry.name}/`);
      } else if (!isDir && entry.isFile() && entry.name.endsWith(ext)) {
        const stem = entry.name.slice(0, -ext.length);
        if (!known.has(stem)) stale.push(`${dir}/${entry.name}`);
      }
    }
  }
  return stale;
}

function main() {
  const { sorted, files } = buildExpectedFiles();

  // Verify every command has a matching workflow file in agent/ablaeufe/
  const missingWorkflows = sorted
    .map((c) => `agent/ablaeufe/${c.name}.md`)
    .filter((rel) => !fs.existsSync(path.join(ROOT, rel)));
  if (missingWorkflows.length > 0) {
    console.error('Fehlende Ablauf-Dateien:', missingWorkflows.join(', '));
    process.exit(1);
  }

  const stale = findStaleWrappers(sorted);
  const diffs = [];
  let updated = 0;

  for (const [rel, expected] of files) {
    const abs = path.join(ROOT, rel);
    const current = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
    if (current !== expected) {
      diffs.push(rel);
      if (!CHECK_MODE) {
        fs.mkdirSync(path.dirname(abs), { recursive: true });
        fs.writeFileSync(abs, expected, 'utf8');
        updated++;
      }
    }
  }

  // Verify every path listed in agent/KERN.txt exists on disk
  const kernLines = files
    .get('agent/KERN.txt')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
  const missingKern = kernLines.filter((rel) => !fs.existsSync(path.join(ROOT, rel)));

  if (CHECK_MODE) {
    if (diffs.length || stale.length || missingKern.length) {
      if (diffs.length) console.error(`Nicht synchron (${diffs.length}):\n  ${diffs.join('\n  ')}`);
      if (stale.length) console.error(`Verwaiste Wrapper (${stale.length}):\n  ${stale.join('\n  ')}`);
      if (missingKern.length) console.error(`Fehlende KERN.txt-Pfade (${missingKern.length}):\n  ${missingKern.join('\n  ')}`);
      process.exit(1);
    }
    console.log(`OK: ${files.size - 1} Wrapper + agent/KERN.txt (${kernLines.length} Pfade) sind synchron.`);
    return;
  }

  if (stale.length) {
    console.error(`Warnung: verwaiste Wrapper gefunden (nicht automatisch gelöscht):\n  ${stale.join('\n  ')}`);
  }
  if (missingKern.length) {
    console.error(`Fehler: KERN.txt nennt fehlende Pfade:\n  ${missingKern.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`Synchronisiert: ${updated} von ${files.size} Dateien aktualisiert (${sorted.length * 4} Wrapper + agent/KERN.txt).`);
}

main();
