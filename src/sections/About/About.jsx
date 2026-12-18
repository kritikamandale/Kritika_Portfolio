'use client';
// src/sections/About/About.jsx
// ============================================================
// ABOUT SECTION
// Redesigned two-column layout focusing on AI/ML & full-stack edge.
// ============================================================

import React, { useState, useEffect } from 'react';
import SectionWrapper from '../../components/SectionWrapper/SectionWrapper';
import Button from '../../components/Button/Button';
import RevealGroup from '../../components/RevealGroup/RevealGroup';
import { Lightbulb, Workflow, Users, Layers, MapPin, Code2, FolderGit2, Trophy, Copyright, X } from 'lucide-react';

// ── Achievement / stat box (matches organically curved card design) ──
const StatBlock = ({ num, label, subtitle, hint, icon: Icon, iconBg, iconColor, onClick }) => {
  const IconComp = Icon;
  const cardClasses =
    'min-w-0 bg-surface-light dark:bg-surface-dark !border !border-solid !border-border-light dark:!border-border-dark rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 transition-all duration-300 relative overflow-hidden h-full w-full hover:-translate-y-1 hover:shadow-clay-lg dark:hover:shadow-none hover:!border-black/25 dark:hover:!border-white/25 text-left';

  const content = (
    <>
      <div className="flex flex-col justify-between gap-2 min-w-0">
        <div className={`p-1.5 rounded-lg ${iconBg} ${iconColor} w-fit shrink-0`}>
          <IconComp className="w-4 h-4 stroke-[2.2]" />
        </div>
        <div className="flex flex-col gap-0.5">
          <h3 className="font-heading text-sm sm:text-base font-bold text-text-primary dark:text-text-dark-primary leading-snug">
            {label}
          </h3>
          {(subtitle || hint) && (
            <span className="text-[11px] font-medium text-accent dark:text-brand-yellow leading-tight">
              {subtitle}{subtitle && hint ? ' · ' : ''}<span className="text-text-muted dark:text-text-dark-muted">{hint}</span>
            </span>
          )}
        </div>
      </div>
      {num && (
        <span className="font-heading text-3xl sm:text-4xl font-extrabold text-accent dark:text-brand-yellow leading-none shrink-0">
          {num}
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${cardClasses} cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange`}
        aria-label={`${label}. ${subtitle}. Click for details`}
      >
        {content}
      </button>
    );
  }

  return <div className={cardClasses}>{content}</div>;
};

const TECH_TAGS = [
  { label: 'AI/ML Engineering', hot: true },
  { label: 'Full-Stack Development', hot: true },
  { label: 'Python & FastAPI', hot: true },
  { label: 'Generative AI & RAG', hot: true },
];

// ── Edit your stats / achievements here ───────────────────────
const STATS = [
  {
    num: '2+',
    label: 'Years Coding',
    icon: Code2,
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
  },
  {
    num: '10+',
    label: 'Projects Built',
    icon: FolderGit2,
    iconBg: 'bg-brand-yellow/15',
    iconColor: 'text-brand-yellow',
  },
  {
    num: '4+',
    label: 'Hackathon Wins',
    icon: Trophy,
    iconBg: 'bg-brand-yellow/20',
    iconColor: 'text-brand-yellow',
  },
  {
    num: '01',
    label: 'Registered Copyright',
    subtitle: 'PlasticCreteAI',
    hint: 'Details ↗',
    icon: Copyright,
    iconBg: 'bg-brand-slate/10',
    iconColor: 'text-brand-slate dark:text-text-dark-primary',
    isCopyright: true,
  },
];

const COPYRIGHT_CAPABILITIES = [
  'Concrete material property prediction',
  'Machine-learning-based mix optimization',
  'Cost and embodied-carbon estimation',
  'Plastic-waste diversion assessment',
  'Explainable predictions and uncertainty estimation',
  'Application recommendation and standards-based screening',
  'Batch passport and reporting',
];

const CARDS = [
  {
    icon: Lightbulb,
    title: 'Problem-solving mindset',
    desc: 'From hackathon challenges to real-world apps, I focus on understanding the problem and building practical, impactful solutions.',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
  },
  {
    icon: Workflow,
    title: 'Product-minded engineering',
    desc: 'I look beyond the code to understand user needs, combining engineering and creativity to build intuitive, scalable products.',
    iconBg: 'bg-brand-yellow/15',
    iconColor: 'text-brand-yellow',
  },
  {
    icon: Users,
    title: 'Collaborative builder',
    desc: 'Team projects and student tech communities have sharpened how I collaborate, share ideas, and build meaningful work together.',
    iconBg: 'bg-brand-yellow/20',
    iconColor: 'text-brand-yellow',
  },
  {
    icon: Layers,
    title: 'End-to-end ownership',
    desc: 'I take projects from the initial idea to a working app. I build predictive ML models, FastAPI backends, and clean user interfaces.',
    iconBg: 'bg-brand-slate/10',
    iconColor: 'text-brand-slate dark:text-text-dark-primary',
  },
];

const About = () => {
  const [copyrightModalOpen, setCopyrightModalOpen] = useState(false);

  useEffect(() => {
    if (!copyrightModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setCopyrightModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [copyrightModalOpen]);

  return (
    <div className="relative z-[9] bg-bg-light dark:bg-bg-dark">
      <SectionWrapper
        id="about"
        label="What I bring"
        title="The person behind the code"
        subtitle=""
        align="center"
        alt
      >
        <div id="about-stats" className="w-full">
          <RevealGroup staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))] gap-4 sm:gap-5 mt-1 mb-5 sm:mb-6 w-full items-stretch">
            {STATS.map((stat, i) => (
              <StatBlock
                key={i}
                {...stat}
                onClick={stat.isCopyright ? () => setCopyrightModalOpen(true) : undefined}
              />
            ))}
          </RevealGroup>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          {/* ── LEFT COLUMN ── */}
          <RevealGroup staggerDelay={100} className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5 shadow-clay-sm dark:shadow-none">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 font-sans text-xs sm:text-sm font-semibold text-accent dark:text-brand-yellow bg-surface-2-light dark:bg-surface-2-dark border border-border-light dark:border-border-dark px-3.5 py-1.5 rounded-pill w-fit">
                <MapPin className="w-4 h-4 text-accent dark:text-brand-yellow shrink-0" />
                Nagpur, India · Open to opportunities
              </div>

              <p className="text-sm sm:text-base text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                Hi, I&apos;m Kritika Mandale. I build AI-powered applications across machine learning, computer vision, NLP, and full-stack development. I turn data and ML models into working apps with FastAPI backends and user-friendly interfaces.
              </p>

              <div className="flex flex-wrap gap-2 mt-1">
                {TECH_TAGS.map((tag, i) => (
                  <span
                    key={i}
                    className={`
                      text-xs font-medium px-3 py-1 rounded-full transition-all duration-250
                      ${tag.hot
                        ? 'bg-accent/10 dark:bg-brand-yellow/15 text-accent dark:text-brand-yellow border border-accent/20 dark:border-brand-yellow/30'
                        : 'bg-surface-2-light dark:bg-surface-2-dark text-text-secondary dark:text-text-dark-secondary border border-border-light dark:border-border-dark'}
                    `}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-3 border-t border-border-light dark:border-border-dark">
              <Button variant="primary" href="#contact" className="!px-5 !py-2.5 !text-sm !bg-[#3A2418] hover:!bg-[#2a180f]">
                Work with me
              </Button>
              <Button variant="ghost" href="/Kritika_Resume.pdf" target="_blank" rel="noopener noreferrer" className="!px-5 !py-2.5 !text-sm">
                View Resume ↗
              </Button>
            </div>
          </RevealGroup>

          {/* ── RIGHT COLUMN ── */}
          <RevealGroup staggerDelay={120} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {CARDS.map((card, i) => {
              const IconComp = card.icon;
              return (
                <div
                  key={i}
                  className={`bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-5 sm:p-6 flex flex-col gap-3 transition-all duration-300 relative overflow-hidden h-full hover:-translate-y-1 hover:shadow-clay-lg dark:hover:shadow-none hover:border-black/25 dark:hover:border-white/25`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl ${card.iconBg} ${card.iconColor} shrink-0`}>
                      <IconComp className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-text-primary dark:text-text-dark-primary">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </RevealGroup>
        </div>
      </SectionWrapper>

      {copyrightModalOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setCopyrightModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="copyright-modal-title"
        >
          <div
            className="relative w-full max-w-xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-6 sm:p-8 shadow-clay-lg text-left max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCopyrightModalOpen(false)}
              aria-label="Close copyright details"
              className="absolute top-4 right-4 p-2 rounded-full text-text-muted hover:text-text-primary dark:text-text-dark-muted dark:hover:text-text-dark-primary hover:bg-surface-2-light dark:hover:bg-surface-2-dark transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent dark:text-brand-yellow bg-accent/10 dark:bg-brand-yellow/15 px-3 py-1 rounded-full">
                Registered Copyright · 01
              </span>
            </div>

            <h3
              id="copyright-modal-title"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary dark:text-text-dark-primary mb-2"
            >
              PlasticCreteAI
            </h3>

            <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-5">
              Co-author and co-owner of a registered explainable ML platform for plastic-waste concrete property prediction, mix optimization and sustainable construction intelligence. Jointly authored and owned by five contributors, including Kritika Mandale.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-surface-2-light dark:bg-surface-2-dark border border-border-light dark:border-border-dark mb-5 text-xs sm:text-sm">
              <div>
                <span className="block text-text-muted dark:text-text-dark-muted text-xs">Certificate Number</span>
                <span className="font-semibold text-text-primary dark:text-text-dark-primary">LD-20260203646</span>
              </div>
              <div>
                <span className="block text-text-muted dark:text-text-dark-muted text-xs">Application Number</span>
                <span className="font-semibold text-text-primary dark:text-text-dark-primary">LD-37074/2026-CO</span>
              </div>
              <div>
                <span className="block text-text-muted dark:text-text-dark-muted text-xs">Registration Date</span>
                <span className="font-semibold text-text-primary dark:text-text-dark-primary">28 November 2026</span>
              </div>
              <div>
                <span className="block text-text-muted dark:text-text-dark-muted text-xs">Work Title</span>
                <span className="font-semibold text-text-primary dark:text-text-dark-primary">PlasticCreteAI</span>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-bold uppercase tracking-[0.08em] text-text-primary dark:text-text-dark-primary mb-2.5">
                Platform Capabilities
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-text-secondary dark:text-text-dark-secondary list-disc pl-5">
                {COPYRIGHT_CAPABILITIES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
