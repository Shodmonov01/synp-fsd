import type { FdiToothId } from './types';

/**
 * Проекции зуба в схеме (как в макете: спереди / сверху / сзади).
 * В ассетах Figma/файлах: front → buccal, above → occlusal, back → lingual.
 */
export type ToothSchemaProjection = 'buccal' | 'occlusal' | 'lingual';

export const TOOTH_SCHEMA_PROJECTION_ROWS: readonly {
  id: ToothSchemaProjection;
  label: string;
}[] = [
  { id: 'buccal', label: 'Спереди' },
  { id: 'occlusal', label: 'Сверху' },
  { id: 'lingual', label: 'Сзади' },
] as const;

/** Нижняя челюсть в макете: сверху вниз Сзади → Сверху → Спереди */
export const TOOTH_SCHEMA_PROJECTION_ROWS_LOWER: readonly {
  id: ToothSchemaProjection;
  label: string;
}[] = [
  { id: 'lingual', label: 'Сзади' },
  { id: 'occlusal', label: 'Сверху' },
  { id: 'buccal', label: 'Спереди' },
] as const;

/** Квадрант 1 (верх справа у пациента) — на экране слева, от 18 к 11 */
export const SCHEMA_UPPER_RIGHT: readonly FdiToothId[] = [
  18, 17, 16, 15, 14, 13, 12, 11,
];

/** Квадрант 2 (верх слева у пациента) — на экране справа, 21–28 */
export const SCHEMA_UPPER_LEFT: readonly FdiToothId[] = [
  21, 22, 23, 24, 25, 26, 27, 28,
];

/** Квадрант 4 (низ справа у пациента) — на экране слева, 48–41 */
export const SCHEMA_LOWER_RIGHT: readonly FdiToothId[] = [
  48, 47, 46, 45, 44, 43, 42, 41,
];

/** Квадрант 3 (низ слева у пациента) — на экране справа, 31–38 */
export const SCHEMA_LOWER_LEFT: readonly FdiToothId[] = [
  31, 32, 33, 34, 35, 36, 37, 38,
];

export type DentalVisualizationKind = 'mouth' | 'schema';

export const DENTAL_VISUALIZATION_OPTIONS: readonly {
  id: DentalVisualizationKind;
  label: string;
}[] = [
  { id: 'mouth', label: 'Вид в пасти' },
  { id: 'schema', label: 'Схема зубов' },
] as const;

export function getToothSchemaProjectionLabel(
  projection: ToothSchemaProjection,
): string {
  const row = TOOTH_SCHEMA_PROJECTION_ROWS.find((r) => r.id === projection);
  return row?.label ?? projection;
}

export function getToothSchemaProjectionRowsForJaw(
  jaw: 'upper' | 'lower',
): readonly { id: ToothSchemaProjection; label: string }[] {
  return jaw === 'upper'
    ? TOOTH_SCHEMA_PROJECTION_ROWS
    : TOOTH_SCHEMA_PROJECTION_ROWS_LOWER;
}
