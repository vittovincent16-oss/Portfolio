import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { 
  FaFacebook, FaInstagram, FaTiktok, FaGithub, 
  FaFacebookMessenger, FaBriefcase, FaCode, FaHeart,
  FaPlay, FaPause 
} from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { MdEmail, MdSmartphone, MdMenu, MdClose } from 'react-icons/md';
import LineWaves from './LineWaves';
import Carousel from './Carousel';
import 'lenis/dist/lenis.css';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const TECHNOLOGIES = ['Python', 'React', 'Java', 'C', 'C#', 'HTML', 'CSS', 'JavaScript', 'PHP', 'SQL', 'TypeScript'];

const PROJECTS = [
  { 
    title: "First Portfolio", 
    img: `${import.meta.env.BASE_URL}firstportfolio.png`, 
    desc: "My first personal portfolio website, built using HTML, CSS, and JavaScript. This project helped me develop my foundation in front-end web development and responsive website design.",
    link: "https://vittovincent16-oss.github.io/HeniXv2/",
    isAvailable: true
  },
  { 
    title: "Second Portfolio", 
    img: `${import.meta.env.BASE_URL}secondportfolio.jfif`, 
    desc: "My second portfolio website, created to improve my design, development, and user interface skills while exploring more modern layouts and interactions.",
    link: "",
    isAvailable: true
  },
  { 
    title: "Website Project", 
    img: `${import.meta.env.BASE_URL}sociaa.jfif`, 
    desc: "Another website project showcasing a wider range of my skills, creativity, and growth as a developer through modern design and web development.",
    link: "#",
    isAvailable: false
  },
  { title: "HenixType", img: "HenixType.png", desc: "HenixType is like a game, but it helps develop typing skills. It is designed to help IT students and beginners improve their typing speed, accuracy, and overall typing skills..", link: "https://vittovincent16-oss.github.io/HenixType/", isAvailable: true }
];

const KICKERS = ['HTML · CSS · JavaScript', 'Design & interaction', 'Web development', 'Try Now!'];

const HERO_WORDS = ["Hello,", "I'm", "Vincent."];
const CHAR_SCATTER = [
  { x: -24, y: -22, r: -22, rx: 32, ry: -24, s: 1.14, skew: -14 },
  { x: 10, y: 20, r: 16, rx: -24, ry: 20, s: 0.84, skew: 10 },
  { x: 18, y: -28, r: 24, rx: 18, ry: -30, s: 1.1, skew: -16 },
  { x: -18, y: 16, r: -26, rx: -34, ry: 14, s: 0.8, skew: 12 },
  { x: 22, y: 24, r: 14, rx: 28, ry: 26, s: 1.16, skew: -8 },
  { x: -8, y: -18, r: -18, rx: -16, ry: -22, s: 0.88, skew: 14 }
];

const HERO_SUB_CHUNKS = [
  { text: 'I am a college student', x: -22, y: -10, r: -4.2, skew: 9, opacity: 0.72 },
  { text: 'passionate about learning new things,', x: 24, y: 9, r: 3.6, skew: -11, opacity: 0.68 },
  { text: 'exploring the world of technology,', x: -16, y: 14, r: -3.0, skew: 8, opacity: 0.74 },
  { text: 'and continuously creating meaningful', x: 20, y: -9, r: 3.8, skew: -8, opacity: 0.7 },
  { text: 'digital experiences for the web.', x: -12, y: 12, r: -2.6, skew: 7, opacity: 0.78 }
];

const GOALS = [
  { title: "Build CodeNest", desc: "My first major goal is to build a large project with my friends called CodeNest. The platform aims to create value for learners by helping beginners and aspiring developers learn different programming languages and improve their technical skills." },
  { title: "Share and Create", desc: "I want to share more of my projects, publish my work, create useful tutorials, and continue building content that can help other learners and developers." },
  { title: "Build Better Products", desc: "My goal is to build polished applications and create clean, accessible, and meaningful digital products with memorable and engaging user interactions." }
];

// Language carousel items: language names only
const TECH_SLIDES = TECHNOLOGIES.map((title) => ({ title }));

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const navbarRef = useRef(null);
  const lenisRef = useRef(null);
  const goalsViewportRef = useRef(null);
  const goalsTrackRef = useRef(null);
  const hasScrolledRef = useRef(false);
  const isPlayingRef = useRef(false);

  // Glass cursor light + 3D tilt (event delegation, works for every .glass element)
  useEffect(() => {
    const move = (e) => {
      const g = e.target.closest?.('.glass');
      if (!g) return;
      const r = g.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      g.style.setProperty('--mx', `${x}px`);
      g.style.setProperty('--my', `${y}px`);
      if (g.classList.contains('tilt')) {
        g.style.setProperty('--ry', `${(x / r.width - 0.5) * 14}deg`);
        g.style.setProperty('--rx', `${(0.5 - y / r.height) * 14}deg`);
      }
    };
    const out = (e) => {
      const g = e.target.closest?.('.tilt');
      if (g && !g.contains(e.relatedTarget)) {
        g.style.setProperty('--rx', '0deg');
        g.style.setProperty('--ry', '0deg');
      }
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerout', out);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', out);
    };
  }, []);

  // Lenis smooth scroll + GSAP ScrollTrigger reversible, pinned, and horizontal animations
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      hasScrolledRef.current = window.scrollY > 16;

      // Global scroll progress bar + elevated floating navbar state
      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      ScrollTrigger.create({
        start: 60,
        end: 'max',
        onEnter: () => navbarRef.current?.classList.add('is-scrolled'),
        onLeaveBack: () => navbarRef.current?.classList.remove('is-scrolled'),
      });

      // 3D audio card: hidden first -> 3D flip -> show "Play for better experience" -> infinite 3s backward-left/right sway
      const swayTl = gsap.timeline({ paused: true });
      swayTl
        .to('.hero-audio-sway', {
          rotationX: 8,
          rotationY: -12,
          rotationZ: -1.4,
          transformPerspective: 800,
          duration: 1.5,
          ease: 'sine.inOut',
        })
        .to('.hero-audio-sway', {
          rotationX: 8,
          rotationY: 12,
          rotationZ: 1.4,
          transformPerspective: 800,
          duration: 3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });

      const msgTween = gsap.fromTo(
        '.audio-prompt-msg',
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out', paused: true }
      );

      const audioIntroTl = gsap.timeline({ delay: 0.25 });
      audioIntroTl
        .fromTo(
          '.hero-audio-flip',
          {
            autoAlpha: 0,
            rotationY: -360,
            rotationX: 24,
            rotationZ: -8,
            scale: 0.4,
            transformPerspective: 900,
          },
          {
            autoAlpha: 1,
            rotationY: 0,
            rotationX: 0,
            rotationZ: 0,
            scale: 1,
            duration: 1.0,
            ease: 'power3.out',
          }
        )
        .add(() => {
          swayTl.play();
          if (!hasScrolledRef.current && !isPlayingRef.current) {
            msgTween.play();
          }
        });

      ScrollTrigger.create({
        start: 16,
        end: 'max',
        onEnter: () => {
          hasScrolledRef.current = true;
          msgTween.pause();
          gsap.to('.audio-prompt-msg', {
            autoAlpha: 0,
            y: -8,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        },
      });

      // Hero pinned scroll stage: starts broken + profile hidden, assembles & 3D-flips on scroll (reversible!)
      const heroChars = gsap.utils.toArray('.hero-char');
      const heroChunks = gsap.utils.toArray('.hero-sub-chunk');
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: '+=950',
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      heroChars.forEach((el, idx) => {
        const sc = CHAR_SCATTER[idx % CHAR_SCATTER.length];
        heroTl.fromTo(
          el,
          {
            x: sc.x,
            y: sc.y,
            rotation: sc.r,
            rotationX: sc.rx,
            rotationY: sc.ry,
            skewX: sc.skew,
            scale: sc.s,
            opacity: 0.78,
            filter: 'blur(0.8px)',
            transformPerspective: 700,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            skewX: 0,
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.45,
            ease: 'power2.out',
          },
          idx * 0.012
        );
      });

      heroChunks.forEach((el, idx) => {
        const ch = HERO_SUB_CHUNKS[idx];
        heroTl.fromTo(
          el,
          {
            x: ch.x,
            y: ch.y,
            rotation: ch.r,
            skewX: ch.skew,
            opacity: ch.opacity,
            filter: 'blur(1px)',
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            skewX: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.48,
            ease: 'power2.out',
          },
          0.04 + idx * 0.03
        );
      });

      heroTl
        .fromTo(
          '.hero-scroll-cue',
          { autoAlpha: 1, y: 0 },
          { autoAlpha: 0, y: 18, duration: 0.22, ease: 'power1.out' },
          0
        )
        .fromTo(
          '.hero-flip-stage',
          {
            autoAlpha: 0,
            rotationY: -360,
            rotationX: 24,
            rotationZ: -10,
            scale: 0.32,
            z: -140,
            transformPerspective: 1000,
          },
          {
            autoAlpha: 1,
            rotationY: 0,
            rotationX: 0,
            rotationZ: 0,
            scale: 1,
            z: 0,
            duration: 0.62,
            ease: 'power2.out',
          },
          0.16
        )
        .fromTo(
          '.hero-background',
          { y: 0, scale: 1 },
          { y: 36, scale: 1.08, duration: 1, ease: 'none' },
          0
        )
        .to('.hero-content', { y: -10, duration: 0.16, ease: 'power1.inOut' }, 0.84);

      // Language carousel reversible reveal
      gsap.fromTo(
        '.carousel-container',
        { y: 50, scale: 0.92, opacity: 0.15 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.carousel-container',
            start: 'top 92%',
            end: 'top 52%',
            scrub: 0.8,
          },
        }
      );

      // About section: pinned staged choreography on desktop, reversible scroll per card on mobile
      const mm = gsap.matchMedia();
      mm.add('(min-width: 851px) and (min-height: 640px)', () => {
        const aboutTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#about',
            start: 'top top',
            end: '+=1150',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });
        aboutTl
          .fromTo(
            '#about .section-heading-wrap h2',
            { y: 40, scale: 1.18, opacity: 0.25 },
            { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' },
            0
          )
          .fromTo(
            '#about .section-accent-line',
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.35, ease: 'power2.out' },
            0.1
          )
          .fromTo(
            '.about-card--0',
            { y: 110, x: -40, rotateX: -18, rotateZ: -4, opacity: 0 },
            { y: 0, x: 0, rotateX: 0, rotateZ: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
            0.2
          )
          .fromTo(
            '.about-card--1',
            { y: 130, scale: 0.86, rotateY: 16, opacity: 0 },
            { y: 0, scale: 1, rotateY: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
            0.45
          )
          .fromTo(
            '.about-card--2',
            { y: 110, x: 40, rotateX: -18, rotateZ: 4, opacity: 0 },
            { y: 0, x: 0, rotateX: 0, rotateZ: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
            0.7
          )
          .fromTo(
            '.about-card .card-icon',
            { scale: 0.5, rotate: -25 },
            { scale: 1, rotate: 0, duration: 0.35, stagger: 0.18, ease: 'back.out(1.7)' },
            0.35
          );
      });

      mm.add('(max-width: 850px), (max-height: 639px)', () => {
        gsap.fromTo(
          '#about .section-heading-wrap h2',
          { y: 40, opacity: 0.2 },
          { y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top 88%', end: 'top 55%', scrub: 0.8 } }
        );
        gsap.fromTo(
          '#about .section-accent-line',
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top 85%', end: 'top 55%', scrub: 0.8 } }
        );
        const mobileFrom = [
          { x: -45, y: 40, rotate: -3 },
          { x: 0, y: 60, scale: 0.9 },
          { x: 45, y: 40, rotate: 3 },
        ];
        gsap.utils.toArray('.about-card').forEach((card, i) => {
          gsap.fromTo(
            card,
            { ...mobileFrom[i], opacity: 0 },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 56%',
                scrub: 0.75,
              },
            }
          );
        });
      });

      // Projects section reversible multi-position reveal
      gsap.fromTo(
        '.projects-intro h2',
        { y: 50, scale: 0.92, letterSpacing: '0.18em', opacity: 0.1 },
        {
          y: 0,
          scale: 1,
          letterSpacing: '-1px',
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#projects',
            start: 'top 88%',
            end: 'top 48%',
            scrub: 0.8,
          },
        }
      );
      gsap.fromTo(
        '.projects-intro p',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#projects',
            start: 'top 82%',
            end: 'top 45%',
            scrub: 0.8,
          },
        }
      );
      gsap.fromTo(
        '.projects-carousel-wrap',
        { y: 80, scale: 0.91, rotateX: 8, opacity: 0.15 },
        {
          y: 0,
          scale: 1,
          rotateX: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects-carousel-wrap',
            start: 'top 92%',
            end: 'top 45%',
            scrub: 0.9,
          },
        }
      );

      // Scroll-driven dual opposing horizontal kinetic typography rows
      gsap.fromTo(
        '.kinetic-row--forward',
        { xPercent: 0 },
        {
          xPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: '.kinetic-scroll-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
      gsap.fromTo(
        '.kinetic-row--reverse',
        { xPercent: -22 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.kinetic-scroll-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      // Goals pinned horizontal scrolling section (desktop + mobile)
      const goalsTrack = goalsTrackRef.current;
      const goalsViewport = goalsViewportRef.current;
      if (goalsTrack && goalsViewport) {
        const getHorizDist = () =>
          Math.max(0, goalsTrack.scrollWidth - goalsViewport.clientWidth);
        const getPinEnd = () => `+=${Math.max(900, getHorizDist() * 1.35)}`;

        const horizTween = gsap.to(goalsTrack, {
          x: () => -getHorizDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: '#goals',
            start: 'top top',
            end: getPinEnd,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.to('.goals-progress-fill', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#goals',
            start: 'top top',
            end: getPinEnd,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.fromTo(
          '.grid-motion-bg',
          { x: 50, y: 25, rotate: -4 },
          {
            x: -140,
            y: -60,
            rotate: -13,
            ease: 'none',
            scrollTrigger: {
              trigger: '#goals',
              start: 'top bottom',
              end: () => `+=${Math.max(900, getHorizDist() * 1.35) + window.innerHeight}`,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );

        gsap.utils.toArray('.goal-h-card').forEach((card) => {
          gsap.fromTo(
            card,
            { scale: 0.9, opacity: 0.55, rotateY: 10 },
            {
              scale: 1,
              opacity: 1,
              rotateY: 0,
              ease: 'power1.inOut',
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizTween,
                start: 'left 85%',
                end: 'center center',
                scrub: true,
              },
            }
          );
        });
      }

      // Contact section opposing reversible animations + staggered social wave
      gsap.fromTo(
        '#contact h2',
        { y: 45, letterSpacing: '0.16em', opacity: 0.1 },
        {
          y: 0,
          letterSpacing: '-1px',
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 88%',
            end: 'top 52%',
            scrub: 0.8,
          },
        }
      );
      gsap.fromTo(
        '.contact-info',
        { x: -70, rotateZ: -2, opacity: 0 },
        {
          x: 0,
          rotateZ: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 90%',
            end: 'top 52%',
            scrub: 0.85,
          },
        }
      );
      gsap.fromTo(
        '.contact-form',
        { y: 70, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 94%',
            end: 'top 58%',
            scrub: 0.85,
          },
        }
      );
      gsap.fromTo(
        '.contact-right',
        { x: 70, rotateZ: 2, opacity: 0 },
        {
          x: 0,
          rotateZ: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 90%',
            end: 'top 52%',
            scrub: 0.85,
          },
        }
      );
      gsap.fromTo(
        '.social-grid a',
        { scale: 0.65, y: 24, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.45,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: '.social-grid',
            start: 'top 88%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        }
      );

      // Footer reversible reveal
      gsap.fromTo(
        '.footer-links button, .footer-socials a, .footer-quote, .copyright',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.footer-content',
            start: 'top 92%',
            end: 'bottom top',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }, containerRef);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelAnimationFrame(refreshId);
      window.removeEventListener('load', onLoad);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const togglePlayAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      isPlayingRef.current = false;
    } else {
      audioRef.current.play();
      isPlayingRef.current = true;
      gsap.to('.audio-prompt-msg', {
        autoAlpha: 0,
        y: -8,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    setIsPlaying(!isPlaying);
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    if (id === 'home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.25 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const element = document.getElementById(id);
    if (!element) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { duration: 1.25 });
    } else {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUnavailableProject = () => {
    alert("Sorry! This project is not available yet.");
  };

  return (
    <div className="portfolio-container" ref={containerRef}>
      <div className="scroll-progress-bar" aria-hidden="true" />

      {/* HEADER / NAVIGATION */}
      <header className="navbar glass" ref={navbarRef}>
        <div className="nav-logo" onClick={() => scrollTo('home')}>Vincent.</div>
        
        {/* Desktop Links */}
        <nav className="nav-links desktop-only">
          <button onClick={() => scrollTo('home')}>Home</button>
          <button onClick={() => scrollTo('about')}>About</button>
          <button onClick={() => scrollTo('projects')}>Projects</button>
          <button onClick={() => scrollTo('goals')}>Goals</button>
          <button onClick={() => scrollTo('contact')}>Contact</button>
        </nav>

        {/* Mobile Burger Menu Button */}
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-drawer glass"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <button onClick={() => scrollTo('home')}>Home</button>
            <button onClick={() => scrollTo('about')}>About</button>
            <button onClick={() => scrollTo('projects')}>Projects</button>
            <button onClick={() => scrollTo('goals')}>Goals</button>
            <button onClick={() => scrollTo('contact')}>Contact</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-background">
          <LineWaves
            speed={0.3}
            innerLineCount={32}
            outerLineCount={36}
            warpIntensity={1}
            rotation={-45}
            edgeFadeWidth={0}
            colorCycleSpeed={1}
            brightness={0.2}
            color1="#ffffff"
            color2="#ffffff"
            color3="#ffffff"
            enableMouseInteraction
            mouseInfluence={2}
          />
        </div>
        
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-panel">
              <h1 className="hero-broken-title" aria-label="Hello, I'm Vincent.">
                {HERO_WORDS.map((word, wIdx) => (
                  <span key={wIdx}>
                    <span className="hero-word" aria-hidden="true">
                      {word.split('').map((ch, cIdx) => (
                        <span className="hero-char" key={cIdx}>
                          {ch}
                        </span>
                      ))}
                    </span>
                    {wIdx < HERO_WORDS.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </h1>
              
              <div className="typing-container">
                <p className="hero-sub-text">
                  {HERO_SUB_CHUNKS.map((chunk, idx) => (
                    <span className="hero-sub-chunk" key={idx}>
                      {chunk.text}
                      {idx === HERO_SUB_CHUNKS.length - 1 && (
                        <span className="typing-cursor" aria-hidden="true">|</span>
                      )}
                    </span>
                  ))}
                </p>
              </div>

              <button className="cta-button" onClick={() => scrollTo('about')}>
                Learn More About Me
              </button>
            </div>

            <div className="hero-audio-shell">
              <div className="hero-audio-flip">
                <div className="hero-audio-sway">
                  <div className={`hero-audio-card glass tilt${isPlaying ? ' is-playing' : ''}`}>
                    <img 
                      src={`${import.meta.env.BASE_URL}STRUCT.jpg`} 
                      alt="Album Cover" 
                      className="audio-album-cover" 
                    />
                    <div className="audio-info">
                      <span className="audio-title">STRUCT</span>
                      <span className="audio-artist">UdieNnx</span>
                      <audio
                        ref={audioRef}
                        src={`${import.meta.env.BASE_URL}STRUCT.mp3`}
                        onEnded={() => {
                          isPlayingRef.current = false;
                          setIsPlaying(false);
                        }}
                      />
                    </div>
                    <button 
                      className="audio-play-btn" 
                      onClick={togglePlayAudio} 
                      aria-label={isPlaying ? "Pause Music" : "Play Music"}
                    >
                      {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} style={{ marginLeft: '2px' }} />}
                    </button>
                  </div>
                </div>
              </div>
              <div className="audio-prompt-msg" aria-live="polite">
                <span className="audio-prompt-dot" aria-hidden="true" />
                <span>Play for better experience</span>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-flip-stage">
              {/* LANYARD DRAG EFFECT */}
              <motion.div
                className="draggable-image-container"
                drag
                dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
                dragElastic={0.4}
                whileHover={{ scale: 1.05 }}
                whileDrag={{ scale: 1.1, cursor: "grabbing" }}
              >
                <div className="drag-hint">Drag me!</div>
                <img src={`${import.meta.env.BASE_URL}profile.jfif`} alt="Vincent Profile" className="profile-image" />
              </motion.div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll to assemble</span>
          <span className="hero-scroll-arrow">↓</span>
        </div>
      </section>

      {/* LANGUAGE CAROUSEL */}
      <div className="carousel-container">
        <Carousel label="Languages and tools" short slides={TECH_SLIDES} />
      </div>

      {/* ABOUT ME SECTION (PINNED ON DESKTOP) */}
      <section id="about" className="content-section about-pinned-section">
        <div className="section-heading-wrap">
          <h2>About Me</h2>
          <div className="section-accent-line" aria-hidden="true" />
        </div>
        <div className="card-grid three-cols">
          <div className="card glass about-card about-card--0">
            <span className="card-category">ABOUT</span>
            <FaBriefcase size={32} className="card-icon" />
            <h3>Experience</h3>
            <p>I have experience building calculator applications, developing library management systems, and creating UI/UX-focused websites.</p>
          </div>
          <div className="card glass about-card about-card--1">
            <span className="card-category">ABOUT</span>
            <FaCode size={32} className="card-icon" />
            <h3>Skills</h3>
            <p>My skills include digital drawing and sketching, as well as web and software development using HTML, CSS, JavaScript, React, TypeScript, Python, PHP, and SQL for database management.</p>
          </div>
          <div className="card glass about-card about-card--2">
            <span className="card-category">ABOUT</span>
            <FaHeart size={32} className="card-icon" />
            <h3>Passion</h3>
            <p>I am passionate about designing meaningful digital experiences and creating valuable solutions that help people and improve their everyday interactions with technology.</p>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="content-section bg-alt">
        <div className="projects-intro">
          <h2>Projects</h2>
          <p>A collection of the websites and experiments I have built while learning front-end development. Hover to pause, then drag, use the arrows or tap the dots to explore each one.</p>
        </div>
        <div className="projects-carousel-wrap">
          <Carousel
            label="Projects"
            slides={PROJECTS.map((p, i) => ({
              title: p.title,
              kicker: KICKERS[i] || 'Project',
              text: p.desc,
              bg: p.img ? `url("${p.img}")` : 'linear-gradient(135deg, #1a1a1a, #050505)',
              action: p.isAvailable
                ? <a className="mzaBtn" href={p.link} target="_blank" rel="noopener noreferrer">View Project</a>
                : <button className="mzaBtn" type="button" onClick={handleUnavailableProject}>View Project</button>
            }))}
          />
        </div>
      </section>

      {/* SCROLL-DRIVEN HORIZONTAL KINETIC STRIP */}
      <div className="kinetic-scroll-band" aria-hidden="true">
        <div className="kinetic-row kinetic-row--forward">
          {[...TECHNOLOGIES, ...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
            <span key={i} className="kinetic-word">{tech}</span>
          ))}
        </div>
        <div className="kinetic-row kinetic-row--reverse">
          {[...TECHNOLOGIES, ...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
            <span key={i} className="kinetic-word">{tech}</span>
          ))}
        </div>
      </div>

      {/* GOALS PINNED HORIZONTAL SCROLLING SECTION */}
      <section id="goals" className="content-section goals-section-wrapper goals-pinned-section">
        <div className="grid-motion-bg">
          <div className="grid-boxes-container">
            {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
              <div key={i} className="motion-grid-box">
                <span className="box-tech-text">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="goals-content-overlay">
          <div className="goals-header">
            <h2>My Goals & Next Steps</h2>
            <div className="goals-progress-wrap" aria-hidden="true">
              <span className="goals-progress-label">SCROLL HORIZONTALLY</span>
              <div className="goals-progress-track">
                <div className="goals-progress-fill" />
              </div>
            </div>
          </div>
          <div className="goals-viewport" ref={goalsViewportRef}>
            <div className="goals-horizontal-track" ref={goalsTrackRef}>
              {GOALS.map((goal, index) => (
                <div className="card glass border-card goal-h-card" key={index}>
                  <span className="goal-index">0{index + 1}</span>
                  <span className="card-category">GOAL</span>
                  <h3>{goal.title}</h3>
                  <p>{goal.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & FEEDBACK SECTION */}
      <section id="contact" className="content-section bg-alt">
        <h2>Contact & Feedback</h2>
        <div className="contact-grid">
          <div className="contact-left">
            <div className="contact-info glass">
              <p><MdEmail size={24} /> vittovincent16@gmail.com</p>
              <p><MdSmartphone size={24} /> 09128842378</p>
            </div>
            
            <form 
              className="contact-form glass" 
              action="https://formspree.io/f/xnpapzwy" 
              method="POST"
            >
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
              <textarea name="message" placeholder="Message" rows="5" required></textarea>
              <button type="submit" className="cta-button form-button">Send Message</button>
            </form>
          </div>
          
          <div className="contact-right glass">
            <h3>Connect with me</h3>
            <div className="social-grid">
              <a href="https://www.facebook.com/vincent.vitto.2024" aria-label="Facebook"><FaFacebook size={28}/></a>
              <a href="https://www.instagram.com/ykvince_nt" aria-label="Instagram"><FaInstagram size={28}/></a>
              <a href="https://www.tiktok.com/@henix_v2?_r=1&_t=ZS-98kmZJ4zFsD" aria-label="TikTok"><FaTiktok size={28}/></a>
              <a href="https://github.com/vittovincent16-oss/HeniXv2" aria-label="GitHub"><FaGithub size={28}/></a>
              <a href="https://m.me/vincent.vitto.2024" aria-label="Messenger"><FaFacebookMessenger size={28}/></a>
              <a href="mailto:vittovincent16@gmail.com" aria-label="Gmail"><SiGmail size={28}/></a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="carousel-track right-to-left footer-carousel">
          <div className="carousel-content">
            {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
              <span key={i} className="carousel-item">{tech}</span>
            ))}
          </div>
        </div>
        
        <div className="footer-content">
          <nav className="footer-links">
            <button onClick={() => scrollTo('home')}>Home</button>
            <button onClick={() => scrollTo('about')}>About</button>
            <button onClick={() => scrollTo('projects')}>Projects</button>
            <button onClick={() => scrollTo('goals')}>Goals</button>
            <button onClick={() => scrollTo('contact')}>Contact</button>
          </nav>
          
          <div className="footer-socials">
             <a href="https://www.facebook.com/vincent.vitto.2024"><FaFacebook size={24}/></a>
             <a href="https://www.instagram.com/ykvince_nt"><FaInstagram size={24}/></a>
             <a href="https://github.com/vittovincent16-oss/HeniXv2"><FaGithub size={24}/></a>
             <a href="mailto:vittovincent16@gmail.com"><SiGmail size={24}/></a>
          </div>

          <p className="footer-quote">
            "Keep learning, keep creating, and let every project reflect how far you've grown."
          </p>
          <p className="copyright">Jhon Vincent Vitto - A man that creates Value.</p>
        </div>
      </footer>
    </div>
  );
}
