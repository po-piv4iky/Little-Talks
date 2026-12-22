export const AGE_GROUP_IDS = ["0-12m", "12-24m"] as const;

export type AgeGroupId = (typeof AGE_GROUP_IDS)[number];
export type AgeFilter = AgeGroupId | "all";

export function isAgeFilter(value: unknown): value is AgeFilter {
  return value === "all" || AGE_GROUP_IDS.some((id) => id === value);
}
