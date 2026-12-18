import { useEffect, useRef } from 'react';

/**
 * Infinite ambient shooting star / comet animation for the Contact & Feedback section.
 * Runs continuously (not scroll-triggered) with twinkling background stars and glowing comets.
 */
export default function ShootingStars() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    // Ambient background stars
    const stars = Array.from({ length: 85 }, () => ({
      nx: Math.random(),
      ny: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 1.0 + Math.random() * 2.2,
    }));

    const spawnComet = (stagger = false) => {
      const angle = (22 + Math.random() * 20) * (Math.PI / 180); // diagonal down-right or down-left
      const fromRight = Math.random() > 0.35;
      const dirX = fromRight ? -Math.cos(angle) : Math.cos(angle);
      const dirY = Math.sin(angle);
      const speed = 420 + Math.random() * 420;
      const length = 110 + Math.random() * 170;

      return {
        x: fromRight ? width * (0.25 + Math.random() * 0.95) : width * (-0.15 + Math.random() * 0.75),
        y: -40 - Math.random() * height * 0.35,
        vx: dirX * speed,
        vy: dirY * speed,
        length,
        size: 1.6 + Math.random() * 1.9,
        life: 0,
        maxLife: 1.1 + Math.random() * 1.2,
        delay: stagger ? Math.random() * 2.8 : 0.3 + Math.random() * 2.2,
        tint: Math.random() > 0.4 ? '230, 230, 230' : '255, 255, 255',
      };
    };

    const comets = Array.from({ length: 7 }, () => spawnComet(true));
    const sparks = [];
    let lastTime = performance.now();

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      if (!isVisible || !width || !height) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Draw ambient twinkling night sky stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.nx * width, s.ny * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (prefersReducedMotion) return;

      // Update & draw shooting stars / comets
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < comets.length; i++) {
        const c = comets[i];
        if (c.delay > 0) {
          c.delay -= dt;
          continue;
        }

        c.life += dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;

        const progress = c.life / c.maxLife;
        if (progress >= 1 || c.x < -300 || c.x > width + 300 || c.y > height + 300) {
          comets[i] = spawnComet(false);
          continue;
        }

        // Smooth fade-in and fade-out along comet trajectory
        const alpha =
          progress < 0.15
            ? progress / 0.15
            : progress > 0.7
              ? (1 - progress) / 0.3
              : 1;

        const speedMag = Math.hypot(c.vx, c.vy) || 1;
        const tailX = c.x - (c.vx / speedMag) * c.length;
        const tailY = c.y - (c.vy / speedMag) * c.length;

        // Luminous tapered comet tail
        const grad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * alpha).toFixed(3)})`);
        grad.addColorStop(0.25, `rgba(${c.tint}, ${(0.55 * alpha).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${c.tint}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = c.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Glowing comet head flare
        const headR = c.size * 5.2;
        const headGrad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, headR);
        headGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
        headGrad.addColorStop(0.35, `rgba(${c.tint}, ${(0.55 * alpha).toFixed(3)})`);
        headGrad.addColorStop(1, `rgba(${c.tint}, 0)`);
        ctx.fillStyle = headGrad;
        ctx.beginPath();
        ctx.arc(c.x, c.y, headR, 0, Math.PI * 2);
        ctx.fill();

        // Occasional trailing stardust sparks
        if (Math.random() < 0.35 && sparks.length < 48) {
          sparks.push({
            x: c.x + (Math.random() - 0.5) * 4,
            y: c.y + (Math.random() - 0.5) * 4,
            vx: -c.vx * 0.04 + (Math.random() - 0.5) * 24,
            vy: -c.vy * 0.04 + (Math.random() - 0.5) * 24,
            r: 0.7 + Math.random() * 1.1,
            life: 0,
            maxLife: 0.35 + Math.random() * 0.35,
          });
        }
      }

      // Draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        const a = (1 - sp.life / sp.maxLife) * 0.7;
        ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="shooting-stars-canvas" aria-hidden="true" />;
}
