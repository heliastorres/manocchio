'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export default function MotionEnhancements() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const listeners: Array<() => void> = [];
    // The index preview also works with reduced motion and keyboard focus.
    document.querySelectorAll<HTMLElement>('[data-local]').forEach((line) => {
      const show = () =>
        document.querySelectorAll<HTMLElement>('[data-previa]').forEach((el) => {
          const yes = el.dataset.previa === line.dataset.local;
          el.style.opacity = yes ? '1' : '0';
          el.style.zIndex = yes ? '10' : '0';
        });
      line.addEventListener('mouseenter', show);
      line.addEventListener('focusin', show);
      listeners.push(() => {
        line.removeEventListener('mouseenter', show);
        line.removeEventListener('focusin', show);
      });
    });
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const desktop = matchMedia('(min-width:768px)').matches;
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -120 },
        prevent: (node) => !!node.closest('dialog'),
      });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      const modals = Array.from(document.querySelectorAll('dialog'));
      const hasModal = () => modals.some((modal) => modal.open);
      const modalObserver = new MutationObserver(() => {
        if (hasModal()) lenis.stop();
        else lenis.start();
      });
      modals.forEach((modal) =>
        modalObserver.observe(modal, { attributes: true, attributeFilter: ['open'] }),
      );
      const visibility = () => {
        if (document.hidden) lenis.stop();
        else if (!hasModal()) lenis.start();
      };
      document.addEventListener('visibilitychange', visibility);
      gsap.from('.title-line', {
        yPercent: 20,
        opacity: 0,
        stagger: 0.09,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      if (document.querySelector('.hero-copy'))
        gsap.from('.hero-copy', {
          y: 20,
          opacity: 0,
          duration: 0.8,
          delay: 0.25,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      if (document.querySelector('.hero-visual'))
        gsap.to('.hero-visual', {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      gsap.utils.toArray<HTMLElement>('[data-photo]').forEach((el, i) => {
        const inner = el.querySelector('.photo-drift');
        if (!el.hasAttribute('data-priority')) {
          gsap.fromTo(
            el,
            { y: desktop ? 36 : 18, opacity: 0.35, filter: 'blur(4px)' },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 1,
              ease: 'power3.out',
              clearProps: 'filter,opacity,transform',
              scrollTrigger: { trigger: el, start: 'top 110%', once: true },
            },
          );
        }
        // Scroll moves an inner layer; hover scales the image, so drivers never compete.
        if (inner && !el.closest('[data-priority]'))
          gsap.fromTo(
            inner,
            { yPercent: desktop ? -5 : -2 },
            {
              yPercent: desktop ? 5 : 2,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            },
          );
      });
      gsap.utils
        .toArray<HTMLElement>('[data-revelar]')
        .filter((el) => !el.querySelector('[data-photo]'))
        .forEach((el) =>
          gsap.from(el, {
            y: 24,
            opacity: 0.2,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: { trigger: el, start: 'top 110%', once: true },
          }),
        );
      gsap.utils.toArray<HTMLElement>('[data-word-reveal] span').forEach((word, i) =>
        gsap.fromTo(
          word,
          { opacity: 0.24 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: '[data-word-reveal]',
              start: `top ${85 - i * 1.7}%`,
              end: `top ${67 - i * 1.7}%`,
              scrub: true,
            },
          },
        ),
      );
      if (document.querySelector('[data-drift-text]'))
        gsap.to('[data-drift-text]', {
          xPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.sport-strip',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      gsap.fromTo(
        '.progress-track',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } },
      );
      let alive = true;
      document.fonts.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      return () => {
        alive = false;
        gsap.ticker.remove(tick);
        lenis.destroy();
        modalObserver.disconnect();
        document.removeEventListener('visibilitychange', visibility);
        window.removeEventListener('load', refresh);
      };
    });
    return () => {
      mm.revert();
      listeners.forEach((fn) => fn());
    };
  }, []);
  return <div className="progress-track" aria-hidden="true" />;
}
