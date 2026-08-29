import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  age: number;
}

export const TailoringCursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointsRef = useRef<Point[]>([]);
  const mouseRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      pointsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
      });
      if (pointsRef.current.length > 25) {
        pointsRef.current.shift();
      }
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        mouseRef.current = { x: touch.clientX, y: touch.clientY };
        pointsRef.current.push({
          x: touch.clientX,
          y: touch.clientY,
          age: 0,
        });
        if (pointsRef.current.length > 25) {
          pointsRef.current.shift();
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const points = pointsRef.current;
      for (let i = 0; i < points.length; i++) {
        points[i].age += 1;
      }

      // Filter out old points
      pointsRef.current = points.filter((p) => p.age < 20);

      if (pointsRef.current.length > 1) {
        ctx.beginPath();
        ctx.moveTo(pointsRef.current[0].x, pointsRef.current[0].y);

        for (let i = 1; i < pointsRef.current.length; i++) {
          const pt = pointsRef.current[i];
          const prev = pointsRef.current[i - 1];
          const xc = (prev.x + pt.x) / 2;
          const yc = (prev.y + pt.y) / 2;
          ctx.quadraticCurveTo(prev.x, prev.y, xc, yc);
        }

        // Golden Stitching Thread Gradient
        const grad = ctx.createLinearGradient(
          pointsRef.current[0].x,
          pointsRef.current[0].y,
          mouseRef.current.x,
          mouseRef.current.y
        );
        grad.addColorStop(0, 'rgba(140, 115, 62, 0)');
        grad.addColorStop(0.5, 'rgba(196, 167, 89, 0.45)');
        grad.addColorStop(1, 'rgba(232, 212, 150, 0.85)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]); // Dashed Tailoring Stitch Line
        ctx.stroke();

        // Draw Golden Needle Tip Point
        const lastPt = pointsRef.current[pointsRef.current.length - 1];
        if (lastPt) {
          ctx.save();
          ctx.translate(lastPt.x, lastPt.y);
          ctx.fillStyle = '#C4A759';
          ctx.beginPath();
          ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowColor = '#C4A759';
          ctx.shadowBlur = 10;
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 transition-opacity duration-300 opacity-90 block"
    />
  );
};
