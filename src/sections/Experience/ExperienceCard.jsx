'use client';

import React from 'react';

/**
 * ExperienceCard
 * Positioned continuously along the vertical orbital track so its vertical
 * center stays locked to its corresponding node on the SVG curve.
 * Top and bottom cards appear smaller and muted; the middle card is scaled up,
 * sharp, elevated, and highlighted with a prominent terracotta accent border.
 */
const ExperienceCard = ({
  experience,
  index,
  delta,
  topPercent,
  opacity,
  onSelect,
}) => {
  const { role, company, companyTag, period, desc, tags } = experience;

  const absDelta = Math.abs(delta);
  const activeFactor = Math.max(0, 1 - absDelta);
  const isMiddleActive = activeFactor > 0.55;

  // Top & Bottom: 0.82, Middle (highlighted): 1.09 (grows smoothly with scroll)
  const scale = 0.82 + 0.27 * activeFactor;
  const zIndex = Math.round(10 + activeFactor * 20);

  const isOffArc = opacity <= 0.02;

  return (
    <article
      aria-hidden={isOffArc || undefined}
      onClick={() => !isOffArc && !isMiddleActive && onSelect?.(index)}
      style={{
        '--card-y': topPercent,
        opacity,
        zIndex,
        transform: `translateY(-50%) scale(${scale})`,
        transformOrigin: 'left center',
      }}
      className={`
        ${isOffArc ? 'pointer-events-none' : ''}
        orbit-card absolute left-0 w-[calc(100%-1rem)] sm:w-[calc(100%-1.5rem)] rounded-xl p-3.5 sm:p-4 md:p-5
        transition-[border-color,box-shadow,background-color] duration-200
        overflow-hidden
        before:content-[''] before:absolute before:top-0 before:left-0 before:bottom-0
        before:rounded-l-xl before:transition-all before:duration-200
        ${
          isMiddleActive
            ? 'bg-surface-light dark:bg-surface-dark border-2 border-[#B52B1D]/75 dark:border-brand-yellow/60 shadow-[0_18px_44px_rgba(181,43,29,0.16),0_6px_18px_rgba(56,35,25,0.10)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.55)] before:w-1.5 before:bg-[linear-gradient(to_bottom,#F5DE8F,#B52B1D,#8A1C10)]'
            : 'bg-surface-light dark:bg-surface-dark border border-[#382319]/15 dark:border-brand-yellow/15 shadow-[0_6px_18px_rgba(56,35,25,0.06)] dark:shadow-none before:w-1 before:bg-[#EBD9C9] dark:before:bg-brand-yellow/25 cursor-pointer hover:border-[#B52B1D]/40'
        }
      `}
    >
      {/* Soft blush radial glow on the active middle card */}
      {isMiddleActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-[#F1DAD3]/60 dark:bg-brand-yellow/[0.07] blur-2xl"
        />
      )}

      {/* Header: Role + Period */}
      <div className="flex items-start justify-between flex-wrap gap-2 mb-1 relative z-10">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="font-heading text-sm sm:text-base md:text-lg font-bold text-[#382319] dark:text-text-dark-primary leading-snug truncate">
            {role}
          </h3>
        </div>
        <span
          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full whitespace-nowrap transition-colors ${
            isMiddleActive
              ? 'text-[#B52B1D] dark:text-brand-yellow bg-[#F1DAD3]/70 dark:bg-brand-yellow/15 border border-[#B52B1D]/25 dark:border-brand-yellow/30'
              : 'text-text-muted dark:text-text-dark-muted bg-[#EBD9C9]/45 dark:bg-surface-2-dark border border-[#382319]/10 dark:border-border-dark'
          }`}
        >
          {period}
        </span>
      </div>

      {/* Company + Employment type */}
      <div className="text-xs sm:text-sm font-semibold text-text-secondary dark:text-text-dark-secondary mb-1.5 flex items-center flex-wrap gap-2 relative z-10">
        <span>{company}</span>
        <span className="text-[10px] sm:text-[11px] font-medium bg-[#EBD9C9]/55 dark:bg-surface-2-dark border border-[#382319]/12 dark:border-border-dark px-2 py-[1px] rounded-full text-text-muted dark:text-text-dark-muted">
          {companyTag}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs sm:text-[13px] md:text-sm text-text-secondary dark:text-text-dark-secondary leading-[1.55] mb-2.5 line-clamp-3 relative z-10">
        {desc}
      </p>

      {/* Tech skill tags */}
      <div className="flex flex-wrap gap-1.5 relative z-10" aria-label="Technologies used">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-full border transition-colors ${
              isMiddleActive
                ? 'text-[#B52B1D] dark:text-brand-yellow bg-[#F1DAD3]/55 dark:bg-brand-yellow/10 border-[#B52B1D]/20 dark:border-brand-yellow/25'
                : 'text-text-muted dark:text-text-dark-muted bg-[#EBD9C9]/35 dark:bg-surface-2-dark/60 border-[#382319]/10 dark:border-border-dark'
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
};

export default ExperienceCard;
