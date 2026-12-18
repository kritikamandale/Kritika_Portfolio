'use client';

import { useEffect, useRef } from 'react';
import './cursor.css';

const interactive = 'a[href], button, [role="button"], [data-hover], .cursor-pointer, summary';
const excluded = 'input, textarea, select, [contenteditable], :disabled, .cursor-grab, .cursor-not-allowed';

export default function Cursor() {
  const particles = useRef(null);
  const halo = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)'
    );
    const layer = particles.current;
    const glow = halo.current;
    let lastPoint;

    function emit(x, y, dx, dy, size, duration, kind = 'star') {
      // Bound the trail even during rapid clicks or on high-polling mice.
      if (layer.childElementCount >= 56) layer.firstElementChild.remove();
      const particle = document.createElement('span');
      particle.className = kind;
      particle.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px`;
      layer.append(particle);
      const animation = particle.animate([
        { opacity: 0, transform: 'scale(.2)' },
        { opacity: 1, offset: 0.15 },
        { opacity: 0, transform: `translate(${dx}px, ${dy}px) rotate(100deg) scale(1.3)` },
      ], { duration, easing: 'ease-out' });
      animation.onfinish = () => particle.remove();
    }

    function move(event) {
      const { clientX: x, clientY: y, timeStamp: time } = event;
      if (!motion.matches || event.pointerType !== 'mouse' || event.target.closest(excluded)) {
        hide();
        return;
      }
      glow.hidden = !event.target.closest(interactive);
      if (!glow.hidden) glow.style.transform = `translate(${x}px, ${y}px)`;
      if (event.type !== 'pointermove' || event.buttons) return;
      if (lastPoint && (time - lastPoint.time < 45 || Math.hypot(x - lastPoint.x, y - lastPoint.y) < 10)) return;
      lastPoint = { x, y, time };
      emit(x, y, Math.random() * 28 - 14, 16 + Math.random() * 24,
        7 + Math.random() * 7, 1200 + Math.random() * 600);
    }

    function click(event) {
      if (!motion.matches || event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest(excluded)) return;
      const { clientX: x, clientY: y } = event;
      emit(x, y, 0, 0, 36, 450, 'ripple');
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;
        const distance = i % 2 ? 36 : 52;
        emit(x, y, Math.cos(angle) * distance, Math.sin(angle) * distance, i % 2 ? 10 : 15, 700);
      }
    }

    function hide() {
      glow.hidden = true;
      lastPoint = undefined;
    }

    function reset() {
      hide();
      layer.replaceChildren();
    }

    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    document.addEventListener('pointermove', move, options);
    document.addEventListener('pointerover', move, options);
    document.addEventListener('pointerdown', click, options);
    document.documentElement.addEventListener('pointerleave', hide, options);
    window.addEventListener('blur', reset, options);
    motion.addEventListener('change', reset, options);
    return () => {
      controller.abort();
      reset();
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-sparkles">
      <div ref={particles} />
      <div ref={halo} className="cursor-halo" hidden />
    </div>
  );
}
