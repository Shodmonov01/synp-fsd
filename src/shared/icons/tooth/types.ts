export const UPPER_FDI_TEETH = [
  11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 28,
] as const;

export const LOWER_FDI_TEETH = [
  31, 32, 33, 34, 35, 36, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48,
] as const;

export type UpperFdiToothId = (typeof UPPER_FDI_TEETH)[number];

export type LowerFdiToothId = (typeof LOWER_FDI_TEETH)[number];

export type FdiToothId = UpperFdiToothId | LowerFdiToothId;

export type JawKind = 'upper' | 'lower';
