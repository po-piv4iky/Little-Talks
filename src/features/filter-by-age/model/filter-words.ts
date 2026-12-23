import type { AgeFilter } from "@/entities/activity";
import type { Phrase } from "@/entities/phrase";
import type { Word } from "@/entities/word";

export function filterWords(
  words: readonly Word[],
  visiblePhrases: readonly Phrase[],
  ageFilter: AgeFilter,
): readonly Word[] {
  if (ageFilter === "all") return words;

  const visiblePhraseIds = new Set(visiblePhrases.map((phrase) => phrase.id));
  return words.filter((word) =>
    word.phraseIds?.some((id) => visiblePhraseIds.has(id)),
  );
}
