'use client';

import SectionCorners from '../../components/SectionCorners/SectionCorners';
import React, { useCallback, useRef } from 'react';
import { CARD_STEP, useCardScroll } from '../../hooks/useCardScroll';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';


const CARDS = [
  {
    icon: '🏆',
    category: 'National Level Hackathon',
    title: 'National Finalist - Hackwise 2026, IIM Indore',
    context: 'Built Proven.io, an AI-powered platform simulating "day-in-the-life" work environments for Behavioral & Technical Readiness Audits.',
    focus: 'Bridged the gap between certifications and job-readiness by evaluating candidates on adaptability, communication, and performance under pressure.'
  },
  {
    icon: '🥈',
    category: '30-Hour Hackathon',
    title: '1st Runner-Up - Openpools Doppelganger',
    context: 'Engineered SecureID from a blank whiteboard to a fully working prototype during a continuous 30-hour coding sprint.',
    focus: 'Integrated KYC verification, face recognition, and blockchain-based records into a single, tamper-proof student identity verification workflow.'
  },
  {
    icon: '🚀',
    category: 'Nagpur Chapter',
    title: '1st Runner-Up - NASA Space Apps Challenge',
    context: "Developed a creative, data-driven solution utilizing NASA's open-source space and Earth datasets.",
    focus: 'Engineered data parsing pipelines to process and visualize complex open-source satellite telemetry.'
  },
  {
    icon: '⚡',
    category: 'Blockchain Event',
    title: '1st Runner-Up - Stellar Ragnarok',
    context: 'Secured top honors by conceptualizing and building an innovative decentralized application on the blockchain.',
    focus: 'Architected secure smart contracts and seamless Web3 wallet integrations for a decentralized ecosystem.'
  },
  {
    icon: '🥉',
    category: 'IIT Delhi · Case Competition',
    title: '3rd Place - OpVasion \'26, IIT Delhi',
    context: 'Podium finish at a national case study competition by PARIVARTAN, IIT Delhi - cracking India\'s cold chain crisis and proving food spoilage emits 28× more carbon than all direct transport.',
    focus: 'Applied systems-thinking as a tech engineer to build a carbon strategy framework that outpaced conventional business analysis.'
  }
];


const CardContent = ({ card }) => (
  <div className="relative z-20 flex flex-col h-full">
    <span className="text-[#B02618] text-sm font-bold uppercase tracking-wider mb-2">
      {card.category}
    </span>

    <h3 className="font-heading text-xl md:text-2xl font-bold text-text-primary dark:text-text-dark-primary mb-3 leading-[1.25]">
      {card.title}
    </h3>

    <p className="text-sm text-text-secondary dark:text-text-dark-secondary font-medium leading-relaxed mb-4">
      {card.context}
    </p>

    <div className="mt-auto pt-4 border-t border-divider-light dark:border-border-dark">
      <p className="text-sm text-text-muted dark:text-text-dark-muted leading-relaxed">
        <strong className="text-text-primary dark:text-text-dark-primary font-semibold mr-2">Core Focus:</strong>
        {card.focus}
      </p>
    </div>
  </div>
);

const Achievements = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const prefersReduced = usePrefersReducedMotion();

  const renderCards = useCallback(progress => {
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const depth = Math.min(2, Math.max(0, progress - index));
      const incoming = Math.min(1, Math.max(0, index - progress));
      const hidden = progress !== null && incoming >= 0.995;
      card.style.visibility = hidden ? 'hidden' : '';
      card.style.opacity = progress === null ? '' : String(Math.min(1, (1 - incoming) * 4));
      card.style.transform = progress === null ? '' :
        `translateY(calc(${incoming * 120}% - ${depth * 8}px)) scale(${1 - depth * 0.03})`;
      card.querySelector('.card-overlay').style.opacity = String(depth * 0.22);
    });
  }, []);
  useCardScroll(containerRef, prefersReduced, renderCards);

  return (
    <section
      id="achievements"
      aria-label="Hackathons & Awards"
      ref={containerRef}
      data-card-count={prefersReduced ? undefined : CARDS.length}
      data-card-snap={prefersReduced ? undefined : 'true'}
      className="w-full relative bg-bg-light dark:bg-bg-dark"
    >
      <div
        className={
          prefersReduced
            ? "w-full static overflow-visible flex items-center py-0"
            : "w-full sticky top-0 min-h-[100svh] pb-20 flex items-center overflow-hidden py-0"
        }
      >

        <SectionCorners section="achievements" />
        <div className="max-w-[1800px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col md:flex-row gap-6 md:gap-20 w-full relative">
          
          {/* LEFT PANEL: Typography */}
          <div className="w-full md:w-[45%] flex flex-col z-10 justify-center">
            <span className="section-label w-fit mb-4">
              Recognitions
            </span>

            <h2 className="section-title !mb-5 flex-wrap">
              Hackathons & Awards
              <svg viewBox="0 0 100 100" fill="currentColor" className="heading-star">
                <g transform="translate(50, 50)">
                  <ellipse cx="0" cy="-25" rx="14" ry="25" />
                  <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(72)" />
                  <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(144)" />
                  <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(216)" />
                  <ellipse cx="0" cy="-25" rx="14" ry="25" transform="rotate(288)" />
                  <circle cx="0" cy="0" r="15" />
                </g>
              </svg>
            </h2>
            
            {/* Hidden on mobile so the pinned card-stack has room to fit within
                one viewport; shown from md up. */}
            <p className="hidden md:block section-subtitle !text-left !mx-0">
              A chronicle of high-intensity builds, competitive engineering, and national-level technical triumphs.
            </p>
          </div>

          {/* RIGHT PANEL: Stacking Arena - pinned card-stack on both mobile &
              desktop. Reduced motion: a plain vertical stack at every width. */}
          <div
            className={
              prefersReduced
                ? "w-full md:w-[55%] relative flex flex-col gap-6"
                : "w-full md:w-[55%] relative grid items-stretch"
            }
          >
            {CARDS.map((card, i) => (
              <div
                key={i}
                ref={el => { cardsRef.current[i] = el; }}
                className={
                  "w-full relative overflow-hidden group " +
                  "bg-white dark:bg-[#1a1a1a] border border-border-light dark:border-border-dark rounded-2xl p-6 md:p-8 flex flex-col gap-4 transform-gpu shadow-[0_20px_40px_-15px_rgba(58,36,24,0.10)] dark:shadow-none"
                }
                style={{ zIndex: i, gridArea: prefersReduced ? undefined : '1 / 1' }}
              >
                {/* Large translucent emoji watermark in bottom-right background */}
                <div
                  className="absolute -bottom-4 -right-2 text-7xl sm:text-8xl md:text-[10rem] pointer-events-none select-none z-0 opacity-[0.20] dark:opacity-[0.25] -rotate-12 transition-all duration-300 group-hover:opacity-[0.30] group-hover:scale-110 group-hover:-rotate-6 leading-none"
                  aria-hidden="true"
                >
                  {card.icon}
                </div>

                {/* Darkening Overlay for 3D depth (desktop stacking only) */}
                <div className="card-overlay absolute inset-0 bg-[#3A2418] dark:bg-black rounded-2xl pointer-events-none z-10" style={{ opacity: 0 }} />
                <CardContent card={card} />
              </div>
            ))}
          </div>

        </div>
      </div>
      {!prefersReduced && <div aria-hidden="true" style={{ height: (CARDS.length - 1) * CARD_STEP }} />}
    </section>
  );
};

export default Achievements;
