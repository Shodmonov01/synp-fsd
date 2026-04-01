/**
 * Собирает данные схемы зубов из отдельных SVG (как в Figma):
 *   src/shared/icons/tooth/schema/{1|2|3|4}/{front|above|back}{FDI}.svg
 *
 * front → buccal (Спереди), above → occlusal (Сверху), back → lingual (Сзади).
 *
 * Папки 1–4 соответствуют квадрантам экспорта; номер зуба всегда в имени файла.
 *
 * Запуск: node scripts/ingest-schema-full-svg.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const schemaRoot = path.join(root, 'src/shared/icons/tooth/schema');
const outData = path.join(root, 'src/shared/icons/tooth/svg/schemaProjectionPathData.ts');
const outViewBox = path.join(root, 'src/shared/icons/tooth/svg/schemaProjectionViewBox.ts');

const QUADRANT_SUBDIRS = ['1', '2', '3', '4'];

/** префикс в имени файла → ключ проекции в коде */
const PREFIX_TO_PROJECTION = {
  front: 'buccal',
  above: 'occlusal',
  back: 'lingual',
};

const FILE_RE = /^(front|above|back)(\d+)\.svg$/i;

function esc(str) {
  return str.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

function parseViewBox(svgText) {
  const m = svgText.match(/viewBox="([^"]+)"/);
  if (m) return m[1].trim();
  const wm = svgText.match(/width="(\d+(?:\.\d+)?)"[^>]*height="(\d+(?:\.\d+)?)"/);
  if (wm) return `0 0 ${wm[1]} ${wm[2]}`;
  return '0 0 64 64';
}

function extractPathD(svgText) {
  const parts = [...svgText.matchAll(/<path\s+[^>]*d="([^"]+)"/g)].map((x) => x[1]);
  if (parts.length === 0) return null;
  return parts.join(' ');
}

function main() {
  /** @type {Record<string, Record<string, string>>} */
  const byTooth = {};
  /** @type {Record<string, Record<string, string>>} */
  const viewBoxByToothProj = {};

  for (const sub of QUADRANT_SUBDIRS) {
    const dir = path.join(schemaRoot, sub);
    if (!fs.existsSync(dir)) {
      console.warn('skip missing dir', sub);
      continue;
    }
    const names = fs.readdirSync(dir);
    for (const name of names) {
      const match = name.match(FILE_RE);
      if (!match) continue;
      const prefix = match[1].toLowerCase();
      const proj = PREFIX_TO_PROJECTION[prefix];
      if (!proj) continue;
      const tooth = String(Number(match[2]));
      const abs = path.join(dir, name);
      const text = fs.readFileSync(abs, 'utf8');
      const d = extractPathD(text);
      if (!d) {
        console.warn('skip (no path):', path.relative(root, abs));
        continue;
      }
      const vb = parseViewBox(text);
      if (!byTooth[tooth]) byTooth[tooth] = {};
      if (!viewBoxByToothProj[tooth]) viewBoxByToothProj[tooth] = {};
      byTooth[tooth][proj] = d;
      viewBoxByToothProj[tooth][proj] = vb;
    }
  }

  const ROW_PROJECTION = ['buccal', 'occlusal', 'lingual'];

  const teethKeys = Object.keys(byTooth)
    .map(Number)
    .sort((a, b) => a - b);

  const entries = teethKeys.map((t) => {
    const o = byTooth[t];
    const inner = ROW_PROJECTION.map((p) => `      ${p}: \`${esc(o[p])}\``).join(',\n');
    return `  ${t}: {\n${inner},\n  }`;
  });

  const vbEntries = teethKeys.map((t) => {
    const o = viewBoxByToothProj[t];
    const inner = ROW_PROJECTION.map((p) => `      ${p}: '${o[p]}'`).join(',\n');
    return `  ${t}: {\n${inner},\n  }`;
  });

  const dataFile = `import type { ToothSchemaProjection } from '../schemaView';
import type { FdiToothId } from '../types';

export type SchemaProjectionPathMap = Partial<
  Record<FdiToothId, Partial<Record<ToothSchemaProjection, string>>>
>;

/** Сгенерировано: node scripts/ingest-schema-full-svg.mjs (schema/{1–4}/front|above|back{FDI}.svg) */
export const SCHEMA_PROJECTION_PATH_D: SchemaProjectionPathMap = {
${entries.join(',\n')},
};

/**
 * Исходники: schema/1 … schema/4, имена front|above|back + номер FDI (как в макете).
 */
`;

  const vbFile = `import type { ToothSchemaProjection } from '../schemaView';
import type { FdiToothId } from '../types';

export type SchemaProjectionViewBoxMap = Partial<
  Record<FdiToothId, Partial<Record<ToothSchemaProjection, string>>>
>;

/** Сгенерировано: node scripts/ingest-schema-full-svg.mjs (viewBox из каждого отдельного SVG) */
export const SCHEMA_PROJECTION_VIEWBOX: SchemaProjectionViewBoxMap = {
${vbEntries.join(',\n')},
};
`;

  fs.writeFileSync(outData, dataFile, 'utf8');
  fs.writeFileSync(outViewBox, vbFile, 'utf8');
  console.log('Wrote', outData);
  console.log('Wrote', outViewBox);
  console.log('Teeth:', teethKeys.length, teethKeys.join(', '));
}

main();
