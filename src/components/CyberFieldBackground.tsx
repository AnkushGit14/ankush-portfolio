import { useEffect, useRef } from 'react';

export default function CyberFieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, tx: -1000, ty: -1000 });
  const scrollRef = useRef({ current: 0, target: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle setup
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      angle: number;
      speed: number;
      radius: number;
      baseRadius: number;
      size: number;
      alpha: number;
      colorType: 'cyan' | 'magenta' | 'purple' | 'text' | 'muted';
      orbitShiftX: number;
      orbitShiftY: number;
    }

    let particles: Particle[] = [];

    const initParticles = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = [];

      const isMobileNow = window.innerWidth < 768;
      const currentParticleCount = isMobileNow ? 120 : 280;

      for (let i = 0; i < currentParticleCount; i++) {
        // Create concentric rings for a layered orbital galaxy look
        const layer = i % 3;
        let baseRadius = 0;
        if (layer === 0) {
          // Inner dense core ring
          baseRadius = 90 + Math.random() * 100;
        } else if (layer === 1) {
          // Mid ring
          baseRadius = 190 + Math.random() * 150;
        } else {
          // Outer sparse halo
          baseRadius = 340 + Math.random() * 250;
        }

        const angle = Math.random() * Math.PI * 2;
        const colorTypes: ('cyan' | 'magenta' | 'purple' | 'text' | 'muted')[] = [
          'cyan',
          'magenta',
          'purple',
          'text',
          'muted',
        ];
        
        particles.push({
          x: width / 2 + Math.cos(angle) * baseRadius,
          y: height / 2 + Math.sin(angle) * baseRadius,
          vx: 0,
          vy: 0,
          angle,
          // Randomize rotation speed and direction slightly
          speed: (0.002 + Math.random() * 0.006) * (Math.random() > 0.55 ? 1 : -1),
          radius: baseRadius,
          baseRadius,
          size: Math.random() * 1.5 + 0.8, // 0.8px to 2.3px
          alpha: 0.15 + Math.random() * 0.5,
          colorType: colorTypes[i % colorTypes.length],
          orbitShiftX: (Math.random() - 0.5) * 40,
          orbitShiftY: (Math.random() - 0.5) * 40,
        });
      }
    };

    initParticles();

    const handleResize = () => {
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.tx = e.clientX;
      mouseRef.current.ty = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.tx = -1000;
      mouseRef.current.ty = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.tx = e.touches[0].clientX;
        mouseRef.current.ty = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.tx = -1000;
      mouseRef.current.ty = -1000;
    };

    const handleScroll = () => {
      scrollRef.current.target = window.scrollY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Caching colors to avoid running getComputedStyle 60 times a second
    let themePrimary = '#0A0A0C';
    let themePurple = '#334155';
    let themeMagenta = '#CBD5E1';
    let themeCyan = '#38BDF8';
    let themeOrange = '#6366F1';
    let themeText = '#F8FAFC';
    let themeMuted = '#94A3B8';

    const updateColors = () => {
      const rootStyles = getComputedStyle(document.documentElement);
      themePrimary = rootStyles.getPropertyValue('--bg-primary').trim() || '#0A0A0C';
      themePurple = rootStyles.getPropertyValue('--accent-purple').trim() || '#334155';
      themeMagenta = rootStyles.getPropertyValue('--accent-magenta').trim() || '#CBD5E1';
      themeCyan = rootStyles.getPropertyValue('--accent-cyan').trim() || '#38BDF8';
      themeOrange = rootStyles.getPropertyValue('--accent-orange').trim() || '#6366F1';
      themeText = rootStyles.getPropertyValue('--text-primary').trim() || '#F8FAFC';
      themeMuted = rootStyles.getPropertyValue('--text-muted').trim() || '#94A3B8';
    };

    // Initial color load
    updateColors();

    // Listen for theme attribute changes on <html> to update cached colors
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme' || mutation.attributeName === 'data-layout') {
          updateColors();
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });

    // Robust color parser to convert hex/rgb to rgba dynamically
    const parseColor = (colorStr: string, alpha: number) => {
      const trimmed = colorStr.trim();
      if (trimmed.startsWith('#')) {
        let c = trimmed.substring(1);
        if (c.length === 3) {
          c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
        }
        const num = parseInt(c, 16);
        const r = (num >> 16) & 255;
        const g = (num >> 8) & 255;
        const b = num & 255;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
      if (trimmed.startsWith('rgb')) {
        const matches = trimmed.match(/\d+/g);
        if (matches && matches.length >= 3) {
          return `rgba(${matches[0]}, ${matches[1]}, ${matches[2]}, ${alpha})`;
        }
      }
      return trimmed;
    };

    let time = 0;
    let cx = width / 2;
    let cy = height / 2;

    const animate = () => {
      time += 0.01;

      // Smooth mouse tracking
      const mouse = mouseRef.current;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;

      // Smooth scroll tracking
      const scroll = scrollRef.current;
      scroll.current += (scroll.target - scroll.current) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Fill background
      ctx.fillStyle = themePrimary;
      ctx.fillRect(0, 0, width, height);

      // Antigravity galaxy center points towards a weighted screen center + mouse position
      let targetCx = width / 2;
      let targetCy = height / 2 - scroll.current * 0.35; // Parallax drift upward on scroll

      if (mouse.x > -500) {
        // Shift center of gravity towards the mouse cursor dynamically
        targetCx = width / 2 + (mouse.x - width / 2) * 0.22;
        targetCy = (height / 2 - scroll.current * 0.35) + (mouse.y - height / 2) * 0.22;
      }

      cx += (targetCx - cx) * 0.05;
      cy += (targetCy - cy) * 0.05;

      // Render gravitational/orbital particles
      particles.forEach((p) => {
        // Orbit update
        p.angle += p.speed;

        // Base circular orbit coordinates
        let tx = cx + Math.cos(p.angle) * p.radius + p.orbitShiftX;
        let ty = cy + Math.sin(p.angle) * p.radius + p.orbitShiftY;

        // Gaseous wave effect around orbit
        tx += Math.sin(time + p.radius * 0.02) * 8;
        ty += Math.cos(time + p.radius * 0.02) * 8;

        // Interaction with mouse cursor
        if (mouse.x > -500) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 200;

          if (dist < maxDist) {
            // High-end gravitational fluid deflection:
            // Particles inside maxDist are pulled into the mouse's orbit or deflected slightly
            const force = (maxDist - dist) / maxDist;
            const pull = force * 2.2;
            
            // Attract slightly or swirl around mouse
            const angleToMouse = Math.atan2(dy, dx);
            tx += Math.cos(angleToMouse + Math.PI / 2) * pull * 15; // Swirl vector
            tx += (mouse.x - tx) * pull * 0.12; // Pull vector
            ty += (mouse.y - ty) * pull * 0.12;
          }
        }

        // Particle physics update
        p.vx += (tx - p.x) * 0.025;
        p.vy += (ty - p.y) * 0.025;

        // Drag/damping
        p.vx *= 0.94;
        p.vy *= 0.94;

        p.x += p.vx;
        p.y += p.vy;

        // Draw particle dot
        if (p.x > 0 && p.x < width && p.y > 0 && p.y < height) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

          // Map colors dynamically based on particle's colorType and cached theme variables
          let color = themeText;
          if (p.colorType === 'cyan') color = themeCyan;
          else if (p.colorType === 'magenta') color = themeMagenta;
          else if (p.colorType === 'purple') color = themePurple;
          else if (p.colorType === 'muted') color = themeMuted;

          ctx.fillStyle = parseColor(color, p.alpha);
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 block pointer-events-none" />;
}
