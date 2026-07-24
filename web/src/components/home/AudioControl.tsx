"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "the-pace-audio-enabled";
const AUDIO_SRC = "/audio/the-pace-background-track.mp3";
const DEFAULT_VOLUME = 0.2;

export function AudioControl() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasManuallyPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const playAudio = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return false;
    }

    audio.volume = DEFAULT_VOLUME;

    try {
      await audio.play();
      window.localStorage.setItem(STORAGE_KEY, "true");
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    setIsMounted(true);
    audio.volume = DEFAULT_VOLUME;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    let activated = false;
    const documentEvents: Array<keyof DocumentEventMap> = ["pointerdown", "touchstart", "click", "keydown"];
    const windowEvents: Array<keyof WindowEventMap> = ["scroll", "wheel", "touchmove"];

    const removeInteractionListeners = () => {
      documentEvents.forEach((eventName) => {
        document.removeEventListener(eventName, enableOnInteraction, true);
      });

      windowEvents.forEach((eventName) => {
        window.removeEventListener(eventName, enableOnInteraction);
      });
    };

    const enableOnInteraction = async () => {
      if (activated || !audio.paused || hasManuallyPausedRef.current) {
        return;
      }

      const started = await playAudio();

      if (!started) {
        return;
      }

      activated = true;
      removeInteractionListeners();
    };

    documentEvents.forEach((eventName) => {
      document.addEventListener(eventName, enableOnInteraction, true);
    });

    windowEvents.forEach((eventName) => {
      window.addEventListener(eventName, enableOnInteraction, { passive: true });
    });

    return () => {
      removeInteractionListeners();
    };
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (!audio.paused) {
      hasManuallyPausedRef.current = true;
      audio.pause();
      window.localStorage.setItem(STORAGE_KEY, "false");
      return;
    }

    hasManuallyPausedRef.current = false;
    await playAudio();
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="metadata" loop />
      <button
        type="button"
        onClick={() => void toggleAudio()}
        aria-label={isPlaying ? "Pausar trilha sonora" : "Tocar trilha sonora"}
        style={{
          right: "max(1rem, calc(env(safe-area-inset-right, 0px) + 1rem))",
          bottom: "max(1rem, calc(env(safe-area-inset-bottom, 0px) + 1rem))",
        }}
        className="group fixed z-[70] inline-flex cursor-pointer items-center gap-3 rounded-full border border-white/12 bg-black/84 px-4 py-3 text-white shadow-[0_14px_28px_rgba(0,0,0,0.22)] transition hover:border-white/20 hover:bg-black/92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pace-neon)] sm:bg-black/55 sm:px-4.5 sm:py-3.5 sm:backdrop-blur-xl"
      >
        <span
          className={`audio-bars ${isPlaying ? "audio-bars-active" : ""}`}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
          <span />
        </span>
        <span
          className={`font-heading text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${
            isPlaying ? "text-[var(--pace-neon)]" : "text-white/76"
          }`}
        >
          {isMounted && isPlaying ? "SOM ON" : "SOM OFF"}
        </span>
      </button>
    </>
  );
}
