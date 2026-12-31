import { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  /** 'opening' launches subtle distant fireworks occasionally; 'book' keeps gentle golden dust; 'finale' boosts ambient warmth */
  mode: 'opening' | 'book' | 'finale';
  /** Incrementing this counter triggers a full interactive fireworks volley */
  celebrateBurstId: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
  isStar: boolean;
}

interface FireworkRocket {
  x: number;
  y: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  scale: number;
  exploded: boolean;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
  drag: number;
  twinkle: boolean;
  trail: Array<{ x: number; y: number }>;
}

interface SkyGlow {
  x: number;
  y: number;
  radius: number;
  color: string;
  alpha: number;
}

const CELEBRATION_PALETTES = [
  ['#F7E3AA', '#D9B879', '#FFF8E6'], // champagne & antique gold
  ['#F3C2BA', '#D9A6A0', '#FFEAE6'], // soft rose & blush
  ['#9FDAD2', '#64B5AC', '#E2F8F5'], // midnight teal & seafoam
  ['#FFF6DF', '#F1CF84', '#EAB9B1'], // warm white, gold & pink
];

const DISTANT_PALETTES = [
  ['#EAD196', '#D9B879', '#FFF4D8'],
  ['#E8B9B3', '#D9A6A0', '#FDE9E5'],
  ['#A7CEC9', '#DFC897', '#F6EFE0'],
];

export function AmbientCanvas({ mode, celebrateBurstId }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef(mode);
  const spawnBurstRef = useRef<((intensity: 'gentle' | 'grand') => void) | null>(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (celebrateBurstId > 0 && spawnBurstRef.current) {
      spawnBurstRef.current('grand');
    }
  }, [celebrateBurstId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = () => width < 768;

    const particles: DustParticle[] = [];
    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];
    const glows: SkyGlow[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const initParticles = () => {
      particles.length = 0;
      const area = width * height;
      const targetCount = isMobile()
        ? Math.min(56, Math.max(32, Math.floor(area / 12000)))
        : Math.min(115, Math.max(60, Math.floor(area / 13500)));

      const dustColors = ['#F4DFAB', '#D9B879', '#FFF7E4', '#E6C2BC', '#C9A86A'];

      for (let i = 0; i < targetCount; i++) {
        const isStar = i % 3 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isStar ? 0.08 : 0.24),
          vy: isStar ? (Math.random() - 0.5) * 0.06 : -(0.12 + Math.random() * 0.26),
          radius: isStar ? 0.9 + Math.random() * 1.4 : 0.8 + Math.random() * 2.1,
          baseAlpha: isStar ? 0.35 + Math.random() * 0.55 : 0.16 + Math.random() * 0.44,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.012 + Math.random() * 0.025,
          color: dustColors[Math.floor(Math.random() * dustColors.length)],
          isStar,
        });
      }
    };

    const launchRocket = (x: number, targetY: number, scale: number, palette: string[]) => {
      const distance = Math.max(120, height + 20 - targetY);
      const speed = Math.sqrt(distance * 0.145) + Math.random() * 1.2;
      rockets.push({
        x,
        y: height + 16,
        targetY,
        vx: (Math.random() - 0.5) * 1.15,
        vy: -speed,
        color: palette[Math.floor(Math.random() * palette.length)],
        trail: [],
        scale,
        exploded: false,
      });
    };

    const explodeRocket = (rocket: FireworkRocket) => {
      const isCelebration = rocket.scale >= 0.85;
      const paletteSet = isCelebration ? CELEBRATION_PALETTES : DISTANT_PALETTES;
      const palette = paletteSet[Math.floor(Math.random() * paletteSet.length)];
      const count = isMobile()
        ? Math.floor((isCelebration ? 52 : 28) * rocket.scale)
        : Math.floor((isCelebration ? 86 : 38) * rocket.scale);

      glows.push({
        x: rocket.x,
        y: rocket.y,
        radius: (isCelebration ? 220 : 120) * rocket.scale,
        color: palette[0],
        alpha: isCelebration ? 0.22 : 0.09,
      });

      const burstStyle = Math.random();

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const ringFactor = burstStyle > 0.65 && i % 2 === 0 ? 0.55 : 1;
        const speed = (1.6 + Math.random() * 3.8) * rocket.scale * ringFactor;

        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[i % palette.length],
          alpha: 1,
          decay: isCelebration ? 0.01 + Math.random() * 0.011 : 0.016 + Math.random() * 0.014,
          size: (isCelebration ? 1.5 : 1.1) + Math.random() * (isCelebration ? 2.1 : 1.1),
          gravity: isCelebration ? 0.042 : 0.028,
          drag: 0.975,
          twinkle: Math.random() > 0.35,
          trail: [{ x: rocket.x, y: rocket.y }],
        });
      }

      // Secondary inner champagne core ring for grand bursts
      if (isCelebration) {
        const innerCount = isMobile() ? 14 : 22;
        for (let i = 0; i < innerCount; i++) {
          const angle = (Math.PI * 2 * i) / innerCount;
          const speed = (0.7 + Math.random() * 1.1) * rocket.scale;
          sparks.push({
            x: rocket.x,
            y: rocket.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: '#FFF9E8',
            alpha: 0.95,
            decay: 0.015 + Math.random() * 0.012,
            size: 1.4 + Math.random() * 1.2,
            gravity: 0.02,
            drag: 0.96,
            twinkle: true,
            trail: [],
          });
        }
      }
    };

    const spawnTimers: number[] = [];

    spawnBurstRef.current = (intensity: 'gentle' | 'grand') => {
      if (prefersReduced) {
        // Gentle static glow bloom for reduced motion users
        glows.push({
          x: width * 0.5,
          y: height * 0.32,
          radius: Math.min(width, height) * 0.45,
          color: '#F4DCA0',
          alpha: 0.16,
        });
        return;
      }

      if (intensity === 'gentle') {
        const x = width * (0.12 + Math.random() * 0.76);
        const targetY = height * (0.12 + Math.random() * 0.28);
        launchRocket(
          x,
          targetY,
          isMobile() ? 0.5 : 0.62,
          DISTANT_PALETTES[Math.floor(Math.random() * DISTANT_PALETTES.length)]
        );
        return;
      }

      // Grand interactive multi-wave celebration volley
      const waves = isMobile()
        ? [
            { delay: 0, positions: [0.22, 0.78], scale: 0.92 },
            { delay: 320, positions: [0.5], scale: 1.08 },
            { delay: 680, positions: [0.16, 0.84], scale: 0.88 },
            { delay: 1120, positions: [0.36, 0.66], scale: 1.0 },
          ]
        : [
            { delay: 0, positions: [0.18, 0.5, 0.82], scale: 1.05 },
            { delay: 360, positions: [0.3, 0.7], scale: 1.15 },
            { delay: 780, positions: [0.14, 0.46, 0.86], scale: 1.0 },
            { delay: 1260, positions: [0.26, 0.6, 0.76], scale: 1.12 },
            { delay: 1750, positions: [0.42, 0.58], scale: 1.2 },
          ];

      waves.forEach((wave) => {
        const timer = window.setTimeout(() => {
          wave.positions.forEach((px, idx) => {
            const jitterX = width * px + (Math.random() - 0.5) * (width * 0.06);
            const targetY = height * (0.14 + Math.random() * 0.34);
            const palette = CELEBRATION_PALETTES[(idx + Math.floor(Math.random() * 4)) % CELEBRATION_PALETTES.length];
            launchRocket(jitterX, targetY, wave.scale, palette);
          });
        }, wave.delay);
        spawnTimers.push(timer);
      });
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let frameCount = 0;
    let nextAmbientFw = 140; // launch first distant firework gently on opening screen

    const render = () => {
      frameCount += 1;
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric sky glow blooms from fireworks
      for (let i = glows.length - 1; i >= 0; i--) {
        const g = glows[i];
        const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.radius);
        grad.addColorStop(0, `${g.color}${Math.round(g.alpha * 255).toString(16).padStart(2, '0')}`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.radius, 0, Math.PI * 2);
        ctx.fill();
        g.alpha *= 0.94;
        if (g.alpha < 0.006) {
          glows.splice(i, 1);
        }
      }

      // Continuous golden dust particles & twinkling stars
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.twinklePhase += p.twinkleSpeed;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          } else if (p.y > height + 12) {
            p.y = -12;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const twinkle = prefersReduced ? 0.85 : 0.55 + Math.sin(p.twinklePhase) * 0.45;
        const alpha = p.baseAlpha * twinkle;

        ctx.save();
        ctx.globalAlpha = alpha;

        if (p.isStar && p.radius > 1.35) {
          // Subtle 4-point gleam star
          ctx.fillStyle = p.color;
          ctx.beginPath();
          const r = p.radius * 2.2;
          ctx.moveTo(p.x, p.y - r);
          ctx.quadraticCurveTo(p.x, p.y, p.x + r, p.y);
          ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + r);
          ctx.quadraticCurveTo(p.x, p.y, p.x - r, p.y);
          ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - r);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.radius * 3.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Occasional distant fireworks on opening screen or finale
      if (!prefersReduced && (modeRef.current === 'opening' || modeRef.current === 'finale')) {
        if (frameCount >= nextAmbientFw) {
          spawnBurstRef.current?.('gentle');
          nextAmbientFw =
            frameCount +
            (modeRef.current === 'opening'
              ? isMobile()
                ? 240 + Math.floor(Math.random() * 140)
                : 170 + Math.floor(Math.random() * 120)
              : 260 + Math.floor(Math.random() * 180));
        }
      }

      // Update & draw firework rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.055; // gentle gravity slowing ascent

        // Glowing launch tail
        if (r.trail.length > 1) {
          ctx.save();
          ctx.lineCap = 'round';
          for (let j = 1; j < r.trail.length; j++) {
            const ratio = j / r.trail.length;
            ctx.strokeStyle = r.color;
            ctx.globalAlpha = ratio * (r.scale >= 0.85 ? 0.72 : 0.42);
            ctx.lineWidth = ratio * (r.scale >= 0.85 ? 2.8 : 1.7);
            ctx.beginPath();
            ctx.moveTo(r.trail[j - 1].x, r.trail[j - 1].y);
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Rocket tip spark
        ctx.save();
        ctx.fillStyle = '#FFF9E8';
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.scale >= 0.85 ? 2.4 : 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -0.6) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      // Update & draw expanding sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        if (s.trail.length > 0) {
          s.trail.push({ x: s.x, y: s.y });
          if (s.trail.length > 5) s.trail.shift();
        }

        s.vx *= s.drag;
        s.vy *= s.drag;
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle ? (Math.random() > 0.2 ? 1 : 0.4) : 1;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha * flicker);

        if (s.trail.length > 1) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size * 0.7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let j = 1; j < s.trail.length; j++) {
            ctx.lineTo(s.trail[j].x, s.trail[j].y);
          }
          ctx.stroke();
        }

        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = s.size * 3.8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.82, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
      spawnTimers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
