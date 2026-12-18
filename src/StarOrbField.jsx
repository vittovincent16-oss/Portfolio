import { useEffect, useRef } from 'react';

/**
 * Monochrome grain-of-sand star-orb constellation background for the About Me section.
 * - progress = 0 (unscrolled): tiny sand-grain orbs form 3 crisp concentric connected circles.
 * - progress -> 1 (scrolled): orbs separate and expand wide across the entire viewport while
 *   ALL connecting lines remain permanently connected (never missing or fading out).
 */
export default function StarOrbField({ progressRef }) {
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

    // 3 harmonic concentric rings (24 + 36 + 48 = 108 tiny sand-grain orbs)
    const rings = [
      { count: 24, radiusFactor: 0.14, speed: 0.16 },
      { count: 36, radiusFactor: 0.24, speed: -0.11 },
      { count: 48, radiusFactor: 0.35, speed: 0.08 },
    ];
    const ORB_COUNT = rings.reduce((sum, r) => sum + r.count, 0);

    const orbs = [];
    let idx = 0;
    rings.forEach((ring, ringIdx) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2;
        // Deterministic pseudo-random values per orb
        const seed = Math.sin((idx + 1) * 12.9898) * 43758.5453;
        const r1 = seed - Math.floor(seed);
        const seed2 = Math.sin((idx + 1) * 78.233) * 24634.6345;
        const r2 = seed2 - Math.floor(seed2);
        const seed3 = Math.sin((idx + 1) * 39.425) * 18432.1234;
        const r3 = seed3 - Math.floor(seed3);

        orbs.push({
          ringIdx,
          indexInRing: i,
          ringCount: ring.count,
          baseAngle: angle,
          radiusFactor: ring.radiusFactor,
          orbitSpeed: ring.speed,
          // Organic widening & separation offsets when scrolled
          radialSpread: (r1 - 0.35) * 0.24,
          angleSpread: (r2 - 0.5) * 0.26,
          driftX: (r1 - 0.5) * 0.12,
          driftY: (r2 - 0.5) * 0.12,
          // Ultra-fine grain-of-sand radius (~0.55px - 1.3px)
          baseSize: 0.55 + r3 * 0.75,
          twinklePhase: r1 * Math.PI * 2,
          twinkleSpeed: 1.4 + r2 * 2.2,
        });
        idx++;
      }
    });

    // Extra deep ambient sand-dust micro-stars (pure white)
    const bgStars = Array.from({ length: 72 }, (_, i) => {
      const s1 = Math.sin((i + 101) * 17.31) * 43758.5453;
      const s2 = Math.sin((i + 211) * 41.17) * 29173.1823;
      const s3 = Math.sin((i + 307) * 91.73) * 15821.8421;
      return {
        nx: s1 - Math.floor(s1),
        ny: s2 - Math.floor(s2),
        size: 0.35 + (s3 - Math.floor(s3)) * 0.6,
        phase: (s1 - Math.floor(s1)) * Math.PI * 2,
      };
    });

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

    let smoothedProgress = 0;

    const draw = (now) => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible || !width || !height) return;

      const t = prefersReducedMotion ? 0 : now * 0.001;
      const targetProgress = Math.max(0, Math.min(1, progressRef?.current ?? 0));
      smoothedProgress += (targetProgress - smoothedProgress) * 0.12;
      const p = smoothedProgress;
      // Smooth ease-out expansion as user scrolls
      const expand = 1 - Math.pow(1 - p, 2.2);

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const minDim = Math.min(width, height);

      // Pure white ambient sand-dust stars
      for (let i = 0; i < bgStars.length; i++) {
        const st = bgStars[i];
        const tw = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.7 + st.phase));
        const alpha = tw * (0.3 + expand * 0.45);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.nx * width, st.ny * height, st.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Compute current sand-grain orb coordinates
      const positions = new Array(ORB_COUNT);
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        const angle = o.baseAngle + t * o.orbitSpeed * (1 - expand * 0.55);

        // Unscrolled state: tight concentric circular formation
        const circleR = minDim * o.radiusFactor;
        const circleX = cx + Math.cos(angle) * circleR;
        const circleY = cy + Math.sin(angle) * circleR;

        // Scrolled state: orbs separate and expand wide across full viewport width & height
        const wideAngle = angle + o.angleSpread * expand;
        const ringSpreadFactor = 0.21 + o.ringIdx * 0.155 + o.radialSpread;
        const wideRx = width * ringSpreadFactor;
        const wideRy = height * (0.21 + o.ringIdx * 0.145 + o.radialSpread * 0.85);

        const wideX =
          cx +
          Math.cos(wideAngle) * wideRx +
          o.driftX * width * expand +
          Math.sin(t * 0.5 + o.twinklePhase) * 9 * expand;
        const wideY =
          cy +
          Math.sin(wideAngle) * wideRy +
          o.driftY * height * expand +
          Math.cos(t * 0.45 + o.twinklePhase) * 9 * expand;

        const x = circleX + (wideX - circleX) * expand;
        const y = circleY + (wideY - circleY) * expand;
        const twinkle = 0.62 + 0.38 * Math.sin(t * o.twinkleSpeed + o.twinklePhase);
        const size = o.baseSize * (0.9 + twinkle * 0.22);

        positions[i] = { x, y, size, twinkle };
      }

      // Draw ALL permanent pure-white connecting lines (NEVER hidden or dropped on scroll!)
      ctx.save();
      ctx.lineWidth = 0.72;

      // 1. Ring perimeter connections: every orb stays connected to its ring neighbors always
      const ringAlpha = 0.34 - expand * 0.08; // stays crisp 0.26 even at max separation
      ctx.strokeStyle = `rgba(255, 255, 255, ${ringAlpha.toFixed(3)})`;
      let offset = 0;
      for (let r = 0; r < rings.length; r++) {
        const cnt = rings[r].count;
        ctx.beginPath();
        for (let i = 0; i < cnt; i++) {
          const a = positions[offset + i];
          const b = positions[offset + ((i + 1) % cnt)];
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        ctx.stroke();
        offset += cnt;
      }

      // 2. Cross-ring radial bridges: inner -> middle -> outer always connected as rings widen
      const r0 = rings[0].count;
      const r1 = rings[1].count;
      const r2 = rings[2].count;
      const spokeAlpha = 0.22 - expand * 0.05; // stays clearly visible at 0.17 when widened
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = `rgba(255, 255, 255, ${spokeAlpha.toFixed(3)})`;
      ctx.beginPath();
      for (let i = 0; i < r0; i++) {
        const a = positions[i];
        const bIdx = Math.round((i / r0) * r1) % r1;
        const cIdx = Math.round((i / r0) * r2) % r2;
        const b = positions[r0 + bIdx];
        const c = positions[r0 + r1 + cIdx];
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
      }
      // Additional middle-to-outer cross links so every region stays richly webbed
      for (let j = 1; j < r1; j += 3) {
        const b = positions[r0 + j];
        const cIdx = Math.round((j / r1) * r2) % r2;
        const c = positions[r0 + r1 + cIdx];
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
      }
      ctx.stroke();
      ctx.restore();

      // Draw each tiny grain-of-sand pure white luminous orb
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < positions.length; i++) {
        const { x, y, size, twinkle } = positions[i];
        if (x < -20 || x > width + 20 || y < -20 || y > height + 20) continue;

        // Tight subtle pinpoint glow halo so each dot stays grain-of-sand scale
        const haloR = size * 2.8;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, haloR);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(0.85 * twinkle).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(255, 255, 255, ${(0.28 * twinkle).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp pure white grain-of-sand core
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.88 + 0.12 * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.55, size * 0.8), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [progressRef]);

  return <canvas ref={canvasRef} className="star-orb-canvas" aria-hidden="true" />;
}
