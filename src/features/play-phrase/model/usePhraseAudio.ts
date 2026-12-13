import { useAudioPlayer, type AudioStatus } from "expo-audio";
import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { Platform } from "react-native";

import { PHRASE_AUDIO, type Phrase } from "@/entities/phrase";

type PlaybackError = "AUDIO_NOT_FOUND" | "AUDIO_PLAYBACK_FAILED";
type Observation = {
  phase: "active" | "interrupted" | "ended" | "failed";
  position: number;
  checkedAt: number;
  idleSince: number;
  errorReported: boolean;
};

const POLL_INTERVAL_MS = 1000;
const INTERRUPTION_GRACE_MS = 5000;
const STALL_TIMEOUT_MS = 20000;

function observePlayback(
  previous: Observation,
  status: AudioStatus,
  readyAndPaused: boolean,
  now: number,
  eventError: boolean,
): Observation {
  const progressed = status.currentTime !== previous.position;
  const missedSamples = now - previous.checkedAt > 2 * POLL_INTERVAL_MS;
  const resuming = previous.phase === "interrupted" && !readyAndPaused;
  const idleSince = progressed || missedSamples || resuming ? now : previous.idleSince;
  const idleMs = now - idleSince;
  const advanced = status.playing && status.currentTime > previous.position;
  const errorReported = eventError || (previous.errorReported && !advanced);
  // Android reports the decoder error in an event, then ExoPlayer enters idle.
  // On web Expo dispatches errors directly from the current media element.
  const sourceFailed =
    (errorReported && status.playbackState === "idle") ||
    (eventError && Platform.OS === "web" && !status.playing && !status.isBuffering);

  let phase: Observation["phase"] = "active";
  if (status.error || status.playbackState === "failed" || sourceFailed) {
    phase = "failed";
  } else if (
    status.didJustFinish || status.playbackState === "ended" ||
    (!status.playing && status.isLoaded && status.duration > 0 && status.currentTime >= status.duration)
  ) {
    phase = "ended";
  } else if (readyAndPaused) {
    const grace = status.currentTime > 0 ? INTERRUPTION_GRACE_MS : STALL_TIMEOUT_MS;
    if (previous.phase === "interrupted" || idleMs >= grace) phase = "interrupted";
  } else if (idleMs >= STALL_TIMEOUT_MS) {
    phase = "failed";
  }
  return { phase, position: status.currentTime, checkedAt: now, idleSince, errorReported };
}

export function usePhraseAudio() {
  const player = useAudioPlayer(null);
  const [activePhraseId, setActivePhraseId] = useState<string | null>(null);
  const [error, setError] = useState<PlaybackError | null>(null);
  const focusedPlay = useRef<((phrase: Phrase) => void) | null>(null);

  useFocusEffect(useCallback(() => {
    let current: { phraseId: string; observed: Observation } | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function reset(nextError: PlaybackError | null = null) {
      clearTimeout(timer);
      if (current) {
        current = null;
        try {
          player.pause();
          player.replace(null);
        } catch (cause) {
          console.warn("Could not clear phrase audio", cause);
        }
      }
      setActivePhraseId(null);
      setError(nextError);
    }

    function inspect(eventError = false) {
      if (!current) return;
      clearTimeout(timer);
      try {
        const status = player.currentStatus;
        const paused = status.timeControlStatus === "paused" && !status.playing &&
          !status.isBuffering && status.isLoaded && player.isLoaded && player.paused;
        const previous = current.observed;
        const next = observePlayback(previous, status, paused, performance.now(), eventError);
        current.observed = next;
        if (next.phase === "failed") return reset("AUDIO_PLAYBACK_FAILED");
        if (next.phase === "ended") return reset();
        if (next.phase !== previous.phase) {
          setActivePhraseId(next.phase === "active" ? current.phraseId : null);
        }
        if (next.phase === "active") timer = setTimeout(inspect, POLL_INTERVAL_MS);
      } catch {
        reset("AUDIO_PLAYBACK_FAILED");
      }
    }

    const subscription = player.addListener("playbackStatusUpdate", (event) => {
      if (current?.observed.phase === "interrupted" || event.didJustFinish || event.error || event.mediaServicesDidReset) {
        inspect(Boolean(event.error));
      }
    });

    focusedPlay.current = (phrase) => {
      if (current?.observed.phase === "interrupted") inspect();
      if (current && current.observed.phase !== "interrupted") return;

      const source = phrase.audioKey ? PHRASE_AUDIO[phrase.audioKey] : undefined;
      if (source == null) return setError("AUDIO_NOT_FOUND");
      if (current) reset();

      try {
        player.replace(source);
        const now = performance.now();
        current = {
          phraseId: phrase.id,
          observed: { phase: "active", position: 0, checkedAt: now, idleSince: now, errorReported: false },
        };
        setError(null);
        setActivePhraseId(phrase.id);
        timer = setTimeout(inspect, POLL_INTERVAL_MS);
        player.play();
      } catch {
        reset("AUDIO_PLAYBACK_FAILED");
      }
    };

    return () => {
      focusedPlay.current = null;
      subscription.remove();
      reset();
    };
  }, [player]));

  const playPhrase = useCallback((phrase: Phrase) => focusedPlay.current?.(phrase), []);
  return { playPhrase, activePhraseId, isBusy: activePhraseId !== null, error };
}
