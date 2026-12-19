'use client';

import { useEffect, useRef } from 'react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import './section-corners.css';

const corners = [
  {
    side: 'left', box: '0 0 320 235',
    wash: 'M-30 -30H316C312 28 211 16 189 66S168 155 109 166 42 239 -30 217Z',
    line: 'M-14 261C76 249 47 166 115 139S208 113 207 73 279 44 324 -10',
    trail: 'M-9 226Q35 225 52 182T108 127',
    x: 115, y: 139, radius: 5.25, duration: '7s',
  },
  {
    side: 'right', box: '880 0 320 235',
    wash: 'M937 -30H1230V255C1166 268 1176 186 1123 154S1090 77 1020 64 964 24 937 -30Z',
    line: 'M1074 -10C1034 66 1124 60 1149 128S1185 187 1214 188',
    trail: 'M1117 -8Q1084 30 1126 58T1166 108',
    x: 1149, y: 128, radius: 4.25, duration: '5s',
  },
];

const heroCorners = [...corners, ...corners.map(corner => ({ ...corner, bottom: true }))];

export default function SectionCorners({ section }) {
  const reduced = usePrefersReducedMotion();
  const layer = useRef(null);
  useEffect(() => {
    if (reduced) return;
    const graphics = layer.current.querySelectorAll('svg');
    if (!('IntersectionObserver' in window)) {
      graphics.forEach(svg => svg.classList.add('corner-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle('corner-visible', isIntersecting);
        if (isIntersecting) target.unpauseAnimations?.();
        else target.pauseAnimations?.();
      }
    });
    graphics.forEach(svg => observer.observe(svg));
    return () => {
      observer.disconnect();
      graphics.forEach(svg => {
        svg.classList.remove('corner-visible');
        svg.unpauseAnimations?.();
      });
    };
  }, [reduced]);

  const layout = section === 'hero' ? heroCorners : corners;
  return (
    <div ref={layer} className="section-corner-layer" aria-hidden="true">
      {layout.map(({ side, bottom, box, wash, line, trail, x, y, radius, duration }) => {
        const pathId = section + '-curve-' + (bottom ? 'bottom-' : '') + side;
        return (
          <svg key={pathId} className={`section-corner corner-${side}${bottom ? ' corner-bottom' : ''}`} viewBox={box}
            aria-hidden="true" focusable="false">
            <path d={wash} fill="#EBD9C9" opacity=".55" />
            <g fill="none" stroke="currentColor" opacity=".8">
              <path id={pathId} d={line} vectorEffect="non-scaling-stroke" />
              <path className="corner-shine" d={line} pathLength="100" stroke="#f4bd83"
                strokeWidth="2" strokeLinecap="round" strokeDasharray="9 91" />
              <path d={trail} strokeWidth="2.5" strokeLinecap="round" strokeDasharray=".1 7" />
            </g>
            <circle cx={reduced ? x : 0} cy={reduced ? y : 0} r={radius}
              fill="currentColor" className="section-corner-dot">
              {!reduced && (
                <animateMotion dur={duration} begin="-5s" repeatCount="indefinite" calcMode="paced">
                  <mpath href={'#' + pathId} />
                </animateMotion>
              )}
            </circle>
          </svg>
        );
      })}
    </div>
  );
}
