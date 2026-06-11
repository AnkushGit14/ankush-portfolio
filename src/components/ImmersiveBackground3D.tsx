import { useEffect, useRef } from 'react';

interface Props {
  mode?: 'orbs' | 'stars' | 'hud';
}

export default function ImmersiveBackground3D({ mode = 'orbs' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    interface Orb {
      x: number;
      y: number;
      z: number; // depth 0–1
      r: number;
      vx: number;
      vy: number;
      vz: number;
      hue: number;
      alpha: number;
    }

    const orbs: Orb[] = [];
    const ORB_COUNT = mode === 'hud' ? 40 : 60;

    const getAccentColors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        cyan: styles.getPropertyValue('--accent-cyan').trim() || '#36F1FF',
        magenta: styles.getPropertyValue('--accent-magenta').trim() || '#F04DFF',
        purple: styles.getPropertyValue('--accent-purple').trim() || '#7621B0',
        violet: styles.getPropertyValue('--accent-violet').trim() || '#8B3DFF',
      };
    };

    const hexToRgb = (hex: string) => {
      const h = hex.replace('#', '');
      const full = h.length === 3
        ? h.split('').map(c => c + c).join('')
        : h;
      const num = parseInt(full, 16);
      return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    };

    const parseToRgba = (colorStr: string, alpha: number) => {
      const trimmed = colorStr.trim();
      if (trimmed.startsWith('#')) {
        const { r, g, b } = hexToRgb(trimmed);
        return `rgba(${r},${g},${b},${alpha})`;
      }
      const m = trimmed.match(/\d+/g);
      if (m && m.length >= 3) return `rgba(${m[0]},${m[1]},${m[2]},${alpha})`;
      return trimmed;
    };

    const colorPalette = ['cyan', 'magenta', 'purple', 'violet'] as const;

    const initOrbs = () => {
      orbs.length = 0;
      for (let i = 0; i < ORB_COUNT; i++) {
        orbs.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: Math.random(),
          r: 2 + Math.random() * 5,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          vz: (Math.random() - 0.5) * 0.003,
          hue: Math.floor(Math.random() * 4),
          alpha: 0.15 + Math.random() * 0.4,
        });
      }
    };

    initOrbs();

    let time = 0;

    const animate = () => {
      time += 0.008;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      const colors = getAccentColors();
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      orbs.forEach((orb, i) => {
        // Z oscillation creates pulsing depth
        orb.z += orb.vz;
        if (orb.z < 0) orb.vz = Math.abs(orb.vz);
        if (orb.z > 1) orb.vz = -Math.abs(orb.vz);

        // Mouse gravity for nearby orbs
        if (mx > -500) {
          const dx = mx - orb.x;
          const dy = my - orb.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            const force = (200 - dist) / 200 * 0.003;
            orb.vx += dx * force;
            orb.vy += dy * force;
          }
        }

        // Gentle drift
        orb.vx += Math.sin(time * 0.5 + i * 0.3) * 0.01;
        orb.vy += Math.cos(time * 0.4 + i * 0.2) * 0.01;

        // Dampen
        orb.vx *= 0.98;
        orb.vy *= 0.98;

        orb.x += orb.vx;
        orb.y += orb.vy;

        // Wrap edges
        if (orb.x < -10) orb.x = width + 10;
        if (orb.x > width + 10) orb.x = -10;
        if (orb.y < -10) orb.y = height + 10;
        if (orb.y > height + 10) orb.y = -10;

        // Perspective scale based on z
        const perspScale = 0.4 + orb.z * 0.8;
        const drawR = orb.r * perspScale;
        const colorKey = colorPalette[orb.hue];
        const col = colors[colorKey];
        const alpha = orb.alpha * perspScale * 0.7;

        // Draw glow orb
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, drawR * 3);
        gradient.addColorStop(0, parseToRgba(col, alpha * 1.5));
        gradient.addColorStop(0.4, parseToRgba(col, alpha * 0.5));
        gradient.addColorStop(1, parseToRgba(col, 0));

        ctx.beginPath();
        ctx.arc(orb.x, orb.y, drawR * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Bright center dot
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, drawR * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = parseToRgba(col, alpha * 2);
        ctx.fill();
      });

      // Draw connecting lines between close orbs (depth-aware)
      if (mode === 'hud') {
        ctx.lineWidth = 0.5;
        for (let i = 0; i < orbs.length; i++) {
          for (let j = i + 1; j < orbs.length; j++) {
            const dx = orbs[i].x - orbs[j].x;
            const dy = orbs[i].y - orbs[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 120) {
              const alpha = (1 - d / 120) * 0.06;
              const col = colors[colorPalette[orbs[i].hue]];
              ctx.strokeStyle = parseToRgba(col, alpha);
              ctx.beginPath();
              ctx.moveTo(orbs[i].x, orbs[i].y);
              ctx.lineTo(orbs[j].x, orbs[j].y);
              ctx.stroke();
            }
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const handleLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouse, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('resize', handleResize);

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouse);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
