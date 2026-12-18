import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  FaFacebook, FaInstagram, FaTiktok, FaGithub,
  FaFacebookMessenger, FaBriefcase, FaCode, FaHeart,
  FaPlay, FaPause, FaTrophy
} from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { MdEmail, MdSmartphone, MdMenu, MdClose } from 'react-icons/md';
import LineWaves from './LineWaves';
import Carousel from './Carousel';
import StarOrbField from './StarOrbField';
import ShootingStars from './ShootingStars';
import 'lenis/dist/lenis.css';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'me', label: 'Me' },
  { id: 'goals', label: 'Goals' },
  { id: 'contact', label: 'Contact' },
];

const TECHNOLOGIES = ['Python', 'React', 'Java', 'C', 'C#', 'HTML', 'CSS', 'JavaScript', 'PHP', 'SQL', 'TypeScript'];

const PROJECTS = [
  {
    title: 'First Portfolio',
    img: `${BASE}firstportfolio.png`,
    desc: 'My first personal portfolio website, built using HTML, CSS, and JavaScript. This project helped me develop my foundation in front-end web development and responsive website design.',
    link: 'https://vittovincent16-oss.github.io/HeniXv2/',
    isAvailable: true,
  },
  {
    title: 'Second Portfolio',
    img: `${BASE}secondportfolio.jfif`,
    desc: 'My second portfolio website, created to improve my design, development, and user interface skills while exploring more modern layouts and interactions.',
    link: '',
    isAvailable: true,
  },
  {
    title: 'Website Project',
    img: `${BASE}sociaa.jfif`,
    desc: 'Another website project showcasing a wider range of my skills, creativity, and growth as a developer through modern design and web development.',
    link: '#',
    isAvailable: false,
  },
  {
    title: 'HenixType',
    img: `${BASE}HenixType.png`,
    desc: 'HenixType is like a game, but it helps develop typing skills. It is designed to help IT students and beginners improve their typing speed, accuracy, and overall typing skills.',
    link: 'https://vittovincent16-oss.github.io/HenixType/',
    isAvailable: true,
  },
];

const KICKERS = ['HTML · CSS · JavaScript', 'Design & interaction', 'Web development', 'Try Now!'];

const ACHIEVEMENTS = [
  {
    num: '01',
    tag: '1ST PLACE',
    title: 'First Place in Website Development',
    desc: 'Winning first place in a website development competition for creating a system that supports vendors and small businesses.',
    img: `${BASE}1stplace.jfif`,
  },
  {
    num: '02',
    tag: '2ND PLACE',
    title: 'Second Place in Website Development',
    desc: 'Securing second place in a website development competition for creating an environmental blog.',
    img: `${BASE}2ndplace.jfif`,
  },
  {
    num: '03',
    tag: 'DESIGN',
    title: 'Second Place in Logo Design',
    desc: 'Securing second place again by designing a logo for our senior high school strand.',
    img: `${BASE}2ndplacelogo.jfif`,
  },
  {
    num: '04',
    tag: 'HONORS',
    title: 'Academic Honors',
    desc: 'Consistently achieving academic honors every quarter throughout senior high school.',
    img: `${BASE}honors.jfif`,
  },
];

// 6 standing images arranged in 3 layers (2 per layer: Left & Right) for the 3D "Me" corridor.
// Replace me-2.svg .. me-6.svg (or profile.jfif) with your own photos inside /public!
const ME_LAYERS = [
  {
    layerLabel: '01',
    left: { num: '01', caption: 'My Favorite Profile', img: `${BASE}profile.jfif` },
    right: { num: '02', caption: 'My Favorite Mirror Shot', img: `${BASE}favorite.jfif` },
  },
  {
    layerLabel: '02',
    left: { num: '03', caption: 'First Back Picture', img: `${BASE}firstback.jfif` },
    right: { num: '04', caption: 'Second Back Picture', img: `${BASE}secondback.jfif` },
  },
  {
    layerLabel: '03',
    left: { num: '05', caption: 'Whole Mirror of Me', img: `${BASE}stand1.jfif` },
    right: { num: '06', caption: 'Whole Mirror of Me', img: `${BASE}stand2.jfif` },
  },
];

// Profile puzzle: the portrait is sliced into a GRID x GRID set of pieces that start
// scattered all over the first look and snap together into the profile as you scroll.
const PUZZLE_GRID = 5;
const seededRand = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};
const PROFILE_PIECES = Array.from({ length: PUZZLE_GRID * PUZZLE_GRID }, (_, i) => {
  const row = Math.floor(i / PUZZLE_GRID);
  const col = i % PUZZLE_GRID;
  // Push pieces outward from the center so they spread around the whole screen
  const angle = seededRand(i + 1) * Math.PI * 2;
  const dist = 0.35 + seededRand(i + 101) * 0.65;
  return {
    row,
    col,
    sx: Math.cos(angle) * dist, // fraction of viewport width
    sy: Math.sin(angle) * dist, // fraction of viewport height
    rot: (seededRand(i + 201) - 0.5) * 300,
    rotX: (seededRand(i + 301) - 0.5) * 140,
    rotY: (seededRand(i + 401) - 0.5) * 140,
    scale: 0.55 + seededRand(i + 501) * 0.85,
    z: (seededRand(i + 601) - 0.5) * 400,
  };
});

const HERO_WORDS = ['Hello,', "I'm", 'Vincent.'];

const HERO_SUB_CHUNKS = [
  'I am a college student',
  'passionate about learning new things,',
  'exploring the world of technology,',
  'and continuously creating meaningful',
  'digital experiences for the web.',
];

const GOALS = [
  {
    title: 'Build CodeNest',
    desc: 'My first major goal is to build a large project with my friends called CodeNest. The platform aims to create value for learners by helping beginners and aspiring developers learn different programming languages and improve their technical skills.',
  },
  {
    title: 'Share and Create',
    desc: 'I want to share more of my projects, publish my work, create useful tutorials, and continue building content that can help other learners and developers.',
  },
  {
    title: 'Build Better Products',
    desc: 'My goal is to build polished applications and create clean, accessible, and meaningful digital products with memorable and engaging user interactions.',
  },
];

const TECH_SLIDES = TECHNOLOGIES.map((title) => ({ title }));

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [activeMeLayer, setActiveMeLayer] = useState(1);

  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const navbarRef = useRef(null);
  const lenisRef = useRef(null);
  const goalsViewportRef = useRef(null);
  const goalsTrackRef = useRef(null);
  const audioDockRef = useRef(null);
  const heroAudioAnchorRef = useRef(null);
  const heroLayerRef = useRef(null);
  const heroLayerInnerRef = useRef(null);
  const heroTitleShiftRef = useRef(null);

  // Live animation refs driven by GSAP ScrollTrigger
  const waveIntensityRef = useRef(1);
  const aboutOrbProgressRef = useRef(0);
  const heroWaveCharRefs = useRef([]);

  // Close mobile menu on Escape key or resize above mobile breakpoint
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 850) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Glass cursor light + 3D tilt (event delegation for every .glass element)
  useEffect(() => {
    const move = (e) => {
      const g = e.target.closest?.('.glass');
      if (!g) return;
      const r = g.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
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

  // Continuous Large-Small Wave Font loop for "Hello, I'm Vincent."
  // Driven smoothly to 0 as user scrolls into the Hero reveal!
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const animateWave = (now) => {
      rafId = requestAnimationFrame(animateWave);
      const t = now * 0.001;
      const intensity = waveIntensityRef.current;
      const chars = heroWaveCharRefs.current;
      for (let i = 0; i < chars.length; i++) {
        const el = chars[i];
        if (!el) continue;
        if (intensity <= 0.002) {
          if (el.dataset.waving !== '0') {
            el.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
            el.dataset.waving = '0';
          }
          continue;
        }
        el.dataset.waving = '1';
        const phase = t * 3.1 - i * 0.56;
        const waveSin = Math.sin(phase);
        const waveCos = Math.cos(phase * 0.65);
        // Large-to-small dynamic scale + rhythmic vertical wave + subtle tilt
        const scale = 1 + waveSin * 0.28 * intensity;
        const y = waveSin * -14 * intensity;
        const rot = waveCos * 5 * intensity;
        el.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }
    };
    rafId = requestAnimationFrame(animateWave);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Lenis Smooth Scroll + GSAP ScrollTrigger Choreography
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      waveIntensityRef.current = 0;
      aboutOrbProgressRef.current = 0.5;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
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
      // 1. Global Scroll Progress Bar & Floating Navbar State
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

      // Helper coordinates for the Floating 3D Audio Dock (Hero -> Projects Right -> Footer Right)
      const getDockDims = () => {
        const el = audioDockRef.current;
        if (!el) return { w: 300, h: 92 };
        const w = el.offsetWidth || (window.innerWidth <= 850 ? 250 : 320);
        const h = el.offsetHeight || 96;
        return { w, h };
      };

      const getHeroDockPos = () => {
        const { w, h } = getDockDims();
        const isMobile = window.innerWidth <= 850;
        const anchor = heroAudioAnchorRef.current;
        if (anchor && !isMobile) {
          const r = anchor.getBoundingClientRect();
          if (r.width > 0 && r.top > 80 && r.top < window.innerHeight - 60) {
            return { x: r.left, y: Math.min(r.top, window.innerHeight - h - 22) };
          }
        }
        if (isMobile) {
          return {
            x: Math.max(12, (window.innerWidth - w) / 2),
            y: Math.max(88, window.innerHeight - h - 22),
          };
        }
        return {
          x: Math.max(24, window.innerWidth * 0.055),
          y: Math.min(window.innerHeight * 0.65, window.innerHeight - h - 32),
        };
      };

      const getProjectsRightPos = () => {
        const { w, h } = getDockDims();
        const isMobile = window.innerWidth <= 850;
        if (isMobile) {
          return {
            x: Math.max(10, window.innerWidth - w - 12),
            y: Math.max(84, window.innerHeight - h - 16),
          };
        }
        return {
          x: Math.max(16, window.innerWidth - w - 28),
          y: 96,
        };
      };

      const getFooterRightPos = () => {
        const { w, h } = getDockDims();
        const isMobile = window.innerWidth <= 850;
        return {
          x: Math.max(10, window.innerWidth - w - (isMobile ? 14 : 32)),
          y: Math.max(92, window.innerHeight - h - (isMobile ? 18 : 30)),
        };
      };

      // Continuous subtle 3D idle sway on inner audio wrapper (independent of outer scroll flight!)
      gsap.timeline({ repeat: -1, yoyo: true })
        .fromTo(
          '.hero-audio-sway',
          { rotationX: 7, rotationY: -10, rotationZ: -1.2, transformPerspective: 800 },
          {
            rotationX: 7,
            rotationY: 10,
            rotationZ: 1.2,
            transformPerspective: 800,
            duration: 2.8,
            ease: 'sine.inOut',
          }
        );

      // Initialize audio dock hidden at Hero anchor
      const initPos = getHeroDockPos();
      gsap.set('.floating-audio-dock', {
        x: initPos.x,
        y: initPos.y,
        autoAlpha: 0,
        rotationY: -360,
        rotationX: 24,
        rotationZ: -10,
        scale: 0.34,
        transformPerspective: 1000,
      });

      // 2. UNIFIED PINNED TWO-LAYER STAGE: HERO FIRST LOOK -> LAYERED ABOUT ME + STAR ORB EXPANSION
      // Dynamically computes the exact offset & big scale to dead-center "Hello, I'm Vincent."
      // inside #home regardless of scroll position or screen size, then returns to normal on scroll.
      const getHeroTitleSplashTransform = () => {
        const stage = heroLayerRef.current;
        const inner = heroLayerInnerRef.current;
        const el = heroTitleShiftRef.current;
        if (!stage || !el) return { x: 0, y: 0, scale: 1.55 };

        const prevInnerTransform = inner ? inner.style.transform : '';
        const prevElTransform = el.style.transform;
        if (inner) inner.style.transform = 'none';
        el.style.transform = 'none';

        const stageRect = stage.getBoundingClientRect();
        const r = el.getBoundingClientRect();

        el.style.transform = prevElTransform;
        if (inner) inner.style.transform = prevInnerTransform;

        const stageW = stageRect.width || window.innerWidth;
        const stageH = stageRect.height || window.innerHeight;
        const localCx = r.left - stageRect.left + r.width * 0.5;
        const localCy = r.top - stageRect.top + r.height * 0.5;

        const desiredScale = stageW > 850 ? 1.68 : 1.38;
        const maxWidthScale = r.width > 0 ? (stageW * 0.84) / r.width : desiredScale;
        const maxHeightScale = r.height > 0 ? (stageH * 0.42) / r.height : desiredScale;
        const scale = Math.max(1.2, Math.min(desiredScale, maxWidthScale, maxHeightScale));

        return {
          x: stageW * 0.5 - localCx,
          y: stageH * 0.5 - localCy,
          scale,
        };
      };

      gsap.set('.hero-sub-wrap', { autoAlpha: 0, y: 36 });
      gsap.set('.hero-sub-chunk', { opacity: 0, y: 24, filter: 'blur(4px)' });
      // Profile is visible from the first look — but as scattered puzzle pieces
      gsap.set('.hero-flip-stage', { autoAlpha: 1, transformPerspective: 1000 });
      gsap.set('.profile-image', { autoAlpha: 0 });
      const puzzlePieces = gsap.utils.toArray('.profile-piece');
      gsap.set('#about', { yPercent: 100 });

      const heroAboutTl = gsap.timeline({
        scrollTrigger: {
          id: 'hero-about-stage',
          trigger: '#hero-about-stage',
          start: 'top top',
          end: '+=2900',
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            // Wave intensity: full wave (1) at scroll=0, calms smoothly to 0 by p = 0.28
            waveIntensityRef.current = Math.max(0, Math.min(1, 1 - p / 0.28));
            // About Star-Orb widening: stays in connected circles (0) until About finishes rising (p = 0.68),
            // then separates & widens across the full viewport while keeping all lines connected (p = 0.68 -> 0.98)
            const orbP = Math.max(0, Math.min(1, (p - 0.68) / 0.3));
            aboutOrbProgressRef.current = orbP;
          },
        },
      });

      // Phase 1 (0.00 -> 0.36): Centered big wave title glides to normal hero position & size,
      // calm wave, reveal subtitle, 3D-flip profile & audio
      heroAboutTl
        .fromTo(
          '.hero-title-shift',
          {
            x: () => getHeroTitleSplashTransform().x,
            y: () => getHeroTitleSplashTransform().y,
            scale: () => getHeroTitleSplashTransform().scale,
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: 'power2.out',
          },
          0
        )
        .to(
          '.hero-sub-wrap',
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.22,
            ease: 'power2.out',
          },
          0.1
        )
        .to(
          '.hero-sub-chunk',
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            stagger: 0.03,
            duration: 0.18,
            ease: 'power2.out',
          },
          0.12
        )
        // Puzzle pieces fly in from all around the screen and lock into the profile
        .fromTo(
          puzzlePieces,
          {
            x: (i) => PROFILE_PIECES[i].sx * window.innerWidth,
            y: (i) => PROFILE_PIECES[i].sy * window.innerHeight,
            z: (i) => PROFILE_PIECES[i].z,
            rotation: (i) => PROFILE_PIECES[i].rot,
            rotationX: (i) => PROFILE_PIECES[i].rotX,
            rotationY: (i) => PROFILE_PIECES[i].rotY,
            scale: (i) => PROFILE_PIECES[i].scale,
            opacity: 0.85,
          },
          {
            x: 0,
            y: 0,
            z: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: 'power3.out',
            stagger: { each: 0.004, from: 'random' },
          },
          0
        )
        // Once assembled, the seamless photo (with frame & shadow) takes over
        .to('.profile-image', { autoAlpha: 1, duration: 0.05, ease: 'none' }, 0.38)
        .to(
          '.floating-audio-dock',
          {
            x: () => getHeroDockPos().x,
            y: () => getHeroDockPos().y,
            autoAlpha: 1,
            rotationY: 0,
            rotationX: 0,
            rotationZ: 0,
            scale: 1,
            duration: 0.28,
            ease: 'power2.out',
          },
          0.14
        )
        .to(
          '.hero-background',
          { y: 28, scale: 1.07, duration: 0.48, ease: 'none' },
          0
        )

        // Phase 2 (0.48 -> 0.68): First look fades completely away while full-bleed Layer 2 (#about) covers 100% of screen
        .to(
          '.hero-layer-inner',
          {
            scale: 0.91,
            autoAlpha: 0,
            filter: 'blur(6px)',
            duration: 0.18,
            ease: 'power2.inOut',
          },
          0.48
        )
        .to(
          '.hero-background',
          {
            autoAlpha: 0,
            duration: 0.18,
            ease: 'power2.inOut',
          },
          0.5
        )
        .to(
          '#about',
          {
            yPercent: 0,
            duration: 0.22,
            ease: 'power2.inOut',
          },
          0.48
        )
        // Label so navbar "About" button scrolls right into the About layer
        .addLabel('aboutLayer', 0.72)

        // Phase 3 (0.68 -> 1.00): Orbs explode via onUpdate + About Me heading & 3 cards choreograph in 3D!
        .fromTo(
          '#about .section-eyebrow',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.1, ease: 'power2.out' },
          0.66
        )
        .fromTo(
          '#about .section-heading-wrap h2',
          { y: 36, scale: 1.12, opacity: 0.15 },
          { y: 0, scale: 1, opacity: 1, duration: 0.12, ease: 'power2.out' },
          0.67
        )
        .fromTo(
          '#about .section-accent-line',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.1, ease: 'power2.out' },
          0.7
        )
        .fromTo(
          '.about-card--0',
          { y: 80, x: -35, rotateX: -14, rotateZ: -3, opacity: 0 },
          { y: 0, x: 0, rotateX: 0, rotateZ: 0, opacity: 1, duration: 0.14, ease: 'power2.out' },
          0.73
        )
        .fromTo(
          '.about-card--1',
          { y: 95, scale: 0.88, rotateY: 14, opacity: 0 },
          { y: 0, scale: 1, rotateY: 0, opacity: 1, duration: 0.14, ease: 'power2.out' },
          0.79
        )
        .fromTo(
          '.about-card--2',
          { y: 80, x: 35, rotateX: -14, rotateZ: 3, opacity: 0 },
          { y: 0, x: 0, rotateX: 0, rotateZ: 0, opacity: 1, duration: 0.14, ease: 'power2.out' },
          0.85
        );

      // 3. AUDIO DOCK 3D FLIGHT -> STOPS AT PROJECTS RIGHT POSITION
      gsap.fromTo(
        '.floating-audio-dock',
        {
          x: () => getHeroDockPos().x,
          y: () => getHeroDockPos().y,
          rotationY: 0,
          rotationX: 0,
          rotationZ: 0,
          scale: 1,
        },
        {
          x: () => getProjectsRightPos().x,
          y: () => getProjectsRightPos().y,
          rotationY: 360,
          rotationX: 0,
          rotationZ: 0,
          scale: 0.92,
          ease: 'power2.inOut',
          immediateRender: false,
          scrollTrigger: {
            trigger: '#achievements',
            start: 'top 90%',
            endTrigger: '#projects',
            end: 'top 25%',
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        }
      );

      // 4. AUDIO DOCK 3D FLIGHT -> FOOTER RIGHT POSITION WHEN USER REACHES FOOTER
      gsap.fromTo(
        '.floating-audio-dock',
        {
          x: () => getProjectsRightPos().x,
          y: () => getProjectsRightPos().y,
          rotationY: 360,
          rotationX: 0,
          rotationZ: 0,
          scale: 0.92,
        },
        {
          x: () => getFooterRightPos().x,
          y: () => getFooterRightPos().y,
          rotationY: 720,
          rotationX: 0,
          rotationZ: 0,
          scale: 0.96,
          ease: 'power2.inOut',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.footer',
            start: 'top 95%',
            end: 'bottom bottom',
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        }
      );

      // 5. Language Carousel Reveal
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

      // 6. Achievements Section Staggered 3D Scroll Reveal
      gsap.fromTo(
        '#achievements .section-heading-wrap',
        { y: 48, opacity: 0.1 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#achievements',
            start: 'top 88%',
            end: 'top 50%',
            scrub: 0.8,
          },
        }
      );
      gsap.utils.toArray('.achievement-card').forEach((card, i) => {
        const fromX = i % 2 === 0 ? -42 : 42;
        gsap.fromTo(
          card,
          { x: fromX, y: 65, rotateX: 12, scale: 0.93, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 56%',
              scrub: 0.8,
            },
          }
        );
      });

      // 7. Projects Section Reveal
      gsap.fromTo(
        '.projects-intro',
        { y: 48, scale: 0.94, opacity: 0.1 },
        {
          y: 0,
          scale: 1,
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
        '.projects-carousel-wrap',
        { y: 72, scale: 0.92, rotateX: 6, opacity: 0.15 },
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

      // 8. Kinetic Horizontal Typography Strip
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

      // 9. "ME" 3D CORRIDOR SECTION (Running Forward Layer by Layer through 6 Standing Photos + Guiding Lamps)
      const meLayers = gsap.utils.toArray('.me-layer');
      const meLamps = gsap.utils.toArray('.me-lamp-pair');

      if (meLayers.length === 3) {
        // Initial depth placement: Layer 0 front, Layer 1 mid-depth, Layer 2 far-depth
        gsap.set(meLayers[0], { z: 0, scale: 1, opacity: 1, filter: 'blur(0px)' });
        gsap.set(meLayers[1], { z: -780, scale: 0.54, opacity: 0.42, filter: 'blur(2px)' });
        gsap.set(meLayers[2], { z: -1520, scale: 0.28, opacity: 0.14, filter: 'blur(4px)' });

        const meTl = gsap.timeline({
          scrollTrigger: {
            id: 'me-corridor',
            trigger: '#me',
            start: 'top top',
            end: '+=2400',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              const nextLayer = p < 0.34 ? 1 : p < 0.72 ? 2 : 3;
              setActiveMeLayer((prev) => (prev === nextLayer ? prev : nextLayer));
            },
          },
        });

        // Step A (0 -> 0.5): Run past Layer 0 -> Layer 1 arrives in full sharp focus -> Layer 2 approaches mid-depth
        meTl
          .to(
            meLayers[0],
            { z: 540, scale: 1.48, opacity: 0, filter: 'blur(3px)', duration: 0.45, ease: 'power1.in' },
            0
          )
          .to(
            meLayers[0].querySelector('.me-stand-card--left'),
            { xPercent: -48, rotateY: 32, duration: 0.45, ease: 'power1.in' },
            0
          )
          .to(
            meLayers[0].querySelector('.me-stand-card--right'),
            { xPercent: 48, rotateY: -32, duration: 0.45, ease: 'power1.in' },
            0
          )
          .to(
            meLayers[1],
            { z: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power2.out' },
            0
          )
          .to(
            meLayers[2],
            { z: -780, scale: 0.54, opacity: 0.42, filter: 'blur(2px)', duration: 0.5, ease: 'none' },
            0
          )
          // Step B (0.5 -> 1.0): Run past Layer 1 -> Layer 2 arrives in full sharp focus!
          .to(
            meLayers[1],
            { z: 540, scale: 1.48, opacity: 0, filter: 'blur(3px)', duration: 0.45, ease: 'power1.in' },
            0.5
          )
          .to(
            meLayers[1].querySelector('.me-stand-card--left'),
            { xPercent: -48, rotateY: 32, duration: 0.45, ease: 'power1.in' },
            0.5
          )
          .to(
            meLayers[1].querySelector('.me-stand-card--right'),
            { xPercent: 48, rotateY: -32, duration: 0.45, ease: 'power1.in' },
            0.5
          )
          .to(
            meLayers[2],
            { z: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power2.out' },
            0.5
          )
          // Floor perspective lines rush forward under your feet
          .to(
            '.me-corridor-floor-grid',
            { backgroundPositionY: '608px', duration: 1, ease: 'none' },
            0
          );

        // Guiding lamps rush forward in 3D depth in sync with your running motion
        meLamps.forEach((lamp, i) => {
          const baseZ = -i * 340;
          gsap.set(lamp, { z: baseZ });
          meTl.to(
            lamp,
            { z: baseZ + 620, duration: 1, ease: 'none' },
            0
          );
        });
      }

      // 10. Goals Pinned Horizontal Scrolling Section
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

      // 11. Contact & Feedback Section Animations
      gsap.fromTo(
        '#contact .section-heading-wrap',
        { y: 45, opacity: 0.1 },
        {
          y: 0,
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
        { x: -60, rotateZ: -2, opacity: 0 },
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
        { y: 65, scale: 0.94, opacity: 0 },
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
        { x: 60, rotateZ: 2, opacity: 0 },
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

      // 12. Footer Reveal
      gsap.fromTo(
        '.footer-links button, .footer-socials a, .footer-quote, .copyright',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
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

    let isUnmounted = false;
    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready?.then(() => {
      if (!isUnmounted) ScrollTrigger.refresh();
    });

    return () => {
      isUnmounted = true;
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
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
      // Twin "Play for better experience" is ONLY removed once the user plays the audio!
      if (!hasPlayed) setHasPlayed(true);
    }
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const go = (target) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.25 });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (id === 'home') {
      go(0);
      return;
    }

    // Layered #about lives inside the pinned #hero-about-stage timeline
    if (id === 'about') {
      const st = ScrollTrigger.getById('hero-about-stage');
      if (st) {
        const targetY = st.start + (st.end - st.start) * 0.92;
        go(targetY);
        return;
      }
    }

    const element = document.getElementById(id);
    if (!element) return;
    go(element);
  };

  const handleUnavailableProject = () => {
    alert('Sorry! This project is not available yet.');
  };

  let charCounter = 0;

  return (
    <div className="portfolio-container" ref={containerRef}>
      <div className="scroll-progress-bar" aria-hidden="true" />

      {/* HEADER / NAVIGATION */}
      <header className="navbar glass" ref={navbarRef}>
        <div className="nav-logo" onClick={() => scrollTo('home')}>
          Vincent.
        </div>

        {/* Desktop Links */}
        <nav className="nav-links desktop-only" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} type="button" onClick={() => scrollTo(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Burger Menu Button */}
        <button
          type="button"
          className={`mobile-menu-btn${mobileMenuOpen ? ' is-open' : ''}`}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileMenuOpen ? <MdClose size={26} /> : <MdMenu size={26} />}
        </button>
      </header>

      {/* Mobile Drawer Backdrop + Menu (Fixed high z-index above all 3D layers & carousels) */}
      <div
        className={`mobile-drawer-backdrop${mobileMenuOpen ? ' is-open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
      />
      <nav
        id="mobile-nav-drawer"
        className={`mobile-drawer${mobileMenuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
      >
        {NAV_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className="mobile-drawer-link"
            onClick={() => scrollTo(item.id)}
            tabIndex={mobileMenuOpen ? 0 : -1}
          >
            <span className="mobile-drawer-num">0{idx + 1}</span>
            <span className="mobile-drawer-text">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* FLOATING 3D AUDIO DOCK (Hero Scroll Reveal -> Stops at Projects Right -> 3D Animates to Footer Right) */}
      <div className="floating-audio-dock" ref={audioDockRef}>
        <div className="hero-audio-sway">
          <div className="audio-twin-cluster">
            {/* Twin "Play for better experience" badge stuck directly onto the audio card — removed ONLY after user plays! */}
            {!hasPlayed && (
              <div className="audio-twin-badge" aria-live="polite">
                <span className="audio-prompt-dot" aria-hidden="true" />
                <span>Play for better experience</span>
              </div>
            )}
            <div className={`hero-audio-card glass tilt${isPlaying ? ' is-playing' : ''}`}>
              <img
                src={`${BASE}STRUCT.jpg`}
                alt="Album Cover"
                className="audio-album-cover"
              />
              <div className="audio-info">
                <span className="audio-title">STRUCT</span>
                <span className="audio-artist">UdieNnx</span>
                <audio
                  ref={audioRef}
                  src={`${BASE}STRUCT.mp3`}
                  onEnded={() => setIsPlaying(false)}
                />
              </div>
              <button
                type="button"
                className="audio-play-btn"
                onClick={togglePlayAudio}
                aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
              >
                {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} style={{ marginLeft: '2px' }} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* UNIFIED LAYERED STAGE: LAYER 1 (HERO FIRST LOOK) -> LAYER 2 (ABOUT ME + EXPLODING STAR ORBS) */}
      <div id="hero-about-stage" className="hero-about-stage">
        {/* LAYER 1: HERO SECTION */}
        <section id="home" className="hero-section hero-layer" ref={heroLayerRef}>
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

          <div className="hero-layer-inner" ref={heroLayerInnerRef}>
            <div className="hero-content">
              <div className="hero-left">
                <div className="hero-panel">
                  <div className="hero-title-shift" ref={heroTitleShiftRef}>
                    <h1 className="hero-wave-title" aria-label="Hello, I'm Vincent.">
                      {HERO_WORDS.map((word, wIdx) => (
                        <span key={wIdx}>
                          <span className="hero-word" aria-hidden="true">
                            {word.split('').map((ch, cIdx) => {
                              const flatIdx = charCounter++;
                              return (
                                <span
                                  className="hero-char"
                                  key={cIdx}
                                  ref={(el) => {
                                    heroWaveCharRefs.current[flatIdx] = el;
                                  }}
                                >
                                  {ch}
                                </span>
                              );
                            })}
                          </span>
                          {wIdx < HERO_WORDS.length - 1 ? ' ' : ''}
                        </span>
                      ))}
                    </h1>
                  </div>

                  {/* Hidden at scroll=0; reveals smoothly on scroll */}
                  <div className="typing-container hero-sub-wrap">
                    <p className="hero-sub-text">
                      {HERO_SUB_CHUNKS.map((text, idx) => (
                        <span className="hero-sub-chunk" key={idx}>
                          {text}
                          {idx === HERO_SUB_CHUNKS.length - 1 && (
                            <span className="typing-cursor" aria-hidden="true">
                              |
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>

                  {/* Invisible layout slot marking where the Floating 3D Audio Dock enters in Hero */}
                  <div className="hero-audio-anchor" ref={heroAudioAnchorRef} aria-hidden="true" />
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
                    whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
                  >
                    <div className="drag-hint">Drag me!</div>
                    <div className="profile-puzzle" aria-hidden="true">
                      {PROFILE_PIECES.map((p, i) => (
                        <span
                          key={i}
                          className="profile-piece"
                          style={{
                            left: `${(p.col * 100) / PUZZLE_GRID}%`,
                            top: `${(p.row * 100) / PUZZLE_GRID}%`,
                            width: `${100 / PUZZLE_GRID}%`,
                            height: `${100 / PUZZLE_GRID}%`,
                            backgroundImage: `url(${BASE}profile.jfif)`,
                            backgroundSize: `${PUZZLE_GRID * 100}% ${PUZZLE_GRID * 100}%`,
                            backgroundPosition: `${(p.col * 100) / (PUZZLE_GRID - 1)}% ${(p.row * 100) / (PUZZLE_GRID - 1)}%`,
                          }}
                        />
                      ))}
                    </div>
                    <img
                      src={`${BASE}profile.jfif`}
                      alt="Vincent Profile"
                      className="profile-image"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LAYER 2: ABOUT ME SECTION (Full-bleed edge-to-edge over First Look + Sand-Grain Connected Orbs) */}
        <section id="about" className="about-layer">
          <div className="about-orb-bg">
            <StarOrbField progressRef={aboutOrbProgressRef} />
          </div>

          <div className="about-layer-content">
            <div className="section-heading-wrap">
              <span className="section-eyebrow">WHO I AM</span>
              <h2 className="section-title">About Me</h2>
              <div className="section-accent-line" aria-hidden="true">
                <span className="section-accent-node" />
              </div>
            </div>

            <div className="card-grid three-cols">
              <div className="card glass about-card about-card--0">
                <span className="card-category">ABOUT · 01</span>
                <FaBriefcase size={30} className="card-icon" />
                <h3>Experience</h3>
                <p>
                  I have experience building calculator applications, developing library management
                  systems, and creating UI/UX-focused websites.
                </p>
              </div>
              <div className="card glass about-card about-card--1">
                <span className="card-category">ABOUT · 02</span>
                <FaCode size={30} className="card-icon" />
                <h3>Skills</h3>
                <p>
                  My skills include digital drawing and sketching, as well as web and software
                  development using HTML, CSS, JavaScript, React, TypeScript, Python, PHP, and SQL
                  for database management.
                </p>
              </div>
              <div className="card glass about-card about-card--2">
                <span className="card-category">ABOUT · 03</span>
                <FaHeart size={30} className="card-icon" />
                <h3>Passion</h3>
                <p>
                  I am passionate about designing meaningful digital experiences and creating
                  valuable solutions that help people and improve their everyday interactions with
                  technology.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* LANGUAGE CAROUSEL */}
      <div className="carousel-container">
        <Carousel label="Languages and tools" short slides={TECH_SLIDES} />
      </div>

      {/* ACHIEVEMENTS SECTION */}
      <section id="achievements" className="content-section achievements-section">
        <div className="section-heading-wrap">
          <span className="section-eyebrow">
            <FaTrophy size={11} /> MILESTONES &amp; RECOGNITION
          </span>
          <h2 className="section-title">Achievements</h2>
          <div className="section-accent-line" aria-hidden="true">
            <span className="section-accent-node" />
          </div>
          <p className="section-subtitle">
            My Achievements And Awards in Website Competitions
          </p>
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item) => (
            <article className="achievement-card glass" key={item.num}>
              <div className="achievement-media">
                <img
                  src={item.img}
                  alt={item.title}
                  className="achievement-img"
                  loading="lazy"
                />
                <span className="achievement-num">{item.num}</span>
                <span className="achievement-tag">{item.tag}</span>
              </div>
              <div className="achievement-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION (With Subtle LineWaves Backdrop + Right Audio Rest Position) */}
      <section id="projects" className="content-section bg-alt projects-section">
        <div className="projects-waves-bg" aria-hidden="true">
          <LineWaves
            speed={0.22}
            innerLineCount={24}
            outerLineCount={28}
            warpIntensity={0.85}
            rotation={28}
            edgeFadeWidth={0.25}
            colorCycleSpeed={0.8}
            brightness={0.13}
            color1="#ffffff"
            color2="#e5e5e5"
            color3="#a3a3a3"
            enableMouseInteraction={false}
          />
        </div>

        <div className="projects-inner">
          <div className="projects-intro section-heading-wrap">
            <span className="section-eyebrow">SELECTED WORK</span>
            <h2 className="section-title">Projects</h2>
            <div className="section-accent-line" aria-hidden="true">
              <span className="section-accent-node" />
            </div>
            <p className="section-subtitle">
              A collection of the websites and experiments I have built while learning front-end
              development. Hover to pause, then drag, swipe, use the arrows or tap the dots to
              explore each one.
            </p>
          </div>

          <div className="projects-carousel-wrap">
            <Carousel
              label="Projects"
              slides={PROJECTS.map((p, i) => ({
                title: p.title,
                kicker: KICKERS[i] || 'Project',
                text: p.desc,
                img: p.img,
                bg: p.img ? `url("${p.img}")` : 'linear-gradient(135deg, #1a1a1a, #050505)',
                action: p.isAvailable ? (
                  <a
                    className="mzaBtn"
                    href={p.link || '#projects'}
                    target={p.link ? '_blank' : undefined}
                    rel={p.link ? 'noopener noreferrer' : undefined}
                  >
                    View Project
                  </a>
                ) : (
                  <button className="mzaBtn" type="button" onClick={handleUnavailableProject}>
                    View Project
                  </button>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      {/* SCROLL-DRIVEN HORIZONTAL KINETIC STRIP */}
      <div className="kinetic-scroll-band" aria-hidden="true">
        <div className="kinetic-row kinetic-row--forward">
          {[...TECHNOLOGIES, ...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
            <span key={i} className="kinetic-word">
              {tech}
            </span>
          ))}
        </div>
        <div className="kinetic-row kinetic-row--reverse">
          {[...TECHNOLOGIES, ...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
            <span key={i} className="kinetic-word">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* NEW "ME" SECTION: 3D FORWARD-RUNNING CORRIDOR WITH 6 STANDING PHOTOS + FLOOR SHADOWS + GUIDING LAMPS */}
      <section id="me" className="me-corridor-section">
        <div className="me-header">
          <div className="section-heading-wrap me-heading-wrap">
            <span className="section-eyebrow">3D GALLERY WALKTHROUGH</span>
            <h2 className="section-title">Me</h2>
            <div className="section-accent-line" aria-hidden="true">
              <span className="section-accent-node" />
            </div>
          </div>
          <div className="me-layer-hud" aria-live="polite">
            <span>LAYER 0{activeMeLayer} / 03</span>
            <span className="me-hud-sep">·</span>
            <span>SCROLL TO STEP INSIDE</span>
          </div>
        </div>

        <div className="me-corridor-viewport">
          {/* Atmospheric vanishing-point tunnel glow */}
          <div className="me-vanishing-glow" aria-hidden="true" />

          {/* Perspective gallery floor with crisp architectural guiding lines */}
          <div className="me-corridor-floor" aria-hidden="true">
            <div className="me-corridor-floor-grid" />
            <div className="me-corridor-floor-rails" />
          </div>

          {/* 3D Depth World */}
          <div className="me-corridor-world">
            {/* Guiding Background Lamps lining Left & Right into the vanishing point */}
            {[0, 1, 2, 3, 4].map((lampIdx) => (
              <div className="me-lamp-pair" key={lampIdx} aria-hidden="true">
                <div className="me-lamp me-lamp--left">
                  <div className="me-lamp-cap" />
                  <div className="me-lamp-beam" />
                  <div className="me-lamp-pole" />
                  <div className="me-lamp-floor-pool" />
                </div>
                <div className="me-lamp me-lamp--right">
                  <div className="me-lamp-cap" />
                  <div className="me-lamp-beam" />
                  <div className="me-lamp-pole" />
                  <div className="me-lamp-floor-pool" />
                </div>
              </div>
            ))}

            {/* 3 Layers × 2 Standing Photos (Left & Right Only) */}
            {ME_LAYERS.map((layer, layerIdx) => (
              <div
                className={`me-layer me-layer--${layerIdx}`}
                key={layer.layerLabel}
                style={{ zIndex: 30 - layerIdx * 5 }}
              >
                {/* Left Standing Image */}
                <figure className="me-stand-card me-stand-card--left">
                  <div className="me-stand-frame glass">
                    <img
                      src={layer.left.img}
                      alt={layer.left.caption}
                      className="me-stand-img"
                      loading="lazy"
                    />
                    <figcaption className="me-stand-caption">
                      <span className="me-stand-num">{layer.left.num}</span>
                      <span>{layer.left.caption}</span>
                    </figcaption>
                  </div>
                  <div className="me-stand-shadow" aria-hidden="true" />
                </figure>

                {/* Right Standing Image */}
                <figure className="me-stand-card me-stand-card--right">
                  <div className="me-stand-frame glass">
                    <img
                      src={layer.right.img}
                      alt={layer.right.caption}
                      className="me-stand-img"
                      loading="lazy"
                    />
                    <figcaption className="me-stand-caption">
                      <span className="me-stand-num">{layer.right.num}</span>
                      <span>{layer.right.caption}</span>
                    </figcaption>
                  </div>
                  <div className="me-stand-shadow" aria-hidden="true" />
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            <div className="section-heading-wrap goals-heading-wrap">
              <span className="section-eyebrow">VISION &amp; ROADMAP</span>
              <h2 className="section-title">My Goals &amp; Next Steps</h2>
              <div className="section-accent-line" aria-hidden="true">
                <span className="section-accent-node" />
              </div>
            </div>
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

      {/* CONTACT & FEEDBACK SECTION (With Infinite Ambient Shooting Stars / Comets) */}
      <section id="contact" className="content-section bg-alt contact-section">
        <div className="contact-stars-bg" aria-hidden="true">
          <ShootingStars />
        </div>

        <div className="contact-inner">
          <div className="section-heading-wrap">
            <span className="section-eyebrow">GET IN TOUCH</span>
            <h2 className="section-title">Contact &amp; Feedback</h2>
            <div className="section-accent-line" aria-hidden="true">
              <span className="section-accent-node" />
            </div>
          </div>

          <div className="contact-grid">
            <div className="contact-left">
              <div className="contact-info glass">
                <p>
                  <MdEmail size={24} /> vittovincent16@gmail.com
                </p>
                <p>
                  <MdSmartphone size={24} /> 09128842378
                </p>
              </div>

              <form
                className="contact-form glass"
                action="https://formspree.io/f/xnpapzwy"
                method="POST"
              >
                <input type="text" name="name" placeholder="Your Name" required />
                <input type="email" name="email" placeholder="Your Email" required />
                <textarea name="message" placeholder="Message" rows="5" required />
                <button type="submit" className="cta-button form-button">
                  Send Message
                </button>
              </form>
            </div>

            <div className="contact-right glass">
              <h3>Connect with me</h3>
              <div className="social-grid">
                <a href="https://www.facebook.com/vincent.vitto.2024" aria-label="Facebook">
                  <FaFacebook size={28} />
                </a>
                <a href="https://www.instagram.com/ykvince_nt" aria-label="Instagram">
                  <FaInstagram size={28} />
                </a>
                <a
                  href="https://www.tiktok.com/@henix_v2?_r=1&_t=ZS-98kmZJ4zFsD"
                  aria-label="TikTok"
                >
                  <FaTiktok size={28} />
                </a>
                <a href="https://github.com/vittovincent16-oss/HeniXv2" aria-label="GitHub">
                  <FaGithub size={28} />
                </a>
                <a href="https://m.me/vincent.vitto.2024" aria-label="Messenger">
                  <FaFacebookMessenger size={28} />
                </a>
                <a href="mailto:vittovincent16@gmail.com" aria-label="Gmail">
                  <SiGmail size={28} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER (With Right-Side Audio Dock Clearance) */}
      <footer className="footer">
        <div className="carousel-track right-to-left footer-carousel">
          <div className="carousel-content">
            {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
              <span key={i} className="carousel-item">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="footer-content">
          <nav className="footer-links" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <button key={item.id} type="button" onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="footer-socials">
            <a href="https://www.facebook.com/vincent.vitto.2024" aria-label="Facebook">
              <FaFacebook size={24} />
            </a>
            <a href="https://www.instagram.com/ykvince_nt" aria-label="Instagram">
              <FaInstagram size={24} />
            </a>
            <a href="https://github.com/vittovincent16-oss/HeniXv2" aria-label="GitHub">
              <FaGithub size={24} />
            </a>
            <a href="mailto:vittovincent16@gmail.com" aria-label="Gmail">
              <SiGmail size={24} />
            </a>
          </div>

          <p className="footer-quote">
            &ldquo;Keep learning, keep creating, and let every project reflect how far you&apos;ve
            grown.&rdquo;
          </p>
          <p className="copyright">Jhon Vincent Vitto - A man that creates Value.</p>
        </div>
      </footer>
    </div>
  );
}
