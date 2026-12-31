/**
 * Lightweight Web Audio synthesizer for optional, subtle sound effects:
 * - soft paper rustle on page turn
 * - warm muffled firework launch & sparkle pop on celebration
 * Never auto-plays; strictly gated by user sound toggle.
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function playPageTurnSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 0.24;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const t = i / bufferSize;
    const env = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.7);
    data[i] = (Math.random() * 2 - 1) * env * 0.25;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1400, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + duration);
  filter.Q.value = 1.4;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

export function playFireworkSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Soft launch chime
  const osc = ctx.createOscillator();
  const chimeGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(780, now + 0.22);
  chimeGain.gain.setValueAtTime(0.001, now);
  chimeGain.gain.linearRampToValueAtTime(0.045, now + 0.04);
  chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  osc.connect(chimeGain);
  chimeGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.36);

  // Warm burst crackle + shimmer
  const popTimes = [0.18, 0.42, 0.68];
  popTimes.forEach((offset, idx) => {
    const start = now + offset;
    const len = 0.28;
    const bufSize = Math.floor(ctx.sampleRate * len);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const out = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const env = Math.exp(-i / (bufSize * 0.22));
      out[i] = (Math.random() * 2 - 1) * env;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1600 - idx * 200, start);
    lp.frequency.exponentialRampToValueAtTime(220, start + len);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.09, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + len);

    src.connect(lp);
    lp.connect(g);
    g.connect(ctx.destination);
    src.start(start);

    // Subtle harmonic sparkle ping
    const ping = ctx.createOscillator();
    const pg = ctx.createGain();
    const notes = [587.33, 739.99, 880.0];
    ping.type = 'triangle';
    ping.frequency.setValueAtTime(notes[idx % notes.length], start + 0.04);
    pg.gain.setValueAtTime(0.001, start + 0.04);
    pg.gain.linearRampToValueAtTime(0.028, start + 0.07);
    pg.gain.exponentialRampToValueAtTime(0.001, start + 0.48);
    ping.connect(pg);
    pg.connect(ctx.destination);
    ping.start(start + 0.04);
    ping.stop(start + 0.5);
  });
}
