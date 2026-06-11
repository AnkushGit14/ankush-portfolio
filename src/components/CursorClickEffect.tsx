import { useEffect, useRef } from 'react';

export default function CursorClickEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
      decay: number;
      gravity: number;
    }

    interface Ripple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      color: string;
      alpha: number;
      speed: number;
    }

    let particles: Particle[] = [];
    let ripples: Ripple[] = [];
    let isLoopRunning = false;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const getThemeColors = () => {
      const rootStyles = getComputedStyle(document.documentElement);
      // Grab the current theme accent colors dynamically from CSS variables
      const cyan = rootStyles.getPropertyValue('--accent-cyan').trim() || '#38BDF8';
      const magenta = rootStyles.getPropertyValue('--accent-magenta').trim() || '#CBD5E1';
      const purple = rootStyles.getPropertyValue('--accent-purple').trim() || '#334155';
      const violet = rootStyles.getPropertyValue('--accent-violet').trim() || '#F1F5F9';
      return [cyan, magenta, purple, violet];
    };

    const handleClick = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const themeColors = getThemeColors();

      // 1. Spawn Ripple
      ripples.push({
        x,
        y,
        radius: 2,
        maxRadius: 45,
        color: themeColors[0], // primary accent color
        alpha: 0.8,
        speed: 2.2
      });

      // 2. Spawn 12–15 explosive particles
      const count = 12 + Math.floor(Math.random() * 5);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.8 + Math.random() * 4;
        const color = themeColors[i % themeColors.length];
        
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5, // slightly offset upwards
          radius: 1.5 + Math.random() * 2,
          color,
          alpha: 1.0,
          decay: 0.02 + Math.random() * 0.02,
          gravity: 0.08
        });
      }

      // Start the animation loop if it's not already running
      if (!isLoopRunning) {
        isLoopRunning = true;
        animate();
      }
    };

    window.addEventListener('click', handleClick, { passive: true });

    // Render loop
    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // If nothing left to animate, halt loop to save CPU
      if (particles.length === 0 && ripples.length === 0) {
        isLoopRunning = false;
        return;
      }

      // 1. Render Ripples
      ripples.forEach((r, idx) => {
        r.radius += r.speed;
        r.alpha -= 0.025;

        if (r.alpha <= 0 || r.radius >= r.maxRadius) {
          ripples.splice(idx, 1);
          return;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = r.alpha;
        ctx.stroke();
      });

      // 2. Render Sparks
      particles.forEach((p, idx) => {
        p.vy += p.gravity;
        p.vx *= 0.95; // air drag friction
        p.vy *= 0.95;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(idx, 1);
          return;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.alpha, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      // Reset global alpha back to normal
      ctx.globalAlpha = 1.0;

      animationId = requestAnimationFrame(animate);
    };

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[99999] block" />;
}
