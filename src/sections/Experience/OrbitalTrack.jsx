'use client';

import React, { useEffect, useRef } from 'react';
import { LazyMotion, domAnimation, m as Motion } from 'framer-motion';

// Smooth cubic Bezier representing a vertically oriented semicircle on the left
// that bulges TOWARDS THE RIGHT (convex toward the experience cards).
export const ORBIT_PATH = 'M 40 28 C 188 158, 188 482, 40 612';
export const ORBIT_VIEWBOX_W = 210;
export const ORBIT_VIEWBOX_H = 640;

// Active station sits at the rightmost middle apex (50% along the curve)
export const ACTIVE_S = 0.5;

function orbitPosition(point, scale = 1) {
  return {
    '--orbit-x': point.x * 100 / ORBIT_VIEWBOX_W,
    '--orbit-y': point.y * 100 / ORBIT_VIEWBOX_H,
    transform: `translate(-50%, -50%) scale(${scale})`,
  };
}

// Consistent normalized arc-length spacing between Top (-1), Middle (0), Bottom (+1)
export const NODE_STEP = 0.345;

/**
 * Fallback cubic Bezier point evaluator for initial SSR/pre-measurement render
 * matching M 40 28 C 188 158, 188 482, 40 612.
 */
export function evalFallbackBezier(t) {
  const clamped = Math.max(0, Math.min(1, t));
  const u = 1 - clamped;
  const x =
    u * u * u * 40 +
    3 * u * u * clamped * 188 +
    3 * u * clamped * clamped * 188 +
    clamped * clamped * clamped * 40;
  const y =
    u * u * u * 28 +
    3 * u * u * clamped * 158 +
    3 * u * clamped * clamped * 482 +
    clamped * clamped * clamped * 612;
  return { x, y };
}

/**
 * Computes linear orbital offset delta so the timeline starts with the 1st
 * experience in the middle highlighted station, followed by the next below it,
 * and advances sequentially through the last experience on scroll.
 */
export function getOrbitalDelta(index, stageProgress) {
  return index - stageProgress;
}

/**
 * OrbitalTrack
 * Renders the right-bulging SVG semicircular timeline on the left, horizontal
 * connectors linking Top, Middle (active), and Bottom nodes to their cards,
 * an animated progress indicator, and true-circle nodes synced to the curve.
 */
const OrbitalTrack = ({
  items,
  reduced,
  progress,
  activeIndex,
  pathLength,
  indicatorPoint,
  stationPoint,
  onPathMeasured,
  onSelectNode,
}) => {
  const pathRef = useRef(null);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const totalLen = pathEl.getTotalLength();
    const steps = 240;
    const samples = [];
    for (let i = 0; i <= steps; i++) {
      const pt = pathEl.getPointAtLength((i / steps) * totalLen);
      samples.push({ x: pt.x, y: pt.y });
    }
    onPathMeasured?.({ length: totalLen, samples });
  }, [onPathMeasured]);

  return (
    <div className="relative w-[72px] sm:w-[140px] md:w-[210px] h-full shrink-0 select-none">
      {/* SVG Layer: Right-bulging curve, progress arc, and horizontal connectors */}
      <svg
        viewBox={`0 0 ${ORBIT_VIEWBOX_W} ${ORBIT_VIEWBOX_H}`}
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
        aria-label="Orbital career timeline track"
      >
        <defs>
          <linearGradient id="orbitalTrackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5DE8F" stopOpacity="0.25" />
            <stop offset="20%" stopColor="#EBD9C9" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#B52B1D" stopOpacity="1" />
            <stop offset="80%" stopColor="#8A1C10" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F5DE8F" stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id="activeConnectorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5DE8F" />
            <stop offset="40%" stopColor="#B52B1D" />
            <stop offset="100%" stopColor="#B52B1D" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Subtle outer orbital guide */}
        <path
          d={ORBIT_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
          vectorEffect="non-scaling-stroke"
          className="text-text-muted/25 dark:text-brand-yellow/15"
        />

        {/* Base right-bulging curved orbital track */}
        <path
          ref={pathRef}
          d={ORBIT_PATH}
          fill="none"
          stroke="url(#orbitalTrackGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.35"
        />

        {/* Scroll-driven illuminated progress arc along the curve */}
        {pathLength > 0 && (
          <path
            d={ORBIT_PATH}
            fill="none"
            stroke="url(#orbitalTrackGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            strokeDasharray={pathLength}
            strokeDashoffset={pathLength * (1 - Math.max(0.04, progress))}
            opacity="0.9"
          />
        )}

        {/* Horizontal connectors linking each visible node (Top, Middle, Bottom) to its card */}
        {items.map(({ exp, delta, point, opacity }) => {
          if (opacity <= 0.02) return null;
          const activeFactor = Math.max(0, 1 - Math.abs(delta));
          const lineOpacity = opacity * (0.35 + activeFactor * 0.65);
          const strokeWidth = 1.25 + activeFactor * 1.35;

          return (
            <g key={`conn-${exp.id}`} style={{ opacity: lineOpacity }}>
              {activeFactor > 0.25 && (
                <line
                  x1={point.x}
                  y1={point.y}
                  x2={ORBIT_VIEWBOX_W}
                  y2={point.y}
                  stroke="#B52B1D"
                  strokeWidth="5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity={activeFactor * 0.18}
                />
              )}
              <line
                x1={point.x}
                y1={point.y}
                x2={ORBIT_VIEWBOX_W}
                y2={point.y}
                stroke={activeFactor > 0.45 ? 'url(#activeConnectorGrad)' : '#B52B1D'}
                strokeWidth={strokeWidth}
                strokeDasharray={activeFactor > 0.45 ? undefined : '4 3'}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
      </svg>

      {/* HTML Overlay: Guarantees true circles at all responsive widths */}
      <div className="pointer-events-none absolute inset-0 [container-type:size]">
        {/* Active middle station subtle target ring */}
        <div
          aria-hidden="true"
          style={{
            left: `${(stationPoint.x / ORBIT_VIEWBOX_W) * 100}%`,
            top: `${(stationPoint.y / ORBIT_VIEWBOX_H) * 100}%`,
            transform: 'translate(-50%, -50%)',
          }}
          className="absolute w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-dashed border-[#B52B1D]/30 dark:border-brand-yellow/25"
        />

        {/* Small animated progress indicator travelling along the curve */}
        <div
          aria-hidden="true"
          style={orbitPosition(indicatorPoint)}
          className="orbit-position absolute w-2.5 h-2.5 rounded-full bg-[#F5DE8F] border border-[#B52B1D] shadow-[0_0_8px_rgba(245,222,143,0.8)]"
        />

        {/* Circular orbital nodes */}
        {items.map(({ exp, index, delta, point, opacity }) => {
          if (opacity <= 0.02) return null;
          const absDelta = Math.abs(delta);
          const activeFactor = Math.max(0, 1 - absDelta);
          const isActive = index === activeIndex && absDelta < 0.5;
          const sizePx = 14 + activeFactor * 12;

          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => onSelectNode?.(index)}
              aria-label={`View ${exp.role} at ${exp.company}`}
              style={{
                ...orbitPosition(point, sizePx / 26),
                width: 26,
                height: 26,
                opacity,
              }}
              className={`
                orbit-position pointer-events-auto absolute rounded-full flex items-center justify-center
                transition-[box-shadow,border-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B52B1D]
                ${
                  activeFactor > 0.45
                    ? 'bg-[radial-gradient(circle_at_35%_35%,#F5DE8F,#B52B1D_60%,#8A1C10)] border-2 border-[#F5DE8F] shadow-[0_0_0_5px_rgba(181,43,29,0.18),0_4px_16px_rgba(181,43,29,0.4)] z-20'
                    : 'bg-[radial-gradient(circle_at_35%_35%,#F1DAD3,#B52B1D)] border border-[#B52B1D]/50 shadow-sm z-10 hover:scale-110'
                }
              `}
            >
              {/* Pulsing outer halo on active middle node */}
              {isActive && !reduced && (
                <LazyMotion features={domAnimation}>
                  <Motion.span
                    aria-hidden="true"
                    className="absolute inset-[-7px] rounded-full bg-[#B52B1D]/25 pointer-events-none"
                    animate={{ scale: [0.95, 1.18, 0.95], opacity: [0.35, 0.7, 0.35] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </LazyMotion>
              )}
              {/* Inner core dot */}
              <span
                aria-hidden="true"
                className={`rounded-full bg-[#FBF6E8] ${
                  activeFactor > 0.45 ? 'w-2 h-2 opacity-95' : 'w-1.5 h-1.5 opacity-70'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OrbitalTrack;
