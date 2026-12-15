'use client';
// src/sections/Certificates/Certificates.jsx
import SectionCorners from '../../components/SectionCorners/SectionCorners';
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useLenis } from 'lenis/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const CERTIFICATES = [
  {
    id: 'c1',
    title: 'Introduction to Machine Learning',
    issuer: 'Kaggle',
    date: 'Issued Feb 2026',
    skills: ['Machine Learning', 'Python', '+1 skill'],
    image: '/certificates/kritika-mandale-certificate-kaggle.png',
  },
  {
    id: 'c2',
    title: 'Nestle E-learning 2025 | sustainability',
    issuer: 'Nestlé',
    date: 'Issued Mar 2025',
    skills: ['Sustainable Design'],
    image: '/certificates/kritika-mandale-certificate-nestle.png',
  },
  {
    id: 'c3',
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    date: 'Issued Mar 2025',
    skills: ['Full-Stack Development'],
    image: '/certificates/kritika-mandale-certificate-postman.png',
  },
  {
    id: 'c4',
    title: 'Data Analysis with Python',
    issuer: 'freeCodeCamp',
    date: 'Issued Jul 2025',
    skills: ['Data Analysis', 'Python'],
    image: '/certificates/kritika-mandale-certificate-freecodecamp.png',
  },
  {
    id: 'c5',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud Skills Boost',
    date: 'Issued Mar 2025',
    skills: ['Cloud Computing'],
    image: '/certificates/kritika-mandale-certificate-google-cloud.png',
  },
  {
    id: 'c6',
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: 'Issued Jun 2026',
    skills: ['Artificial Intelligence (AI)', 'Full-Stack Development', '+1 skill'],
    image: '/certificates/kritika-mandale-certificate-claude-code.png',
  },
];

const HeadingStar = () => (
  <svg viewBox="0 0 100 100" fill="currentColor" className="w-7 h-7 text-accent shrink-0">
    <g transform="translate(50, 50)">
      <ellipse cx="0" cy="-25" rx="14" ry="25" />
      <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(72)" />
      <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(144)" />
      <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(216)" />
      <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(288)" />
      <circle cx="0" cy="0" r="15" />
    </g>
  </svg>
);

const CertCard = ({ cert, onOpen }) => (
  <div className="group relative flex flex-col shrink-0 w-[80vw] max-w-[340px] md:w-[360px] bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-5 lg:p-6 transition-shadow duration-300 hover:shadow-card-hover">
    <button
      type="button"
      className="relative mb-4 h-40 w-full block overflow-hidden rounded-lg cursor-pointer border border-border-light dark:border-border-dark bg-white dark:bg-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
      onClick={() => onOpen(cert.image)}
      aria-label={`View full certificate for ${cert.title} from ${cert.issuer}`}
      title="Click to view full certificate"
    >
      <Image
        src={cert.image}
        alt={`Kritika Mandale's ${cert.title} Certificate from ${cert.issuer}`}
        fill
        sizes="(max-width: 768px) 90vw, 360px"
        className="object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </button>

    <div className="flex flex-col flex-grow">
      <h3 className="font-heading text-base leading-tight font-bold text-text-primary dark:text-text-dark-primary mb-1 min-h-[2.5rem] line-clamp-2">
        {cert.title}
      </h3>

      <div className="text-[13px] font-semibold text-text-secondary dark:text-text-dark-secondary mb-1">
        {cert.issuer}
      </div>

      <div className="text-xs text-text-muted dark:text-text-dark-muted mb-2">
        {cert.date}
      </div>
    </div>

    <div className="flex flex-wrap gap-2 mt-auto pt-2">
      {cert.skills.map((skill) => (
        <span
          key={skill}
          className="text-[11px] font-medium text-text-secondary dark:text-text-dark-secondary bg-surface-2-light dark:bg-surface-2-dark border border-border-light dark:border-border-dark px-2.5 py-1 rounded-full whitespace-nowrap"
        >
          {skill}
        </span>
      ))}
    </div>

    {cert.link && (
      <div className="mt-3 pt-3 border-t border-divider-light dark:border-divider-dark">
        <a
          href={cert.link}
          className="text-[13px] font-bold text-brand-orange hover:text-brand-red transition-colors flex items-center gap-1 w-fit"
          target="_blank"
          rel="noopener noreferrer"
        >
          Show credential ↗
        </a>
      </div>
    )}
  </div>
);

const Certificates = () => {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const lenis = useLenis();
  const prefersReduced = usePrefersReducedMotion();

  // Lock scroll when the modal is open. With Lenis `syncTouch` enabled, touch
  // scrolling is driven by Lenis rather than the browser, so a plain
  // `overflow: hidden` on <body> no longer stops the page moving behind the
  // modal on mobile - stop Lenis explicitly (and still set overflow for the
  // wheel / scrollbar case).
  React.useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = 'unset';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = 'unset';
      lenis?.start();
    };
  }, [selectedImage, lenis]);

  // Refresh ScrollTrigger after layout settles & certificate images load
  React.useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Horizontal scroll - enabled on ALL viewports (mobile + desktop). Uses
  // NATIVE CSS sticky for pinning (no GSAP pin) so it stays buttery-smooth
  // with Lenis and never glitches when handing off from vertical to
  // horizontal scrolling.
  useGSAP(() => {
    // Respect prefers-reduced-motion: skip the pin + horizontal-scroll
    // choreography and let the rail be a plain, natively swipeable row (see
    // the reduced-motion className branches below).
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('all', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      // Horizontal distance the track must travel so the last card ends flush.
      const getDistance = () =>
        Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth || window.innerWidth));

      const isMobile = window.innerWidth < 768;

      // Extra pinned scroll room held at the end (after the track finishes
      // moving) so the last card stays fully visible and readable instead of
      // the section releasing into the next one the instant it arrives. On
      // MOBILE this is ZERO - the moment the last certificate is flush, the pin
      // releases and the next scroll moves into the following section, so there
      // is no dead scroll at the end.
      const HOLD = isMobile ? 0 : 300;
      const LEAD = isMobile ? 150 : 300;

      // Grow the section tall enough that the sticky pane stays pinned for the
      // leading hold, the entire horizontal travel, and the trailing hold.
      const sizeSection = () => {
        section.style.height = `${window.innerHeight + LEAD + getDistance() + HOLD}px`;
      };
      sizeSection();

      // Ensure the rail always starts parked on the first card.
      gsap.set(track, { x: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${LEAD + getDistance() + HOLD}`,
          scrub: 1,
          invalidateOnRefresh: true,
          onRefreshInit: sizeSection,
        },
      });

      tl.to({}, { duration: LEAD }) // lead-in - plain vertical scroll first
        .to(track, { x: () => -getDistance(), ease: 'none', duration: () => getDistance() || 1 }) // smooth 1:1 horizontal scroll pacing
        .to({}, { duration: HOLD }); // hold - track stays parked at its final x

      return () => {
        section.style.height = '';
        tl.scrollTrigger && tl.scrollTrigger.kill();
        tl.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    return () => mm.revert();
  }, { scope: sectionRef, dependencies: [prefersReduced] });

  return (
    <section
      ref={sectionRef}
      id="certificates"
      aria-label="Certifications"
      className="relative w-full bg-bg-light dark:bg-bg-dark"
    >
      {/* Native sticky pinning pane - pins on all viewports so the horizontal
          rail animation runs on mobile and desktop alike. Reduced motion:
          static pane, no pin. */}
      <div
        ref={stickyRef}
        className={
          prefersReduced
            ? "static py-16 md:py-24 flex flex-col justify-center"
            : "sticky top-0 h-[100dvh] md:h-screen overflow-hidden flex flex-col justify-center"
        }
      >
        <SectionCorners section="certificates" />
        {/* Header */}
        <div className="relative max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 w-full mb-8 md:mb-10 flex flex-col text-center items-center">
          <span className="section-label">Certifications</span>
          <h2 className="section-title !mb-3 flex items-center justify-center gap-3 flex-wrap">
            Certificates & Credentials
            <HeadingStar />
          </h2>
          <p className="section-subtitle max-w-2xl">
            Relentless learning and official accreditations across AI and Full-Stack technologies.
            <span> Scroll to browse →</span>
          </p>
        </div>

        {/* Track - horizontal rail on all viewports, driven by GSAP as you
            scroll. Reduced motion: a plain, natively horizontally-scrollable
            row (no GSAP translate). */}
        <div
          ref={trackRef}
          className={
            prefersReduced
              ? "flex flex-row gap-6 px-4 md:px-8 lg:px-12 overflow-x-auto max-w-full"
              : "flex flex-row gap-6 px-4 md:px-8 lg:px-12 w-max will-change-transform"
          }
        >
          {CERTIFICATES.map((cert) => (
            <CertCard key={cert.id} cert={cert} onOpen={setSelectedImage} />
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 cursor-zoom-out transition-opacity duration-300"
          onClick={() => setSelectedImage(null)}
          aria-modal="true"
          role="dialog"
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center cursor-default" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage}
              alt="Certificate Full View"
              className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border border-white/10"
            />
            <button
              className="absolute -top-4 -right-4 md:top-4 md:right-4 bg-black/60 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              onClick={() => setSelectedImage(null)}
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
