import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = document.querySelector<HTMLElement>('[data-stage]');
const cue = document.querySelector<HTMLAnchorElement>('[data-scroll-cue]');

let lenis: Lenis | null = null;

if (!prefersReduced) {
  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 1.2,
    touchMultiplier: 1.5,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  /* ---------------------------------------------------------------------
     Intro — logo clears from blur, two lines follow, foot settles last
     --------------------------------------------------------------------- */
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });
  intro
    .fromTo(
      '[data-intro="logo"]',
      { autoAlpha: 0, filter: 'blur(16px)', scale: 1.04 },
      { autoAlpha: 1, filter: 'blur(0px)', scale: 1, duration: 1.15 }
    )
    .fromTo(
      '[data-intro="line"]',
      { autoAlpha: 0, y: 22 },
      { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1 },
      '-=0.62'
    )
    .fromTo(
      '[data-intro="foot"]',
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.8 },
      '-=0.45'
    );

  /* Alternate glitches: logo alone, then all the text below as one unit, then
     logo again. Each waits a fresh random 10–15s. Durations mirror global.css. */
  const heroInner = document.querySelector<HTMLElement>('.hero__inner');
  if (heroInner) {
    const glitches = [
      { cls: 'is-glitching-logo', ms: 1300 },
      { cls: 'is-glitching-text', ms: 1200 },
    ];
    let next = 0;
    const runGlitch = () => {
      if (window.scrollY > 24) {
        window.setTimeout(runGlitch, 1000);
        return;
      }
      const glitch = glitches[next];
      next = (next + 1) % glitches.length;
      heroInner.classList.remove('is-glitching-logo', 'is-glitching-text');
      void heroInner.offsetWidth;
      heroInner.classList.add(glitch.cls);
      window.setTimeout(() => {
        heroInner.classList.remove(glitch.cls);
        window.setTimeout(runGlitch, 10000 + Math.random() * 5000);
      }, glitch.ms);
    };
    window.setTimeout(runGlitch, 10000 + Math.random() * 5000);
  }

  const mm = gsap.matchMedia();

  /* ---------------------------------------------------------------------
     Stage — hero lifts away, about layer develops behind it
     --------------------------------------------------------------------- */
  mm.add('(min-height: 561px) and (prefers-reduced-motion: no-preference)', () => {
    if (!stage) return;

    const heroInner = stage.querySelector<HTMLElement>('.hero__inner');
    const heroFoot = stage.querySelector<HTMLElement>('.hero__foot');
    const heroLayer = stage.querySelector<HTMLElement>('[data-hero-layer]');
    const aboutLayer = stage.querySelector<HTMLElement>('[data-about-layer]');
    const statementMasks = stage.querySelectorAll<HTMLElement>('.about__statement .mask');
    const copyParas = stage.querySelectorAll<HTMLElement>('[data-about-copy]');
    const facts = stage.querySelectorAll<HTMLElement>('[data-about-fact]');
    const factsBlock = stage.querySelector<HTMLElement>('[data-about-facts]');
    const progressBar = stage.querySelector<HTMLElement>('[data-stage-progress-bar]');

    // Explicit start states so hidden elements stay hidden until their turn.
    gsap.set(statementMasks, { autoAlpha: 0, y: 32 });
    gsap.set(copyParas, { autoAlpha: 0, y: 22 });
    gsap.set(factsBlock, { autoAlpha: 0 });
    gsap.set(facts, { autoAlpha: 0, y: 14 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.45,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressBar) progressBar.style.transform = `scaleX(${self.progress})`;
        },
      },
    });

    // 1. Hero lifts and dissolves slowly while about begins emerging behind it,
    //    so the handoff is one continuous crossfade with no empty gap.
    tl.to(
      heroInner,
      { y: () => -window.innerHeight * 0.26, duration: 0.72, ease: 'power2.inOut' },
      0
    )
      .to(heroFoot, { autoAlpha: 0, duration: 0.16, ease: 'power1.out' }, 0)
      .to(heroLayer, { autoAlpha: 0, duration: 0.38, ease: 'power1.inOut' }, 0.16)
      // 2. About fades and settles in behind, then its content rises top-down.
      .fromTo(
        aboutLayer,
        { autoAlpha: 0, y: 24, scale: 1.008 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.56, ease: 'power2.out' },
        0.34
      )
      .to(
        statementMasks,
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
        0.54
      )
      .to(
        copyParas,
        { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
        0.64
      )
      .to(factsBlock, { autoAlpha: 1, duration: 0.24, ease: 'power2.out' }, 0.7)
      .to(
        facts,
        { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.05, ease: 'power2.out' },
        0.72
      )
      // hold: settled about panel stays readable before unpinning
      .to(aboutLayer, { autoAlpha: 1, duration: 0.45 }, 1.29);
  });

  /* ---------------------------------------------------------------------
     Members — three boxes reveal together in one row
     --------------------------------------------------------------------- */
  const memberCards = gsap.utils.toArray<HTMLElement>('[data-member]');
  if (memberCards.length) {
    gsap.fromTo(
      memberCards,
      { autoAlpha: 0, y: 36 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.members__grid', start: 'top 84%', once: true },
      }
    );
  }

  /* ---------------------------------------------------------------------
     Contact — quiet entrance per element
     --------------------------------------------------------------------- */
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 26 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    );
  });

  /* ---------------------------------------------------------------------
     Controls
     --------------------------------------------------------------------- */
  cue?.addEventListener('click', (e) => {
    if (!stage || !lenis) return;
    e.preventDefault();
    // land where the about panel is fully revealed, just before unpinning
    const y = stage.offsetTop + (stage.offsetHeight - window.innerHeight) * 0.9;
    lenis.scrollTo(y, { duration: 2 });
  });

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([data-scroll-cue])').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;

      if (href === '#top') {
        e.preventDefault();
        lenis?.scrollTo(0, { duration: 1.6 });
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis?.scrollTo(target as HTMLElement, { duration: 1.4 });
    });
  });
}
// Reduced motion: no JS needed for the cue — it is a plain #about anchor.

/* Keep pinned measurements honest once fonts and images are in. */
window.addEventListener('load', () => ScrollTrigger.refresh());
if (document.fonts?.ready) {
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

