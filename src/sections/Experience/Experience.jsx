'use client';
// src/sections/Experience/Experience.jsx
// ============================================================
// EXPERIENCE SECTION
// Right-bulging semicircular orbital timeline on the left with
// three simultaneously visible, scroll-synchronized experience
// cards on the right (Top inactive, Middle active, Bottom inactive).
// ── Edit: EXPERIENCE array below ────────────────────────────
// ============================================================

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import SectionWrapper from '../../components/SectionWrapper/SectionWrapper';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import OrbitalTrack, {
  ACTIVE_S,
  NODE_STEP,
  ORBIT_VIEWBOX_H,
  evalFallbackBezier,
  getOrbitalDelta,
} from './OrbitalTrack';
import ExperienceCard from './ExperienceCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ── Edit your experience here ────────────────────────────────
const EXPERIENCE = [
  {
    id: 'e1',
    role: 'AI/ML Intern',
    company: 'Matverse Vision Pvt. Ltd.',
    companyTag: 'Internship',
    period: 'Mar 2026 - Present',
    desc: 'Engineered a 7-stage AI irrigation advisory system for smallholder farmers integrating CHIRPS, ERA5, SMAP, Random Forests, and PINNs. Delivered real-time predictive alerts with 97.1% accuracy, 98.9% precision, and a 0.984 F1-score.',
    tags: ['Physics-Informed AI', 'Random Forests', 'Machine Learning', 'PINN'],
  },
  {
    id: 'e2',
    role: 'Full Stack Project Intern',
    company: 'Trust Fintech Limited',
    companyTag: 'Internship',
    period: 'Aug 2025 - Jan 2026',
    desc: 'Built production-grade fintech modules, engineering a Python face authentication system that cut identity verification time by 40%. Architected an end-to-end SQL KYC verification pipeline for secure data compliance, reducing manual effort by 35%.',
    tags: ['Python', 'Face Authentication', 'SQL Server', 'Full Stack'],
  },
  {
    id: 'e3',
    role: 'Student Career Development Coordinator',
    company: 'SVPCET',
    companyTag: 'On-site',
    period: 'Jan 2025 - Present',
    desc: 'Served as primary liaison between students, faculty, and the Career Development Centre. Coordinated campus career workshops, skill-building sessions, and student outreach campaigns to align institutional initiatives with placement readiness goals.',
    tags: ['Leadership', 'Student Outreach', 'Stakeholder Coordination', 'Mentorship'],
  },
  {
    id: 'e4',
    role: 'Co-Coordinator',
    company: 'HackronyX',
    companyTag: 'Event Management',
    period: 'Mar 2025 - Jul 2025',
    desc: 'Co-coordinated a national-level hackathon, managing cross-functional teams across a 5-month cycle. Directed event logistics, sponsor relations, technical tracks, and live operations for 250+ participants from institutions across India.',
    tags: ['Team Leadership', 'Event Management', 'Technical Tracks', 'Hackathon Execution'],
  },
];

const Experience = () => {
  const runwayRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pathData, setPathData] = useState({ length: 0, samples: [] });

  const total = EXPERIENCE.length;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReduced) return;
    const clamped = Math.max(0, Math.min(1, latest));
    setProgress(clamped);
    const nextIdx = Math.min(
      total - 1,
      Math.max(0, Math.round(clamped * Math.max(1, total - 1)))
    );
    setActiveIndex(nextIdx);
  });

  // Ensure GSAP ScrollTrigger sections below Experience recalculate their offsets
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const handlePathMeasured = useCallback((measured) => {
    setPathData(measured);
  }, []);

  const handleSelectNode = useCallback(
    (idx) => {
      if (prefersReduced || !runwayRef.current) {
        const clampedProgress = total > 1 ? idx / (total - 1) : 0;
        setProgress(clampedProgress);
        setActiveIndex(idx);
        return;
      }

      const rect = runwayRef.current.getBoundingClientRect();
      const runwayTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, runwayRef.current.offsetHeight - window.innerHeight);
      const ratio = total > 1 ? idx / (total - 1) : 0;
      window.scrollTo({
        top: runwayTop + ratio * scrollable,
        behavior: 'smooth',
      });
    },
    [prefersReduced, total]
  );

  const getPointAtFraction = (s) => {
    const clamped = Math.max(0, Math.min(1, s));
    const { samples } = pathData;
    if (samples.length > 1) {
      const maxIdx = samples.length - 1;
      const exactIdx = clamped * maxIdx;
      const lo = Math.floor(exactIdx);
      const hi = Math.min(maxIdx, lo + 1);
      const frac = exactIdx - lo;
      return {
        x: samples[lo].x + (samples[hi].x - samples[lo].x) * frac,
        y: samples[lo].y + (samples[hi].y - samples[lo].y) * frac,
      };
    }
    return evalFallbackBezier(clamped);
  };

  const effectiveProgress = prefersReduced
    ? total > 1
      ? activeIndex / (total - 1)
      : 0
    : progress;
  const stageProgress = effectiveProgress * Math.max(1, total - 1);

  // Compute synchronized orbital coordinates & opacity for every experience
  const items = EXPERIENCE.map((exp, index) => {
    const delta = getOrbitalDelta(index, stageProgress);
    const absDelta = Math.abs(delta);
    const s = ACTIVE_S + delta * NODE_STEP;
    const point = getPointAtFraction(s);

    let opacity = 0;
    if (absDelta <= 1) {
      opacity = 1;
    } else if (absDelta < 1.38) {
      opacity = 1 - (absDelta - 1) / 0.38;
    }

    return {
      exp,
      index,
      delta,
      s,
      point,
      topPercent: (point.y / ORBIT_VIEWBOX_H) * 100,
      opacity,
    };
  });

  const indicatorPoint = getPointAtFraction(0.06 + effectiveProgress * 0.88);
  const stationPoint = getPointAtFraction(ACTIVE_S);

  // Scroll runway height scales dynamically with the number of experiences
  const runwayHeightVh = Math.max(240, total * 80);

  const orbitalStage = (
    <div className="w-full flex flex-col">
      <div className="flex items-stretch gap-0 w-full h-[500px] sm:h-[520px] md:h-[540px]">
        {/* Left: Right-bulging semicircular SVG orbital timeline */}
        <OrbitalTrack
          items={items}
          progress={effectiveProgress}
          activeIndex={activeIndex}
          pathLength={pathData.length}
          indicatorPoint={indicatorPoint}
          stationPoint={stationPoint}
          onPathMeasured={handlePathMeasured}
          onSelectNode={handleSelectNode}
        />

        {/* Right: Three synchronized experience cards (Top, Middle Active, Bottom) */}
        <div className="relative flex-1 min-w-0 h-full pr-3 sm:pr-5">
          {items.map(({ exp, index, delta, topPercent, opacity }) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              index={index}
              delta={delta}
              topPercent={topPercent}
              opacity={opacity}
              onSelect={handleSelectNode}
            />
          ))}
        </div>
      </div>

      {/* Subtle orbital stage indicator */}
      <div className="flex items-center mt-3 px-1">
        <span className="text-xs font-medium text-text-muted dark:text-text-dark-muted">
          {prefersReduced ? 'Select a node to inspect role' : 'Scroll to orbit through experience'}
        </span>
      </div>
    </div>
  );

  return (
    <SectionWrapper
      id="experience"
      label="Career"
      title="Work Experience"
      subtitle="My professional journey, the roles, companies, and impact I've made along the way."
      alt
      headerClassName="mb-2"
    >
      {prefersReduced ? (
        <div className="w-full py-2">{orbitalStage}</div>
      ) : (
        <div
          ref={runwayRef}
          style={{ height: `${runwayHeightVh}vh` }}
          className="relative w-full"
        >
          <div className="sticky top-14 sm:top-16 w-full pt-2 pb-4">
            {orbitalStage}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};

export default Experience;
