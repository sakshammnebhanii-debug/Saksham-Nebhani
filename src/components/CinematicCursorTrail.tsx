import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  hue: 'gold' | 'cyan' | 'white';
}

export const CinematicCursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean; prevX: number; prevY: number }>({
    x: -100,
    y: -100,
    active: false,
    prevX: -100,
    prevY: -100,
  });
  const particlesRef = useRef<Particle[]>([]);
  const isRunningRef = useRef(false);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth * window.devicePixelRatio);
    let height = (canvas.height = window.innerHeight * window.devicePixelRatio);
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth * window.devicePixelRatio;
      height = canvas.height = window.innerHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    window.addEventListener('resize', handleResize);

    const spawnParticles = (x: number, y: number, count = 2) => {
      const hues: ('gold' | 'cyan' | 'white')[] = ['gold', 'gold', 'white', 'cyan'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.8 + 0.2;
        const hue = hues[Math.floor(Math.random() * hues.length)];
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.2, // subtle upward thermal drift
          size: Math.random() * 2 + 1,
          alpha: Math.random() * 0.4 + 0.5,
          decay: Math.random() * 0.02 + 0.015,
          hue,
        });
      }
      // Cap max particles for 60fps performance
      if (particlesRef.current.length > 50) {
        particlesRef.current.splice(0, particlesRef.current.length - 50);
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = 'screen';

      const mouse = mouseRef.current;

      // Draw subtle anamorphic lens flare core at mouse position
      if (mouse.active) {
        // Anamorphic horizontal streak
        const gradStreak = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          36
        );
        gradStreak.addColorStop(0, 'rgba(255, 235, 170, 0.45)');
        gradStreak.addColorStop(0.25, 'rgba(245, 180, 70, 0.18)');
        gradStreak.addColorStop(1, 'rgba(245, 180, 70, 0)');

        ctx.save();
        ctx.translate(mouse.x, mouse.y);
        ctx.scale(2.2, 0.35); // Anamorphic ratio
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fillStyle = gradStreak;
        ctx.fill();
        ctx.restore();

        // Delicate central point
        const gradCore = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          10
        );
        gradCore.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
        gradCore.addColorStop(0.3, 'rgba(255, 220, 140, 0.3)');
        gradCore.addColorStop(1, 'rgba(255, 200, 100, 0)');

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = gradCore;
        ctx.fill();
      }

      // Draw and update particle trail
      const aliveParticles: Particle[] = [];
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha > 0) {
          aliveParticles.push(p);

          const color =
            p.hue === 'gold'
              ? `rgba(250, 204, 21, ${p.alpha * 0.7})`
              : p.hue === 'cyan'
              ? `rgba(56, 189, 248, ${p.alpha * 0.6})`
              : `rgba(255, 255, 255, ${p.alpha * 0.8})`;

          const glowColor =
            p.hue === 'cyan'
              ? `rgba(56, 189, 248, ${p.alpha * 0.25})`
              : `rgba(250, 204, 21, ${p.alpha * 0.25})`;

          // Soft halo
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.8);
          grad.addColorStop(0, color);
          grad.addColorStop(0.6, glowColor);
          grad.addColorStop(1, 'rgba(0,0,0,0)');

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          // Bright center
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.75, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.fill();
        }
      }
      particlesRef.current = aliveParticles;

      // Loop continues if particles are alive or cursor is active
      if (particlesRef.current.length > 0 || mouse.active) {
        animFrameRef.current = requestAnimationFrame(render);
      } else {
        isRunningRef.current = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const startLoop = () => {
      if (!isRunningRef.current) {
        isRunningRef.current = true;
        animFrameRef.current = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: MouseEvent | Touch) => {
      const x = e.clientX;
      const y = e.clientY;
      const dist = Math.hypot(x - mouseRef.current.prevX, y - mouseRef.current.prevY);

      mouseRef.current.x = x;
      mouseRef.current.y = y;
      mouseRef.current.active = true;

      // Spawn particles proportionally to movement velocity
      if (dist > 6) {
        spawnParticles(x, y, dist > 20 ? 3 : 1);
        mouseRef.current.prevX = x;
        mouseRef.current.prevY = y;
      }

      startLoop();
    };

    const handleMouseMove = (e: MouseEvent) => {
      onPointerMove(e);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        onPointerMove(e.touches[0]);
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      startLoop();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40 select-none"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
};
