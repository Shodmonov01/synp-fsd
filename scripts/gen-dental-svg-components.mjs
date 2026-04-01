import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Генерирует только модули с данными path `d` (по одному на зуб).
 * React-компоненты: ToothPathGroup, UpperDentalArchSvg, LowerDentalArchSvg — правятся вручную.
 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const up = fs.readFileSync(path.join(root, 'src/shared/icons/Uptooth.svg'), 'utf8');
const down = fs.readFileSync(path.join(root, 'src/shared/icons/Downtooth.svg'), 'utf8');

const upPaths = [...up.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
const downPaths = [...down.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);

const upIds = [18, 17, 16, 15, 11, 12, 13, 14, 28, 27, 26, 25, 21, 22, 23, 24];
const downIds = [41, 42, 43, 44, 45, 48, 47, 46, 31, 32, 33, 34, 35, 38, 37, 36];

if (upPaths.length !== 16 || downPaths.length !== 16) {
  throw new Error(`Expected 16 paths each, got upper ${upPaths.length}, lower ${downPaths.length}`);
}

function escTemplateLiteral(str) {
  return str.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

const upperData = `import type { UpperFdiToothId } from '../types';

export interface UpperArchToothPath {
  id: UpperFdiToothId;
  d: string;
}

/** Порядок и нумерация FDI — как в экспорте Uptooth.svg */
export const UPPER_ARCH_TOOTH_PATHS: readonly UpperArchToothPath[] = [
${upIds.map((id, i) => `  { id: ${id}, d: \`${escTemplateLiteral(upPaths[i])}\` }`).join(',\n')},
] as const;
`;

const lowerData = `import type { LowerFdiToothId } from '../types';

export interface LowerArchToothPath {
  id: LowerFdiToothId;
  d: string;
}

/** Порядок и нумерация FDI — как в экспорте Downtooth.svg */
export const LOWER_ARCH_TOOTH_PATHS: readonly LowerArchToothPath[] = [
${downIds.map((id, i) => `  { id: ${id}, d: \`${escTemplateLiteral(downPaths[i])}\` }`).join(',\n')},
] as const;
`;

const outDir = path.join(root, 'src/shared/icons/tooth/svg');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'upperArchPathData.ts'), upperData, 'utf8');
fs.writeFileSync(path.join(outDir, 'lowerArchPathData.ts'), lowerData, 'utf8');
console.log('Wrote upperArchPathData.ts, lowerArchPathData.ts');
