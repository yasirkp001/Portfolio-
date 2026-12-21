"use client";

import { useRef, useState } from "react";

export function BackgroundMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    setError(false);
    player.volume = 0.35;
    try {
      await player.play();
    } catch (reason) {
      if (reason instanceof DOMException && reason.name === "AbortError") return;
      setError(true);
    }
  }

  return (
    <div className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex items-center gap-2">
      <audio ref={audio} src="/piano.m4a" loop preload="none"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {error && <span role="alert" className="bg-white p-2 text-sm">Can’t play audio. Try again.</span>}
      <button type="button" onClick={toggle}
        aria-label={playing ? "Pause piano music" : "Play piano music"}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-sm font-medium tracking-tight text-black shadow-sm hover:bg-neutral-100 focus-visible:outline-offset-4">
        <svg aria-hidden="true" className="size-3.5 fill-current" viewBox="0 0 16 16">
          <path d={playing ? "M3 2h4v12H3zM9 2h4v12H9z" : "M3 1v14l12-7z"} />
        </svg>
        Piano
      </button>
    </div>
  );
}
