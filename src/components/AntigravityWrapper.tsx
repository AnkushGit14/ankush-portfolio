import { useEffect, useRef } from 'react';

interface AntigravityWrapperProps {
  children: React.ReactNode;
  strength?: number; // Max translation in pixels
  rotationStrength?: number; // Max rotation in degrees
  className?: string;
  disabled?: boolean;
}

export default function AntigravityWrapper({
  children,
  strength = 12,
  rotationStrength = 1.2,
  className = '',
  disabled = false,
}: AntigravityWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    if (disabled) return;

    // Check if the viewport is mobile or tablet-sized
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      
      // Normalized coordinates (-1 to 1)
      const nx = (e.clientX - cx) / cx;
      const ny = (e.clientY - cy) / cy;

      // Target translations
      mouseRef.current.tx = nx * strength;
      mouseRef.current.ty = ny * strength;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let animId: number;
    const update = () => {
      // Linear interpolation (lerp) for buttery-smooth movements
      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.055;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.055;

      if (containerRef.current) {
        const xVal = mouseRef.current.x;
        const yVal = mouseRef.current.y;

        // X-axis tilt is determined by Y mouse position, Y-axis tilt by X mouse position
        const rx = -yVal * (rotationStrength / strength);
        const ry = xVal * (rotationStrength / strength);

        containerRef.current.style.transform = `translate3d(${xVal}px, ${yVal}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }

      animId = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [strength, rotationStrength, disabled]);

  // If disabled, just return the content unmodified
  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`will-change-transform ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1200px',
      }}
    >
      {children}
    </div>
  );
}
