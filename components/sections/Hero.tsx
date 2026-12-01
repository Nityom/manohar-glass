'use client';

import { ArrowDown } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFilmSound } from '../FilmSound';
import { LinkButton } from '../ui';

const film = '/videos/prism.mp4';
const mobileFilm = '/videos/prism-mobile-scrub.mp4';
const framesPerSecond = 24;
const services = [
  ['Decorative Glass', 'Glass etching, UV printing and decorative mandirs.'],
  ['Mirrors', 'Designer mirrors.'],
  ['Glass Solutions', 'Toughened glass and glass fitting.'],
  ['Hardware & Fittings', 'Furniture hardware fitting.'],
  ['Home Accessories', 'Kitchen and bathroom accessories.'],
  ['Window Solutions', 'Aluminium and UPVC windows.'],
];

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [activeService, setActiveService] = useState(0);
  const { showFrame: syncSound, reset: resetSound } = useFilmSound();

  useLayoutEffect(() => {
    const section = hero.current;
    const screen = stage.current;
    const media = video.current;
    if (!section || !screen || !media) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      let progress = 0;
      function showService(position: number) {
        setActiveService(Math.min(services.length - 1, Math.max(0, Math.floor((position - .43) / .57 * services.length))));
      }

      // Let the current seek complete before requesting the latest scroll position.
      function seekFrame() {
        if (!media || media.readyState < 1 || media.seeking || !Number.isFinite(media.duration)) return;
        const lastFrame = Math.max(0, Math.round(media.duration * framesPerSecond) - 1);
        const frame = Math.round(progress * lastFrame);
        const time = frame === 0 ? 0 : Math.min((frame + .15) / framesPerSecond, media.duration);
        if (Math.abs(media.currentTime - time) > .012) media.currentTime = time;
      }

      function showFrame() {
        if (!screen || !media || media.seeking) return;
        syncSound(media.currentTime);
        seekFrame();
        if (!media.seeking) screen.classList.add('hero-frame-ready');
      }

      section.classList.add('hero-scrubbing');
      const scrub = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${section.offsetHeight - screen.offsetHeight}`,
        onUpdate: ({ progress: position }) => {
          progress = position;
          section.style.setProperty('--film-progress', `${position}`);
          screen.classList.toggle('hero-content-faded', position >= .43);
          showService(position);
          seekFrame();
        },
        onRefresh: ({ progress: position }) => showService(position),
      });
      showService(scrub.progress);

      function usePoster() {
        screen?.classList.remove('hero-frame-ready', 'hero-content-faded');
        section?.classList.remove('hero-scrubbing');
        section?.style.removeProperty('--film-progress');
        scrub.kill();
        ScrollTrigger.refresh();
        resetSound();
      }

      media.addEventListener('loadedmetadata', seekFrame);
      media.addEventListener('loadeddata', showFrame);
      media.addEventListener('seeked', showFrame);
      media.addEventListener('error', usePoster);
      const mobileScreen = window.matchMedia('(max-width: 600px)');
      const selectFilm = () => {
        screen.classList.remove('hero-frame-ready');
        media.src = mobileScreen.matches ? mobileFilm : film;
        media.load();
      };
      mobileScreen.addEventListener('change', selectFilm);
      selectFilm();
      seekFrame();

      return () => {
        mobileScreen.removeEventListener('change', selectFilm);
        media.removeEventListener('loadedmetadata', seekFrame);
        media.removeEventListener('loadeddata', showFrame);
        media.removeEventListener('seeked', showFrame);
        media.removeEventListener('error', usePoster);
        media.removeAttribute('src');
        media.load();
        screen.classList.remove('hero-frame-ready', 'hero-content-faded');
        section.classList.remove('hero-scrubbing');
        section.style.removeProperty('--film-progress');
        resetSound();
      };
    });
    return () => motion.revert();
  }, [resetSound, syncSound]);

  return <section id="home" className="hero hero-scrubbing" ref={hero} aria-labelledby="hero-title" data-enter>
    <div className="hero-screen" ref={stage}>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-poster" />
        <video ref={video} className="hero-film" muted playsInline preload="auto" tabIndex={-1} />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-content">
          <p className="eyebrow hero-kicker"><span /> Mohan Glass Decor <span className="hero-kicker-location">/ Wardha, Maharashtra</span></p>
          <h1 id="hero-title" className="hero-title"><span>Glass and mirrors</span>{' '}<em>made to measure.</em></h1>
          <p className="hero-description">We cut and fit glass in Wardha, from designer mirrors to toughened partitions.</p>
          <div className="hero-actions flex flex-wrap items-center">
            <LinkButton href="#contact">Get a quote</LinkButton>
            <LinkButton href="#collections" direction="down" variant="outline">Explore collections</LinkButton>
          </div>
        </div>
        <div className="hero-services" aria-labelledby="hero-services-title">
          <p className="eyebrow hero-services-kicker">Mohan Glass Decor</p>
          <h2 id="hero-services-title">Our services</h2>
          <div className="hero-service-current" aria-hidden="true">
            <span className="hero-service-name">{services[activeService][0]}</span>
            <span className="hero-service-description">{services[activeService][1]}</span>
          </div>
          <ul className="hero-service-fallback">
            {services.map(([name, description]) => <li key={name}>
              <span className="hero-service-name">{name}</span>
              <span className="hero-service-description">{description}</span>
            </li>)}
          </ul>
        </div>
        <div className="hero-bottom">
          <span className="film-cue eyebrow"><ArrowDown size={15} strokeWidth={1.55} aria-hidden="true" /> Scroll to play</span>
          <div className="film-progress" aria-hidden="true"><div /></div>
          <a href="#gallery" className="scroll-link eyebrow">View gallery <ArrowDown size={14} strokeWidth={1.55} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>;
}
