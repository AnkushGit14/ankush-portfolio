import { useEffect, useRef } from 'react';

interface ParticleConfig {
  count?: number;
  repelRadius?: number;
  repelStrength?: number;
  returnSpeed?: number;
  damping?: number;
  particleSize?: number;
  color?: string;
  opacity?: number;
}

interface Particle {
  // origin (home) position
  ox: number;
  oy: number;
  // current position
  x: number;
  y: number;
  // velocity
  vx: number;
  vy: number;
  // individual size
  size: number;
  // individual opacity multiplier
  alpha: number;
}

export default function AntigravityParticles({
  count = 120,
  repelRadius = 110,
  repelStrength = 6,
  returnSpeed = 0.08,
  damping = 0.82,
  particleSize = 2.5,
  color,
  opacity = 0.55,
}: ParticleConfig) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const colorRef = useRef<string>(color || '#39FF14');

  // Update colorRef when color prop changes
  useEffect(() => {
    colorRef.current = color || '#39FF14';
  }, [color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // ── Resize & seed particles ──────────────────────────────────────────────
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      seedParticles();
    };

    const seedParticles = () => {
      const cols = Math.floor(canvas.width / 40);
      const rows = Math.floor(canvas.height / 40);
      const total = Math.min(count, cols * rows);
      const particles: Particle[] = [];

      // Place on a jittered grid so distribution looks natural
      const cellW = canvas.width / cols;
      const cellH = canvas.height / rows;

      for (let i = 0; i < total; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const ox = cellW * col + cellW * 0.2 + Math.random() * cellW * 0.6;
        const oy = cellH * row + cellH * 0.2 + Math.random() * cellH * 0.6;
        particles.push({
          ox,
          oy,
          x: ox,
          y: oy,
          vx: 0,
          vy: 0,
          size: particleSize * (0.5 + Math.random() * 0.8),
          alpha: 0.3 + Math.random() * 0.7,
        });
      }
      particlesRef.current = particles;
    };

    resize();
    // Use window resize event since canvas is fixed full-viewport
    window.addEventListener('resize', resize, { passive: true });

    // ── Mouse tracking (window-level so pointer-events:none doesn't block) ──
    const onMouseMove = (e: MouseEvent) => {
      // Canvas is fixed full-viewport: clientX/Y map directly to canvas coords
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    // Reset when mouse leaves the entire page
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    // ── Animation loop ───────────────────────────────────────────────────────
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const r2 = repelRadius * repelRadius;

      const particles = particlesRef.current;
      const col = colorRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // ── Repulsion from cursor ──────────────────────────────────────────
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist2 = dx * dx + dy * dy;

        if (dist2 < r2 && dist2 > 0) {
          const dist = Math.sqrt(dist2);
          const force = (1 - dist / repelRadius) * repelStrength;
          const nx = dx / dist;
          const ny = dy / dist;
          p.vx += nx * force;
          p.vy += ny * force;
        }

        // ── Spring back to origin ──────────────────────────────────────────
        p.vx += (p.ox - p.x) * returnSpeed;
        p.vy += (p.oy - p.y) * returnSpeed;

        // ── Damping ────────────────────────────────────────────────────────
        p.vx *= damping;
        p.vy *= damping;

        // ── Integrate position ─────────────────────────────────────────────
        p.x += p.vx;
        p.y += p.vy;

        // ── Draw ───────────────────────────────────────────────────────────
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = opacity * p.alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [count, repelRadius, repelStrength, returnSpeed, damping, particleSize, opacity]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ display: 'block' }}
    />
  );
}
