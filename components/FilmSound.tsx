'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

const soundtrack = '/audio/soundtrack.m4a';
const impactTime = 1.25;
const maxFrameStep = .85;

class ScrollAudio {
  readonly context = new AudioContext();
  private readonly gain = this.context.createGain();
  private readonly abort = new AbortController();
  private readonly sources = new Set<AudioBufferSourceNode>();
  private forward?: AudioBuffer;
  private reverse?: AudioBuffer;
  private lastGrain = -Infinity;
  private impactUntil = -Infinity;

  constructor(private readonly onAudible: (audible: boolean) => void) {
    this.gain.connect(this.context.destination);
  }

  async load() {
    await this.context.resume();
    const response = await fetch(soundtrack, { signal: this.abort.signal });
    if (!response.ok) throw new Error('Unable to load the film soundtrack.');
    const forward = await this.context.decodeAudioData(await response.arrayBuffer());
    if (this.abort.signal.aborted) return;
    const reverse = this.context.createBuffer(forward.numberOfChannels, forward.length, forward.sampleRate);
    for (let channel = 0; channel < forward.numberOfChannels; channel++) {
      reverse.getChannelData(channel).set(forward.getChannelData(channel));
      reverse.getChannelData(channel).reverse();
    }
    this.forward = forward;
    this.reverse = reverse;
  }

  seek(from: number, to: number) {
    if (!this.forward || !this.reverse || this.context.state !== 'running') return;
    const distance = Math.abs(to - from);
    if (distance < .03) return;

    const now = this.context.currentTime;
    const rewind = from > to;
    const hitsCrystal = rewind ? from >= impactTime && to < impactTime : from < impactTime && to >= impactTime;
    const nearImpact = Math.abs(to - impactTime) < .18;
    if (hitsCrystal && (distance <= maxFrameStep || nearImpact) && now >= this.impactUntil) {
      // Let the original impact ring out at its recorded speed, even when the frame stops.
      this.play(this.forward, impactTime, .67, .64, .012, .21);
      this.impactUntil = now + .7;
      return;
    }

    if (distance > maxFrameStep || now - this.lastGrain < .07 || (now < this.impactUntil && Math.abs(to - impactTime) < .7)) return;
    const offset = rewind ? this.reverse.duration - to : to;
    const buffer = rewind ? this.reverse : this.forward;
    // Overlap short, tapered excerpts so a stopped scroll fades without a hard audio cut.
    this.play(buffer, offset, .14, .42, .035, .065);
    this.lastGrain = now;
  }

  silence() {
    for (const source of this.sources) source.stop();
    this.sources.clear();
    this.onAudible(false);
  }

  dispose() {
    this.abort.abort();
    this.silence();
    void this.context.close().catch(() => {});
  }

  private play(buffer: AudioBuffer, offset: number, length: number, level: number, fadeIn: number, fadeOut: number) {
    const duration = Math.min(length, buffer.duration - offset);
    if (duration < .025) return;
    const gain = this.context.createGain();
    const source = this.context.createBufferSource();
    const now = this.context.currentTime;
    source.buffer = buffer;
    source.connect(gain).connect(this.gain);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + Math.min(fadeIn, duration * .35));
    gain.gain.setValueAtTime(level, now + Math.max(duration - fadeOut, duration * .45));
    gain.gain.linearRampToValueAtTime(0, now + duration);
    const wasSilent = this.sources.size === 0;
    this.sources.add(source);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (this.sources.delete(source) && this.sources.size === 0) this.onAudible(false);
    };
    source.start(now, offset, duration);
    if (wasSilent) this.onAudible(true);
  }
}

type SoundControls = {
  enabled: boolean;
  audible: boolean;
  unavailable: boolean;
  toggle: () => void;
  showFrame: (time: number) => void;
  reset: () => void;
};

const SoundContext = createContext<SoundControls | null>(null);

export function FilmSound({ children }: { children: ReactNode }) {
  const engine = useRef<ScrollAudio | null>(null);
  const lastFrame = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [audible, setAudible] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const reset = useCallback(() => {
    lastFrame.current = null;
    engine.current?.silence();
  }, []);

  const showFrame = useCallback((time: number) => {
    const from = lastFrame.current;
    lastFrame.current = time;
    if (from !== null && !document.hidden) engine.current?.seek(from, time);
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => { if (document.hidden) reset(); };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      engine.current?.dispose();
      engine.current = null;
    };
  }, [reset]);

  function toggle() {
    if (engine.current) {
      engine.current.dispose();
      engine.current = null;
      setEnabled(false);
      return;
    }

    setUnavailable(false);
    try {
      const next = new ScrollAudio(setAudible);
      engine.current = next;
      setEnabled(true);
      void next.load().catch(() => {
        if (engine.current !== next) return;
        next.dispose();
        engine.current = null;
        setEnabled(false);
        setUnavailable(true);
      });
    } catch {
      setUnavailable(true);
    }
  }

  return <SoundContext.Provider value={{ enabled, audible, unavailable, toggle, showFrame, reset }}>{children}</SoundContext.Provider>;
}

export function useFilmSound() {
  const controls = useContext(SoundContext);
  if (!controls) throw new Error('FilmSound provider is missing.');
  return controls;
}
