import { useEffect, useRef } from 'react';
import MzaCarousel from './MzaCarousel';
import './MzaCarousel.css';

// slides: [{ title, kicker, text, img, bg, action (optional JSX) }]
export default function Carousel({ slides, label, short = false }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const opts = short
      ? {
          transitionMs: 900,
          maxSlideW: 320,
          peek: 0.34,
          gap: 20,
          rotateY: 22,
          zDepth: 90,
          scaleDrop: 0.16,
          blurMax: 1.0,
          activeLeftBias: 0,
          breakpoints: [
            { mq: '(max-width: 1000px)', maxSlideW: 260, peek: 0.3, gap: 16, rotateY: 18, zDepth: 70, scaleDrop: 0.14 },
            { mq: '(max-width: 768px)', maxSlideW: 220, peek: 0.24, gap: 12, rotateY: 14, zDepth: 55, scaleDrop: 0.14 },
            { mq: '(max-width: 560px)', maxSlideW: 190, peek: 0.22, gap: 10, rotateY: 12, zDepth: 45, scaleDrop: 0.14 }
          ]
        }
      : { transitionMs: 900 };
    const carousel = new MzaCarousel(rootRef.current, opts);
    return () => carousel.destroy();
  }, [slides.length, short]);

  return (
    <div
      className={`mzaCarousel${short ? ' mzaCarousel--short' : ''}`}
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className="mzaCarousel-viewport" tabIndex={0}>
        <div className="mzaCarousel-track">
          {slides.map((s, i) => (
            <article
              className="mzaCarousel-slide"
              key={s.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
            >
              <div
                className={`mzaCard${!short ? ' mzaCard--project' : ''}`}
                style={s.bg ? { '--mzaCard-bg': s.bg } : undefined}
              >
                {!short && s.img && (
                  <div className="mzaCard-media">
                    <img
                      className="mzaCard-img"
                      src={s.img}
                      alt={s.title}
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                )}
                <div className="mzaCard-body">
                  <header className="mzaCard-head mzaPar-1">
                    <h3 className="mzaCard-title">{s.title}</h3>
                    {s.kicker && <p className="mzaCard-kicker">{s.kicker}</p>}
                  </header>
                  {s.text && <p className="mzaCard-text mzaPar-2">{s.text}</p>}
                  {s.action && <footer className="mzaCard-actions mzaPar-3">{s.action}</footer>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mzaCarousel-controls" aria-label="Controls">
        <button className="mzaCarousel-prev" aria-label="Previous slide" type="button">‹</button>
        <button className="mzaCarousel-next" aria-label="Next slide" type="button">›</button>
      </div>

      <div className="mzaCarousel-pagination" role="tablist" aria-label="Slide navigation" />
      <div className="mzaCarousel-progress" aria-hidden="true"><span className="mzaCarousel-progressBar" /></div>
    </div>
  );
}
