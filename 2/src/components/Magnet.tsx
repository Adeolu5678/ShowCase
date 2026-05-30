import React, { useRef, useState, useEffect } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className = "",
}: MagnetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [transition, setTransition] = useState(inactiveTransition);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      const mx = event.clientX;
      const my = event.clientY;
      
      // Determine if mouse is within the padded zone around the element
      const inX = mx >= rect.left - padding && mx <= rect.right + padding;
      const inY = my >= rect.top - padding && my <= rect.bottom + padding;

      if (inX && inY) {
        // Active: pull element towards mouse proportional to strength
        const dx = mx - cx;
        const dy = my - cy;
        setTransform({ x: dx / strength, y: dy / strength });
        setTransition(activeTransition);
      } else {
        // Inactive: smoothly return to center
        setTransform({ x: 0, y: 0 });
        setTransition(inactiveTransition);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0px)`,
        transition,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
}
