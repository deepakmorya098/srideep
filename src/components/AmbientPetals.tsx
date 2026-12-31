import { useEffect, useRef } from 'react';

export type BurstKind = 'hearts' | 'gold' | 'petals';

interface BurstDetail {
  x?: number;
  y?: number;
  kind?: BurstKind;
  count?: number;
}

export function triggerRomanticBurst(detail: BurstDetail = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<BurstDetail>('romantic-burst', { detail }));
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  alpha: number;
  life: number;
  maxLife: number;
  shape: 'petal' | 'heart' | 'spark';
  color: string;
  ambient: boolean;
}

const HEART_COLORS = ['#d94862', '#e86a82', '#f08a9e', '#d4af6a'];
const GOLD_COLORS = ['#f5e2ba', '#d4af6a', '#e6c98e', '#c99b49'];
const PETAL_COLORS = ['#8f1d36', '#b02a44', '#c93855', '#6e1629'];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const s = size * 0.55;
  ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(s, -s * 0.35, s * 1.15, -s * 1.1, 0, -s * 0.55);
  ctx.bezierCurveTo(-s * 1.15, -s * 1.1, -s, -s * 0.35, 0, s * 0.45);
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.6);
  ctx.bezierCurveTo(size * 0.55, -size * 0.35, size * 0.5, size * 0.45, 0, size * 0.65);
  ctx.bezierCurveTo(-size * 0.5, size * 0.45, -size * 0.55, -size * 0.35, 0, -size * 0.6);
  ctx.closePath();
  ctx.fill();
}

export function AmbientPetals() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = [];

    const ambientCount = Math.min(24, Math.max(14, Math.floor(width / 65)));
    for (let i = 0; i < ambientCount; i++) {
      const isGold = i % 3 !== 0;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: isGold ? -0.18 - Math.random() * 0.22 : 0.28 + Math.random() * 0.34,
        size: isGold ? 1.8 + Math.random() * 2.2 : 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        alpha: isGold ? 0.25 + Math.random() * 0.4 : 0.22 + Math.random() * 0.28,
        life: 0,
        maxLife: Infinity,
        shape: isGold ? 'spark' : 'petal',
        color: isGold
          ? GOLD_COLORS[i % GOLD_COLORS.length]
          : PETAL_COLORS[i % PETAL_COLORS.length],
        ambient: true,
      });
    }

    const onBurst = (evt: Event) => {
      const detail = (evt as CustomEvent<BurstDetail>).detail || {};
      const originX = detail.x ?? width * 0.5;
      const originY = detail.y ?? height * 0.45;
      const kind = detail.kind ?? 'hearts';
      const count = detail.count ?? 24;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 1.6 + Math.random() * 4.4;
        const shape: Particle['shape'] =
          kind === 'gold'
            ? i % 3 === 0
              ? 'petal'
              : 'spark'
            : kind === 'petals'
              ? i % 4 === 0
                ? 'heart'
                : 'petal'
              : i % 3 === 0
                ? 'spark'
                : 'heart';
        const palette =
          shape === 'heart'
            ? HEART_COLORS
            : shape === 'spark'
              ? GOLD_COLORS
              : PETAL_COLORS;

        particles.push({
          x: originX + (Math.random() - 0.5) * 28,
          y: originY + (Math.random() - 0.5) * 18,
          vx: Math.cos(angle) * speed * (0.7 + Math.random() * 0.6),
          vy: Math.sin(angle) * speed - 2.1 - Math.random() * 1.4,
          size: shape === 'spark' ? 2.5 + Math.random() * 3.2 : 10 + Math.random() * 9,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          alpha: 0.95,
          life: 0,
          maxLife: 75 + Math.random() * 55,
          shape,
          color: palette[Math.floor(Math.random() * palette.length)],
          ambient: false,
        });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('romantic-burst', onBurst);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.ambient) {
          if (p.shape === 'spark') {
            p.x += Math.sin(p.rotation * 1.2) * 0.14;
            if (p.y < -12) {
              p.y = height + 12;
              p.x = Math.random() * width;
            }
          } else {
            p.x += Math.sin(p.y * 0.012 + p.rotation) * 0.25;
            if (p.y > height + 16) {
              p.y = -16;
              p.x = Math.random() * width;
            }
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          if (p.shape === 'spark') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            drawPetal(ctx, p.size);
          }
          ctx.restore();
        } else {
          p.life += 1;
          p.vy += 0.075;
          p.vx *= 0.99;
          const progress = p.life / p.maxLife;
          const fade = Math.max(0, 1 - progress * progress);

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha * fade;
          ctx.fillStyle = p.color;
          if (p.shape === 'heart') {
            drawHeart(ctx, p.size);
          } else if (p.shape === 'petal') {
            drawPetal(ctx, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('romantic-burst', onBurst);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
