import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Scene-aware crossfading audio engine with independent monsoon rain ambience.
 *
 * - When real MP3/OGG stems are provided in `proposalData.music.cues[key].src`,
 *   equal-power crossfades transition smoothly between scene cues.
 * - When stems are omitted (`src: null`), an honest minimal ambient preview runs
 *   using filtered noise for soft monsoon rain and a quiet, restrained fifth-based
 *   tanpura-inspired pad tuned softly per scene (never claiming to replace real
 *   bansuri, santoor, felt piano, or string recordings).
 */

// Subtle pitch ratios around D (146.83 Hz), softly echoing Raag Yaman evening warmth
const CUE_MODES = {
  opening: { drone: [146.83, 220.0], notes: [293.66, 369.99, 440.0], interval: 6600, level: 0.42 },
  memories: { drone: [146.83, 220.0], notes: [293.66, 329.63, 369.99, 440.0, 554.37], interval: 5200, level: 0.48 },
  littleThings: { drone: [164.81, 220.0], notes: [329.63, 369.99, 440.0, 493.88], interval: 5800, level: 0.46 },
  letter: { drone: [146.83, 220.0], notes: [293.66, 329.63, 369.99, 493.88], interval: 7200, level: 0.4 },
  proposal: { drone: [146.83, 220.0], notes: [369.99, 415.3, 440.0], interval: 8400, level: 0.28 },
  yes: { drone: [146.83, 220.0, 293.66], notes: [293.66, 369.99, 440.0, 554.37, 587.33], interval: 4600, level: 0.6 },
  notYet: { drone: [146.83, 220.0], notes: [293.66, 329.63, 440.0], interval: 7600, level: 0.34 },
};

function createPinkNoiseBuffer(ctx, seconds = 4) {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch += 1) {
    const data = buffer.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }
  }
  return buffer;
}

export function useAudio({
  cues,
  rainSrc = null,
  activeCue = 'opening',
  rainIntensity = 0.8,
  defaultVolume = 0.45,
  defaultRainVolume = 0.38,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [scoreVolume, setScoreVolume] = useState(defaultVolume);
  const [rainVolume, setRainVolume] = useState(defaultRainVolume);

  const activeCueMeta = cues?.[activeCue] || cues?.opening;
  const usingRealFile = Boolean(activeCueMeta?.src);
  const isPreviewMode = !usingRealFile;

  const ctxRef = useRef(null);
  const scoreMasterRef = useRef(null);
  const rainMasterRef = useRef(null);
  const rainSourceRef = useRef(null);
  const droneOscsRef = useRef([]);
  const pulseTimerRef = useRef(null);
  const cueRef = useRef(activeCue);
  const playingRef = useRef(false);
  const rainIntensityRef = useRef(rainIntensity);
  const scoreVolRef = useRef(scoreVolume);
  const rainVolRef = useRef(rainVolume);

  // Track HTMLAudioElements for optional real score stems
  const fileTracksRef = useRef({});
  const activeFileKeyRef = useRef(null);
  const rainElRef = useRef(null);
  const fadeTimersRef = useRef({});

  useEffect(() => {
    cueRef.current = activeCue;
  }, [activeCue]);

  useEffect(() => {
    rainIntensityRef.current = rainIntensity;
  }, [rainIntensity]);

  useEffect(() => {
    scoreVolRef.current = scoreVolume;
  }, [scoreVolume]);

  useEffect(() => {
    rainVolRef.current = rainVolume;
  }, [rainVolume]);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();

      // Score bus
      const scoreMaster = ctx.createGain();
      scoreMaster.gain.value = 0.0001;
      const scoreLP = ctx.createBiquadFilter();
      scoreLP.type = 'lowpass';
      scoreLP.frequency.value = 980;
      scoreLP.Q.value = 0.5;
      scoreMaster.connect(scoreLP);
      scoreLP.connect(ctx.destination);

      // Rain bus
      const rainMaster = ctx.createGain();
      rainMaster.gain.value = 0.0001;
      const rainBP = ctx.createBiquadFilter();
      rainBP.type = 'bandpass';
      rainBP.frequency.value = 1150;
      rainBP.Q.value = 0.42;
      const rainLP = ctx.createBiquadFilter();
      rainLP.type = 'lowpass';
      rainLP.frequency.value = 2600;
      rainMaster.connect(rainBP);
      rainBP.connect(rainLP);
      rainLP.connect(ctx.destination);

      ctxRef.current = ctx;
      scoreMasterRef.current = scoreMaster;
      rainMasterRef.current = rainMaster;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const stopPreviewNotes = useCallback(() => {
    if (pulseTimerRef.current) {
      window.clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = null;
    }
  }, []);

  const triggerWarmTone = useCallback((ctx, dest, freq, duration, peak) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(peak, now + duration * 0.24);
    g.gain.exponentialRampToValueAtTime(peak * 0.48, now + duration * 0.58);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.15);
  }, []);

  const schedulePreviewTone = useCallback(() => {
    const ctx = ctxRef.current;
    const master = scoreMasterRef.current;
    if (!ctx || !master || !playingRef.current) return;
    if (cues?.[cueRef.current]?.src) return;

    const cfg = CUE_MODES[cueRef.current] || CUE_MODES.opening;
    const idx = Math.floor(Math.random() * cfg.notes.length);
    const freq = cfg.notes[idx];
    triggerWarmTone(ctx, master, freq, 6.2, 0.08 * cfg.level);

    if (Math.random() > 0.48) {
      const second = cfg.notes[(idx + 2) % cfg.notes.length];
      window.setTimeout(() => {
        if (!playingRef.current || !ctxRef.current || !scoreMasterRef.current) return;
        triggerWarmTone(ctxRef.current, scoreMasterRef.current, second, 5.4, 0.055 * cfg.level);
      }, 1150);
    }

    pulseTimerRef.current = window.setTimeout(
      schedulePreviewTone,
      cfg.interval + Math.random() * 1400
    );
  }, [cues, triggerWarmTone]);

  const startProceduralBeds = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;

    // Gentle filtered rain noise loop (when no external rainSrc file is provided)
    if (!rainSrc && !rainSourceRef.current && rainMasterRef.current) {
      const source = ctx.createBufferSource();
      source.buffer = createPinkNoiseBuffer(ctx, 5);
      source.loop = true;
      source.connect(rainMasterRef.current);
      source.start();
      rainSourceRef.current = source;
    }

    // Soft sustained fifth drone
    if (!droneOscsRef.current.length && scoreMasterRef.current) {
      const droneGain = ctx.createGain();
      droneGain.gain.value = 0.024;
      droneGain.connect(scoreMasterRef.current);

      const freqs = [146.83, 220.0];
      droneOscsRef.current = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;
        osc.detune.value = i === 0 ? -3 : 3;
        osc.connect(droneGain);
        osc.start();
        return osc;
      });
    }

    const now = ctx.currentTime;
    if (scoreMasterRef.current) {
      const modeLevel = (CUE_MODES[cueRef.current] || CUE_MODES.opening).level;
      const target = Math.max(0.0001, scoreVolRef.current * modeLevel * 0.9);
      scoreMasterRef.current.gain.cancelScheduledValues(now);
      scoreMasterRef.current.gain.setValueAtTime(
        Math.max(0.0001, scoreMasterRef.current.gain.value),
        now
      );
      scoreMasterRef.current.gain.exponentialRampToValueAtTime(target, now + 2.2);
    }

    if (rainMasterRef.current) {
      const targetRain = Math.max(
        0.0001,
        rainVolRef.current * rainIntensityRef.current * 0.72
      );
      rainMasterRef.current.gain.cancelScheduledValues(now);
      rainMasterRef.current.gain.setValueAtTime(
        Math.max(0.0001, rainMasterRef.current.gain.value),
        now
      );
      rainMasterRef.current.gain.exponentialRampToValueAtTime(targetRain, now + 1.8);
    }

    stopPreviewNotes();
    schedulePreviewTone();
  }, [ensureContext, rainSrc, schedulePreviewTone, stopPreviewNotes]);

  const fadeHtmlAudio = useCallback((key, el, target, ms = 1800, pauseAtZero = true) => {
    if (fadeTimersRef.current[key]) cancelAnimationFrame(fadeTimersRef.current[key]);
    const start = el.volume;
    const t0 = performance.now();

    const step = (now) => {
      const p = Math.min((now - t0) / ms, 1);
      // Smooth equal-power-feel ease
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * p);
      el.volume = Math.max(0, Math.min(1, start + (target - start) * eased));
      if (p < 1) {
        fadeTimersRef.current[key] = requestAnimationFrame(step);
      } else if (target <= 0.001 && pauseAtZero) {
        el.pause();
      }
    };
    fadeTimersRef.current[key] = requestAnimationFrame(step);
  }, []);

  // Optional external rain audio file
  useEffect(() => {
    if (!rainSrc) {
      if (rainElRef.current) {
        rainElRef.current.pause();
        rainElRef.current = null;
      }
      return undefined;
    }
    const el = new Audio(rainSrc);
    el.loop = true;
    el.volume = 0;
    rainElRef.current = el;
    return () => {
      el.pause();
      rainElRef.current = null;
    };
  }, [rainSrc]);

  // Smoothly crossfade score & duck/restore rain when activeCue / rainIntensity / volumes change
  useEffect(() => {
    if (!playingRef.current) return;

    const ctx = ctxRef.current;
    const now = ctx ? ctx.currentTime : 0;
    const cfg = CUE_MODES[activeCue] || CUE_MODES.opening;

    // 1. Real HTML5 file crossfade if cue provides `src`
    const cueSrc = cues?.[activeCue]?.src;
    if (cueSrc) {
      const prevKey = activeFileKeyRef.current;
      if (prevKey && prevKey !== activeCue && fileTracksRef.current[prevKey]) {
        fadeHtmlAudio(prevKey, fileTracksRef.current[prevKey], 0, 2200, true);
      }
      if (!fileTracksRef.current[activeCue]) {
        const el = new Audio(cueSrc);
        el.loop = true;
        el.volume = 0;
        fileTracksRef.current[activeCue] = el;
      }
      const nextEl = fileTracksRef.current[activeCue];
      nextEl.play().catch(() => {});
      fadeHtmlAudio(activeCue, nextEl, scoreVolume, 2200, false);
      activeFileKeyRef.current = activeCue;
      // Mute procedural drone when real stem plays
      if (scoreMasterRef.current && ctx) {
        scoreMasterRef.current.gain.setTargetAtTime(0.0001, now, 0.5);
      }
    } else if (scoreMasterRef.current && ctx) {
      // Fade out any previously active file stem
      const prevKey = activeFileKeyRef.current;
      if (prevKey && fileTracksRef.current[prevKey]) {
        fadeHtmlAudio(prevKey, fileTracksRef.current[prevKey], 0, 1800, true);
        activeFileKeyRef.current = null;
      }
      const target = Math.max(0.0001, scoreVolume * cfg.level * 0.9);
      scoreMasterRef.current.gain.setTargetAtTime(target, now, 0.65);
    }

    // 2. Rain layer smooth fade (drops to silence during Act V's Pause)
    if (rainElRef.current) {
      rainElRef.current.play().catch(() => {});
      fadeHtmlAudio('rain', rainElRef.current, rainVolume * rainIntensity, 1600, rainIntensity <= 0.01);
    } else if (rainMasterRef.current && ctx) {
      const targetRain = Math.max(0.0001, rainVolume * rainIntensity * 0.72);
      rainMasterRef.current.gain.setTargetAtTime(targetRain, now, rainIntensity <= 0.05 ? 0.9 : 0.65);
    }
  }, [activeCue, cues, fadeHtmlAudio, rainIntensity, rainVolume, scoreVolume]);

  const play = useCallback(() => {
    setHasUnlocked(true);
    playingRef.current = true;
    setIsPlaying(true);

    const cueSrc = cues?.[cueRef.current]?.src;
    if (cueSrc) {
      if (!fileTracksRef.current[cueRef.current]) {
        const el = new Audio(cueSrc);
        el.loop = true;
        el.volume = 0;
        fileTracksRef.current[cueRef.current] = el;
      }
      const el = fileTracksRef.current[cueRef.current];
      el.play()
        .then(() => fadeHtmlAudio(cueRef.current, el, scoreVolRef.current, 1800, false))
        .catch(() => startProceduralBeds());
      activeFileKeyRef.current = cueRef.current;
    } else {
      startProceduralBeds();
    }

    if (rainElRef.current) {
      rainElRef.current.play().catch(() => {});
      fadeHtmlAudio(
        'rain',
        rainElRef.current,
        rainVolRef.current * rainIntensityRef.current,
        1600,
        false
      );
    }
  }, [cues, fadeHtmlAudio, startProceduralBeds]);

  const pause = useCallback(() => {
    playingRef.current = false;
    setIsPlaying(false);
    stopPreviewNotes();

    Object.entries(fileTracksRef.current).forEach(([key, el]) => {
      fadeHtmlAudio(key, el, 0, 900, true);
    });
    if (rainElRef.current) {
      fadeHtmlAudio('rain', rainElRef.current, 0, 900, true);
    }

    const ctx = ctxRef.current;
    if (ctx && scoreMasterRef.current) {
      scoreMasterRef.current.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    }
    if (ctx && rainMasterRef.current) {
      rainMasterRef.current.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    }
  }, [fadeHtmlAudio, stopPreviewNotes]);

  const toggle = useCallback(() => {
    if (playingRef.current) pause();
    else play();
  }, [pause, play]);

  // Subtle single-note paper/chime accent only after interaction
  const playSubtleNote = useCallback(
    (kind = 'touch') => {
      if (!hasUnlocked && !ctxRef.current) return;
      const ctx = ensureContext();
      if (!ctx) return;

      const fx = ctx.createGain();
      fx.gain.value = 0.055 * Math.max(0.25, scoreVolRef.current);
      fx.connect(ctx.destination);

      if (kind === 'paper') {
        triggerWarmTone(ctx, fx, 440, 1.4, 0.28);
      } else if (kind === 'lantern') {
        triggerWarmTone(ctx, fx, 554.37, 2.2, 0.34);
      } else if (kind === 'yes') {
        [293.66, 369.99, 440.0, 587.33].forEach((f, idx) => {
          window.setTimeout(() => triggerWarmTone(ctx, fx, f, 4.4, 0.42), idx * 140);
        });
      }
    },
    [ensureContext, hasUnlocked, triggerWarmTone]
  );

  useEffect(() => {
    return () => {
      stopPreviewNotes();
      Object.values(fadeTimersRef.current).forEach((id) => cancelAnimationFrame(id));
      Object.values(fileTracksRef.current).forEach((el) => el.pause());
      if (rainElRef.current) rainElRef.current.pause();
      droneOscsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // ignore
        }
      });
      if (rainSourceRef.current) {
        try {
          rainSourceRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopPreviewNotes]);

  return {
    isPlaying,
    isPreviewMode,
    activeCueMeta,
    scoreVolume,
    rainVolume,
    setScoreVolume,
    setRainVolume,
    play,
    pause,
    toggle,
    playSubtleNote,
  };
}
