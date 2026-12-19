'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import localFont from 'next/font/local';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import SectionCorners from '../../components/SectionCorners/SectionCorners';
import IdentityLabels from './IdentityLabels';
import { socialProfiles } from '../../socialProfiles';
import './hero.css';

const role = 'AI/ML & FULL-STACK DEVELOPER';
const dancingScript = localFont({ src: './DancingScript-Bold.otf', weight: '700', display: 'swap' });

export default function HeroSection() {
  const poster = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const stage = poster.current;
      const [first, last] = stage.querySelectorAll('.poster-word');
      // Each line has its own width. Finish when its outer letter meets the frame.
      const travel = word => Math.max(0, (stage.clientWidth - word.offsetWidth) / 2 - 16);
      const sequence = gsap.timeline({ paused: true, defaults: { ease: 'none', duration: 1 } });
      sequence.fromTo(first, { x: 0 }, { x: () => -travel(first) }, 0)
        .fromTo(stage.querySelector('.identity-labels'), { opacity: 1 }, { opacity: 0, duration: 0.18 }, 0)
        .fromTo(last, { x: 0 }, { x: () => travel(last) }, 0)
        .fromTo(stage.querySelector('.poster-portrait'), { scale: 1 }, { scale: 1.1 }, 0);
      // Bind the completed timeline so the first scroll uses its full duration.
      const trigger = ScrollTrigger.create({
        animation: sequence,
        trigger: stage,
        start: 'top top',
        end: () => '+=' + Math.min(400, window.innerHeight * 0.52),
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
      });
      const refresh = () => trigger.refresh();
      document.fonts.ready.then(() => { if (trigger.enabled) refresh(); });
      window.addEventListener('pageshow', refresh);
      return () => window.removeEventListener('pageshow', refresh);
    });
    return () => media.revert();
  }, []);

  return (
    <section id="hero" aria-labelledby="poster-title">
      <div className="portfolio-poster" ref={poster}>
        <SectionCorners section="hero" />
        <IdentityLabels />
        <div className="poster-title">
          <nav className="hero-socials" aria-label="Social profiles">
            {socialProfiles.map(profile => (
              <a key={profile.href} href={profile.href} target="_blank" rel="noopener noreferrer" aria-label={profile.label}>
                <profile.Icon className="size-[1em]" />
                <span aria-hidden="true">{profile.label}</span>
              </a>
            ))}
          </nav>
          <p className="text-[11px] sm:text-xs md:text-sm font-sans font-semibold tracking-[0.2em] uppercase text-[#674230] mb-1">
            {role}
          </p>
          <h1 id="poster-title" className={dancingScript.className} aria-label="Kritika Mandale">
            <span className="poster-word">Kritika</span>
            <span className="poster-word">Mandale</span>
          </h1>
        </div>
        {/* CSS sets height in svh/vw. Convert to width using the 907:1297 aspect ratio. */}
        <Image
          className="poster-portrait"
          src="/kritika-mandale-hero-cutout.webp"
          width={907}
          height={1297}
          sizes="(max-aspect-ratio: 11/10) min(39.17svh, 86.02vw), (max-height: 500px) min(48.95svh, calc(69.93svh - 87.42px)), 48.95svh"
          fetchPriority="high"
          alt="Kritika Mandale, AI and Full-Stack Developer"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          priority
        />
      </div>
      <div className="role-marquee" aria-hidden="true">
        <div className="role-track" aria-hidden="true">
          {[0, 1].map(group => (
            <div className="role-group" key={group}>
              {Array.from({ length: 6 }, (_, index) => (
                <span key={index}>{role}<b>✦</b></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
