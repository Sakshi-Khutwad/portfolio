import { useEffect, useRef } from "react";

const CLICKABLE_SELECTOR =
  'a, button, input[type="button"], input[type="submit"], [role="button"]';

export default function useClickSound() {
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const playClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest(CLICKABLE_SELECTOR)) return;

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const context =
        audioContextRef.current || new AudioContextClass({ latencyHint: "interactive" });
      audioContextRef.current = context;
      context.resume?.();

      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(620, now);
      oscillator.frequency.exponentialRampToValueAtTime(380, now + 0.055);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.08);
    };

    document.addEventListener("click", playClick);

    return () => {
      document.removeEventListener("click", playClick);
      audioContextRef.current?.close();
    };
  }, []);
}
