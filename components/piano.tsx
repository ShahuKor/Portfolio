"use client";
import { useRef } from "react";

// semitones from middle C
const whiteKeys = [
  { name: "C", note: 0, sharp: 1 },
  { name: "D", note: 2, sharp: 3 },
  { name: "E", note: 4 },
  { name: "F", note: 5, sharp: 6 },
  { name: "G", note: 7, sharp: 8 },
  { name: "A", note: 9, sharp: 10 },
  { name: "B", note: 11 },
  { name: "high C", note: 12, sharp: 13 },
  { name: "high D", note: 14, sharp: 15 },
  { name: "high E", note: 16 },
];

const createAudio = () => {
  // play even when the iphone is on silent
  const nav = navigator as Navigator & { audioSession?: { type: string } };
  if (nav.audioSession) nav.audioSession.type = "playback";
  return new AudioContext();
};

export default function Piano() {
  const audio = useRef<AudioContext | null>(null);

  const play = (note: number) => {
    audio.current ??= createAudio();
    const ctx = audio.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.value = 261.63 * 2 ** (note / 12);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.2);
  };

  const keyProps = (note: number) => ({
    onPointerDown: () => play(note),
    onClick: (e: React.MouseEvent) => {
      // detail is 0 when pressed with enter or space
      if (e.detail === 0) play(note);
      // phones only allow sound after the tap ends
      audio.current?.resume();
    },
  });

  return (
    <div className="flex h-24 w-full max-w-xs touch-manipulation select-none">
      {whiteKeys.map((key) => (
        <div key={key.name} className="relative flex-1">
          <button
            aria-label={key.name}
            className="h-full w-full rounded-b-sm border border-neutral-300 bg-white transition-colors active:bg-neutral-200 dark:border-neutral-600 dark:bg-neutral-200 dark:active:bg-neutral-400"
            {...keyProps(key.note)}
          />
          {key.sharp && (
            <button
              aria-label={`${key.name} sharp`}
              className="absolute top-0 left-full z-10 h-14 w-3/5 -translate-x-1/2 rounded-b-sm bg-neutral-800 transition-colors active:bg-neutral-500 dark:bg-neutral-900 dark:active:bg-neutral-600"
              {...keyProps(key.sharp)}
            />
          )}
        </div>
      ))}
    </div>
  );
}
