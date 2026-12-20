/**
 * =========================================================================
 *  AMBIENT AUDIO ENGINE (js/audio.js)
 * =========================================================================
 *  An original, 100% royalty-free Japanese-inspired ambient instrumental
 *  synthesized live using the Web Audio API.
 *
 *  Instruments generated gently in real time:
 *   1. Warm valley breeze / low drone pad (soft filtered triangle/sine harmony)
 *   2. Plucked koto-style pentatonic arpeggios (Yo / Hirajoshi inspired scale)
 *   3. Soft shakuhachi-inspired airy flute melody phrases
 *   4. Occasional distant wind-chime shimmer
 *
 *  Guarantees:
 *   - ZERO copyrighted anime tracks or external audio URLs
 *   - Never forces autoplay; starts strictly on user interaction
 *   - Smooth fade-in and fade-out
 *   - Persists seamlessly across all 8 scenes without restarting
 *   - Remembers music & volume preference in sessionStorage
 * =========================================================================
 */

(function createAmbientAudio() {
  const STORAGE_KEY_VOLUME = "ad-music-volume";
  const STORAGE_KEY_MUTED = "ad-music-muted";
  const STORAGE_KEY_WANTED = "ad-music-wanted";

  let audioCtx = null;
  let masterGain = null;
  let droneGain = null;
  let noiseSource = null;
  let loopTimers = [];

  let isPlaying = false;
  let isMuted = sessionStorage.getItem(STORAGE_KEY_MUTED) === "true";
  let volume = parseFloat(sessionStorage.getItem(STORAGE_KEY_VOLUME));
  if (Number.isNaN(volume) || volume < 0 || volume > 1) volume = 0.42;

  // Original peaceful Japanese-inspired pentatonic frequencies (D minor / Yo-In blend)
  // Notes: D3, E3, G3, A3, B3, D4, E4, G4, A4, B4, D5, E5, G5
  const KOTO_SCALE = [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99];
  const FLUTE_PHRASES = [
    [
      { f: 440.0, d: 2.2 },
      { f: 392.0, d: 1.6 },
      { f: 329.63, d: 2.8 },
    ],
    [
      { f: 587.33, d: 2.0 },
      { f: 493.88, d: 1.4 },
      { f: 440.0, d: 3.1 },
    ],
    [
      { f: 329.63, d: 1.8 },
      { f: 392.0, d: 1.6 },
      { f: 440.0, d: 1.8 },
      { f: 293.66, d: 3.4 },
    ],
    [
      { f: 493.88, d: 2.2 },
      { f: 587.33, d: 2.6 },
      { f: 440.0, d: 3.0 },
    ],
  ];
  let phraseIdx = 0;

  function ensureContext() {
    if (audioCtx) return true;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;

    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
    return true;
  }

  function createWarmReverb(duration = 2.6, decay = 2.4) {
    const rate = audioCtx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = audioCtx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    const convolver = audioCtx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  let reverbNode = null;

  function startBeds() {
    if (!audioCtx || droneGain) return;

    reverbNode = createWarmReverb(3.0, 2.6);
    const reverbGain = audioCtx.createGain();
    reverbGain.gain.setValueAtTime(0.32, audioCtx.currentTime);
    reverbNode.connect(reverbGain);
    reverbGain.connect(masterGain);

    // Warm D2 + A2 harmonic drone pad
    droneGain = audioCtx.createGain();
    droneGain.gain.setValueAtTime(0.11, audioCtx.currentTime);

    const droneFilter = audioCtx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.setValueAtTime(420, audioCtx.currentTime);

    [146.83, 220.0].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      const subGain = audioCtx.createGain();
      subGain.gain.setValueAtTime(i === 0 ? 0.65 : 0.24, audioCtx.currentTime);
      osc.connect(subGain);
      subGain.connect(droneFilter);
      osc.start();
    });

    droneFilter.connect(droneGain);
    droneGain.connect(masterGain);
    droneGain.connect(reverbNode);

    // Soft distant wind breeze (low-passed pink-like noise)
    const bufferSize = audioCtx.sampleRate * 3;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 1.8;
    }
    noiseSource = audioCtx.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    const breezeFilter = audioCtx.createBiquadFilter();
    breezeFilter.type = "bandpass";
    breezeFilter.frequency.setValueAtTime(340, audioCtx.currentTime);
    breezeFilter.Q.setValueAtTime(0.8, audioCtx.currentTime);

    const breezeGain = audioCtx.createGain();
    breezeGain.gain.setValueAtTime(0.032, audioCtx.currentTime);

    noiseSource.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(masterGain);
    noiseSource.start();
  }

  function playKotoPluck(freq, startDelay = 0, level = 0.14) {
    if (!audioCtx || !masterGain || !isPlaying) return;
    const now = audioCtx.currentTime + startDelay;

    const osc = audioCtx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    const overtone = audioCtx.createOscillator();
    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 4.5, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.15, now + 2.1);

    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(level, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    const overGain = audioCtx.createGain();
    overGain.gain.setValueAtTime(0.28, now);

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(env);
    env.connect(masterGain);
    if (reverbNode) env.connect(reverbNode);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.9);
    overtone.stop(now + 2.9);
  }

  function playFluteNote(freq, duration, startDelay = 0) {
    if (!audioCtx || !masterGain || !isPlaying) return;
    const now = audioCtx.currentTime + startDelay;

    const osc = audioCtx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * 0.992, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.18);

    // Subtle expressive vibrato
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.frequency.setValueAtTime(4.6, now);
    lfoGain.gain.setValueAtTime(2.6, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1150, now);

    const env = audioCtx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.075, now + 0.55);
    env.gain.setValueAtTime(0.068, now + Math.max(0.6, duration - 0.8));
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.6);

    osc.connect(filter);
    filter.connect(env);
    env.connect(masterGain);
    if (reverbNode) env.connect(reverbNode);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + duration + 0.7);
    lfo.stop(now + duration + 0.7);
  }

  function scheduleArpeggio() {
    if (!isPlaying) return;
    const noteCount = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < noteCount; i += 1) {
      const freq = KOTO_SCALE[Math.floor(Math.random() * KOTO_SCALE.length)];
      playKotoPluck(freq, i * (0.55 + Math.random() * 0.55), 0.085 + Math.random() * 0.045);
    }
    const nextMs = 3400 + Math.random() * 2400;
    loopTimers.push(window.setTimeout(scheduleArpeggio, nextMs));
  }

  function scheduleFlute() {
    if (!isPlaying) return;
    const phrase = FLUTE_PHRASES[phraseIdx % FLUTE_PHRASES.length];
    phraseIdx += 1;
    let offset = 0;
    phrase.forEach((n) => {
      playFluteNote(n.f, n.d, offset);
      offset += n.d + 0.15;
    });
    loopTimers.push(window.setTimeout(scheduleFlute, (offset + 3.2 + Math.random() * 2.5) * 1000));
  }

  function clearLoops() {
    loopTimers.forEach((t) => window.clearTimeout(t));
    loopTimers = [];
  }

  function targetGain() {
    return isMuted ? 0.0001 : Math.max(0.0001, volume * 0.85);
  }

  function fadeGainTo(value, seconds = 1.2) {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, value), now + seconds);
  }

  function start() {
    if (!ensureContext()) return false;
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    startBeds();
    if (!isPlaying) {
      isPlaying = true;
      sessionStorage.setItem(STORAGE_KEY_WANTED, "true");
      clearLoops();
      // Immediate gentle opening pluck + delayed flute entry
      playKotoPluck(293.66, 0.05, 0.11);
      playKotoPluck(440.0, 0.72, 0.09);
      loopTimers.push(window.setTimeout(scheduleArpeggio, 2600));
      loopTimers.push(window.setTimeout(scheduleFlute, 2200));
    }
    fadeGainTo(targetGain(), 1.35);
    notifyUI();
    return true;
  }

  function stop() {
    if (!audioCtx || !masterGain) {
      isPlaying = false;
      notifyUI();
      return;
    }
    isPlaying = false;
    sessionStorage.setItem(STORAGE_KEY_WANTED, "false");
    clearLoops();
    fadeGainTo(0.0001, 0.9);
    notifyUI();
  }

  function toggle() {
    if (isPlaying) {
      stop();
    } else {
      if (isMuted) {
        isMuted = false;
        sessionStorage.setItem(STORAGE_KEY_MUTED, "false");
      }
      start();
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    sessionStorage.setItem(STORAGE_KEY_MUTED, String(isMuted));
    if (audioCtx && masterGain && isPlaying) {
      fadeGainTo(targetGain(), 0.35);
    }
    notifyUI();
  }

  function setVolume(nextVol) {
    volume = Math.min(1, Math.max(0, Number(nextVol)));
    sessionStorage.setItem(STORAGE_KEY_VOLUME, String(volume));
    if (volume > 0 && isMuted) {
      isMuted = false;
      sessionStorage.setItem(STORAGE_KEY_MUTED, "false");
    }
    if (audioCtx && masterGain && isPlaying) {
      fadeGainTo(targetGain(), 0.18);
    }
    notifyUI();
  }

  function notifyUI() {
    window.dispatchEvent(
      new CustomEvent("ambient-audio-change", {
        detail: { isPlaying, isMuted, volume, supported: Boolean(window.AudioContext || window.webkitAudioContext) },
      })
    );
  }

  // Softly fade down when tab loses visibility
  document.addEventListener("visibilitychange", () => {
    if (!audioCtx || !masterGain || !isPlaying) return;
    fadeGainTo(document.hidden ? 0.0001 : targetGain(), 0.6);
  });

  // Expose clean controller globally for UI & Command Palette
  window.AmbientAudio = {
    start,
    stop,
    toggle,
    toggleMute,
    setVolume,
    getState: () => ({
      isPlaying,
      isMuted,
      volume,
      wantedThisSession: sessionStorage.getItem(STORAGE_KEY_WANTED) === "true",
    }),
  };
})();
