import { useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

interface ConstellationLine {
  from: number;
  to: number;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate stars
    const starCount = Math.floor((width * height) / 3000);
    const stars: Star[] = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
      });
    }

    // Generate constellation lines (connect nearby stars)
    const constellationStars = stars.slice(0, 30);
    const lines: ConstellationLine[] = [];
    for (let i = 0; i < constellationStars.length; i++) {
      for (let j = i + 1; j < constellationStars.length; j++) {
        const dx = constellationStars[i].x - constellationStars[j].x;
        const dy = constellationStars[i].y - constellationStars[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200 && lines.length < 20) {
          lines.push({ from: i, to: j });
        }
      }
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!isDark) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      // Draw stars
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.4 + 0.6;
        const alpha = star.opacity * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      });

      // Draw constellation lines
      lines.forEach((line) => {
        const from = constellationStars[line.from];
        const to = constellationStars[line.to];
        const lineAlpha =
          Math.sin(time * 0.001 + line.from) * 0.1 + 0.08;

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = `rgba(59, 130, 246, ${lineAlpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: isDark ? 1 : 0, transition: 'opacity 0.5s ease' }}
    />
  );
}
