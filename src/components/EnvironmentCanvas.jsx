import { useEffect, useRef } from 'react';

/**
 * Environmental canvas engine:
 * - Fine diagonal monsoon rain responding organically to `rainIntensity`
 *   (literally slows and halts during Act V's stillness beat)
 * - Soft drifting white mogra (jasmine) petals in Act III, Act V bloom, and Yes
 * - Subtle warm tungsten embers lifting into twilight only on celebration
 * - Sparse distant sky pinpoints when monsoon clouds clear
 */
export default function EnvironmentCanvas({
  scene = 0,
  rainIntensity = 0.85,
  petalDensity = 0,
  celebrating = false,
  reducedMotion = false,
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ scene, rainIntensity, petalDensity, celebrating });

  useEffect(() => {
    stateRef.current = { scene, rainIntensity, petalDensity, celebrating };
  }, [scene, rainIntensity, petalDensity, celebrating]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Monsoon rain streaks (subtle, cinematic, diagonal)
    const maxDrops = Math.min(130, Math.max(55, Math.floor(width / 11)));
    const drops = Array.from({ length: maxDrops }, () => ({
      x: Math.random() * width * 1.25 - width * 0.12,
      y: Math.random() * height,
      len: 14 + Math.random() * 28,
      speed: 7 + Math.random() * 6.5,
      alpha: 0.08 + Math.random() * 0.22,
      depth: 0.5 + Math.random() * 0.7,
    }));

    // Organic mogra (jasmine) petals
    const petals = Array.from({ length: 26 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 6.5,
      vx: 0.22 + Math.random() * 0.42,
      vy: 0.35 + Math.random() * 0.55,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.25 + Math.random() * 0.45,
    }));

    // Distant twilight bokeh embers (visible gently on celebration)
    const embers = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.2,
      vy: -0.22 - Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.5,
    }));

    // Sparse delicate sky pinpoints (only subtly emerge when clouds part)
    const clearStars = Array.from({ length: 58 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.62,
      r: 0.5 + Math.random() * 1.15,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.2 + Math.random() * 0.5,
    }));

    let smoothRain = rainIntensity;
    let smoothPetals = petalDensity;
    let smoothCelebrate = celebrating ? 1 : 0;

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);
      const st = stateRef.current;

      smoothRain += (st.rainIntensity - smoothRain) * 0.025;
      smoothPetals += (st.petalDensity - smoothPetals) * 0.022;
      smoothCelebrate += ((st.celebrating ? 1 : 0) - smoothCelebrate) * 0.018;

      // 1. Sparse sky pinpoints emerging softly after clouds part
      const starVisibility =
        st.scene === 0 ? 0.22 : st.scene === 5 && st.celebrating ? 0.85 : st.scene === 4 ? 0.55 : 0.18;
      for (let i = 0; i < clearStars.length; i += 1) {
        const s = clearStars[i];
        const twinkle = reducedMotion ? 0.8 : 0.65 + 0.35 * Math.sin(time * 0.001 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = '#E8ECF4';
        ctx.globalAlpha = s.baseAlpha * twinkle * starVisibility;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Monsoon rain streaks (naturally decelerates when rain pauses)
      if (smoothRain > 0.015) {
        ctx.save();
        ctx.lineCap = 'round';
        const wind = 0.24;
        const speedScale = reducedMotion ? 0 : 0.35 + smoothRain * 0.72;
        const activeCount = Math.floor(drops.length * Math.min(1, smoothRain * 1.15));

        for (let i = 0; i < activeCount; i += 1) {
          const d = drops[i];
          if (!reducedMotion) {
            d.y += d.speed * d.depth * speedScale;
            d.x -= d.speed * wind * d.depth * speedScale;
            if (d.y > height + 40) {
              d.y = -30 - Math.random() * 120;
              d.x = Math.random() * width * 1.25 - width * 0.08;
            }
          }
          const dx = d.len * wind;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - dx, d.y + d.len);
          ctx.strokeStyle = `rgba(218, 228, 245, ${d.alpha * smoothRain})`;
          ctx.lineWidth = d.depth > 0.95 ? 0.95 : 0.6;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. White mogra (jasmine) petals drifting gently
      if (smoothPetals > 0.02) {
        const petalCount = Math.floor(petals.length * Math.min(1, smoothPetals));
        for (let i = 0; i < petalCount; i += 1) {
          const p = petals[i];
          if (!reducedMotion) {
            p.x += p.vx + Math.sin(time * 0.0007 + p.swayPhase) * 0.3;
            p.y += p.vy;
            p.angle += p.spin;
            if (p.y > height + 24 || p.x > width + 24) {
              p.y = -20;
              p.x = Math.random() * width * 0.92;
            }
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = p.opacity * Math.min(1, smoothPetals);
          ctx.beginPath();
          // Organic soft teardrop jasmine petal silhouette
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.9,
            -p.size * 0.55,
            p.size * 0.72,
            p.size * 0.75,
            0,
            p.size
          );
          ctx.bezierCurveTo(
            -p.size * 0.72,
            p.size * 0.75,
            -p.size * 0.9,
            -p.size * 0.55,
            0,
            -p.size
          );
          const grad = ctx.createRadialGradient(0, -p.size * 0.2, 0, 0, 0, p.size * 1.15);
          grad.addColorStop(0, 'rgba(247, 242, 233, 0.92)');
          grad.addColorStop(0.7, 'rgba(229, 221, 207, 0.65)');
          grad.addColorStop(1, 'rgba(214, 169, 114, 0.12)');
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.restore();
        }
      }

      // 4. Subtle warm embers after YES (never garish fireworks)
      if (smoothCelebrate > 0.02) {
        for (let i = 0; i < embers.length; i += 1) {
          const e = embers[i];
          if (!reducedMotion) {
            e.y += e.vy;
            e.x += e.vx + Math.sin(time * 0.0008 + e.phase) * 0.18;
            if (e.y < -15) {
              e.y = height + 15;
              e.x = Math.random() * width;
            }
          }
          const glow = 0.55 + 0.45 * Math.sin(time * 0.002 + e.phase);
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fillStyle = i % 3 === 0 ? '#E8ECF4' : '#D6A972';
          ctx.globalAlpha = e.alpha * glow * smoothCelebrate * 0.72;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render(performance.now());

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] h-full w-full"
    />
  );
}
