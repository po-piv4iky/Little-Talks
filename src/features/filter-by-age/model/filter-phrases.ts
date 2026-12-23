import type { AgeFilter } from "@/entities/activity";
import type { Phrase } from "@/entities/phrase";

export function isPhraseVisible(phrase: Phrase, ageFilter: AgeFilter): boolean {
  return ageFilter === "all" || phrase.ageGroups?.includes(ageFilter) === true;
}

export function filterPhrases(
  phrases: readonly Phrase[],
  ageFilter: AgeFilter,
): readonly Phrase[] {
  return phrases.filter((phrase) => isPhraseVisible(phrase, ageFilter));
}
