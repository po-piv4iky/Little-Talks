import { useCallback } from "react";
import { useTranslation } from "react-i18next";

import type { Phrase } from "@/entities/phrase";
import { IconButton } from "@/shared/ui";

interface PlayPhraseButtonProps {
  phrase: Phrase;
  disabled: boolean;
  onPlay: (phrase: Phrase) => void;
}

export function PlayPhraseButton({ phrase, disabled, onPlay }: PlayPhraseButtonProps) {
  const { t } = useTranslation("activities");
  const handlePress = useCallback(() => onPlay(phrase), [onPlay, phrase]);

  return (
    <IconButton
      icon="play"
      variant="filled"
      accessibilityLabel={t("playPhrase", { phrase: phrase.english })}
      disabled={disabled}
      onPress={handlePress}
    />
  );
}
