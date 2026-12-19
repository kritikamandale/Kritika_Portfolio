'use client';

import { useLayoutEffect, useRef } from 'react';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { GRID_COLS, GRID_ROWS } from './pixelPandaSprite';
import { drawPanda, HEIGHT, PAD, WIDTH } from './pandaActivities';

const CELL = 3.6;
const W = GRID_COLS * CELL;
const H = GRID_ROWS * CELL;
const messages = {
  hero: 'Hi! Welcome ♡',
  about: 'Meet Kritika!',
  projects: 'Tiny paws, big builds!',
  experience: 'Off to work!',
  github: 'One more commit!',
  stack: 'Look, no hands!',
  achievements: 'We did it!',
  certificates: 'Class dismissed!',
  contact: 'Mail time!',
  sent: 'Message sent! ♡',
};
const sceneMessage = scene => messages[scene === 'footer' ? 'contact' : scene];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

export default function PixelPanda({ active, visible, rail }) {
  const syncSection = useRef(null);
  const anchor = useRef(null);
  const button = useRef(null);
  const canvas = useRef(null);
  const bubble = useRef(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const list = rail.current;
    const pet = button.current;
    const message = bubble.current;
    const ctx = canvas.current.getContext('2d');
    if (!ctx) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let section = '';
    let scene = '';
    let tick = 0;
    let idleSince = performance.now();
    let celebratingUntil = 0;
    let hideAt = 0;
    let pointer = null;
    let droppedUntil = 0;
    let x = 0;
    let y = 0;
    let home = 0;
    let homeY = 0;
    let floor, origin;
    let jumpId = 0;
    let measureId = 0;
    let lastDrawing = '';

    let messageHalf = 0;
    function place(scale = 1) {
      pet.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${1 / scale}, ${scale})`;
      const center = origin + x + W / 2;
      if (!message.hidden) {
        const offset = clamp(center, messageHalf, innerWidth - messageHalf) - center;
        message.style.translate = offset + 'px';
      }
    }

    function say(text, duration = 2400) {
      message.textContent = text;
      message.hidden = false;
      messageHalf = message.offsetWidth / 2 + 6;
      hideAt = performance.now() + duration;
      place();
    }

    function paint(now, walking = false) {
      const activity = now < celebratingUntil ? 'sent' : section;
      const sleeping = !pointer && !droppedUntil && now - idleSince >= 20000;
      if (activity !== scene) {
        scene = activity;
        tick = 0;
        pet.dataset.activity = scene;
        pet.setAttribute('aria-label', 'Pixel panda: ' + sceneMessage(scene) + ' Click for a message or drag to play.');
        message.hidden = true;
        if (scene === 'sent') say(messages.sent, 3000);
        if (scene === 'hero') say(messages.hero, 3400);
      }
      if (sleeping && !message.hidden && message.textContent !== 'Z z z') message.hidden = true;
      if (sleeping && message.hidden) say('Z z z', Infinity);
      if (now >= hideAt || (!sleeping && hideAt === Infinity)) message.hidden = true;
      let frame = 'idle';
      if (sleeping) frame = 'sleep';
      else if (walking) frame = tick % 4 < 2 ? 'walkA' : 'walkB';
      else if (!reduced && tick % 38 === 35) frame = 'blink';
      const phase = reduced || sleeping ? 0 : tick;
      const drawing = `${scene}:${frame}:${phase}`;
      if (drawing !== lastDrawing) {
        drawPanda(ctx, scene, phase, frame, reduced);
        lastDrawing = drawing;
      }
    }

    function jump() {
      cancelAnimationFrame(jumpId);
      const fromX = x;
      const fromY = y;
      const start = performance.now();
      const distance = Math.abs(home - x);
      const duration = 520 + Math.min(220, distance * 0.35);
      const height = Math.min(105, 60 + distance * 0.12, innerHeight * 0.2);

      function animate(now) {
        const t = clamp((now - start) / duration, 0, 1);
        // A brief crouch, a parabolic flight, then a soft landing.
        const flight = clamp((t - 0.12) / 0.7, 0, 1);
        x = fromX + (home - fromX) * flight;
        y = fromY + (homeY - fromY) * flight - 4 * height * flight * (1 - flight);
        let scale = 1;
        if (t < 0.12) scale -= 0.14 * Math.sin(Math.PI * t / 0.12);
        if (t > 0.82) scale -= 0.17 * Math.sin(Math.PI * (t - 0.82) / 0.18);
        place(scale);
        jumpId = t < 1 ? requestAnimationFrame(animate) : 0;
      }
      jumpId = requestAnimationFrame(animate);
    }

    function measure(reveal = false) {
      const bounds = anchor.current.getBoundingClientRect();
      origin = bounds.left;
      floor = bounds.bottom;
      const link = list.querySelector('[aria-current]');
      if (!link) return;
      const next = list.dataset.section;
      const changed = next !== section;
      const first = !section;
      section = next;

      if (section === 'hero' && list.style.visibility === 'hidden') {
        home = Math.max(30, innerWidth * 0.18 - W / 2) - origin;
        homeY = innerHeight - floor - 18;
        list.scrollLeft = 0;
      } else {
        let box = link.getBoundingClientRect();
        // Keep the active label in the rail without scrolling the document.
        if ((changed || reveal) && (box.left < origin + 10 || box.right > bounds.right - 10)) {
          list.scrollLeft += box.left + box.width / 2 - origin - bounds.width / 2;
          box = link.getBoundingClientRect();
        }
        home = clamp(box.left + box.width / 2 - origin - W / 2, 0, bounds.width - W);
        homeY = 0;
      }

      if (changed) {
        idleSince = performance.now();
        if (section !== 'contact') celebratingUntil = 0;
        if (!pointer) droppedUntil = 0;
        paint(idleSince);
      }
      if (pointer || droppedUntil) return;
      if (changed && !first && !reduced && section !== 'hero') {
        jump();
      } else if (!jumpId || section === 'hero') {
        cancelAnimationFrame(jumpId);
        jumpId = 0;
        x = home;
        y = homeY;
        place();
      }
    }

    function scheduleMeasure(event) {
      cancelAnimationFrame(measureId);
      measureId = requestAnimationFrame(() => measure(event.target !== list));
    }

    function step() {
      const now = performance.now();
      if (document.hidden || pointer) return;
      let walking = false;
      if (droppedUntil && now >= droppedUntil) {
        const dx = home - x;
        const dy = homeY - y;
        const distance = Math.hypot(dx, dy);
        if (distance <= 16 || reduced) {
          droppedUntil = 0;
          measure();
        } else {
          x += dx * 16 / distance;
          y += dy * 16 / distance;
          walking = true;
        }
      }
      if (walking) place();
      if (!reduced) tick++;
      paint(now, walking);
    }

    function wake() {
      idleSince = performance.now();
    }
    function down(event) {
      if (event.button !== 0 || pointer) return;
      wake();
      if (jumpId) {
        cancelAnimationFrame(jumpId);
        jumpId = 0;
        droppedUntil = performance.now();
      }
      pet.setPointerCapture(event.pointerId);
      pointer = { id: event.pointerId, startX: event.clientX, startY: event.clientY, x, y, moved: false };
      message.hidden = true;
    }
    function move(event) {
      if (event.pointerId !== pointer?.id) return;
      const dx = event.clientX - pointer.startX;
      const dy = event.clientY - pointer.startY;
      if (!pointer.moved && Math.hypot(dx, dy) < 4) return;
      pointer.moved = true;
      x = clamp(pointer.x + dx, -origin, innerWidth - origin - W);
      y = clamp(pointer.y + dy, H - floor, innerHeight - floor);
      place();
    }
    function release(event) {
      if (event.pointerId !== pointer?.id) return;
      const moved = pointer.moved;
      pointer = null;
      if (moved) {
        droppedUntil = performance.now() + 1500;
        say('Wheee! ♡', 1400);
      } else say(sceneMessage(scene));
    }

    syncSection.current = () => measure(true);
    const timer = setInterval(step, 100);
    const observer = new ResizeObserver(scheduleMeasure);
    const bubbleSize = new ResizeObserver(() => {
      if (!message.hidden) {
        messageHalf = message.offsetWidth / 2 + 6;
        place();
      }
    });
    bubbleSize.observe(message);
    observer.observe(document.body);
    observer.observe(anchor.current);
    window.addEventListener('resize', scheduleMeasure, options);
    list.addEventListener('scroll', scheduleMeasure, options);
    for (const event of ['scroll', 'pointermove', 'keydown', 'pointerdown']) {
      window.addEventListener(event, wake, options);
    }
    window.addEventListener('portfolio-contact-sent', () => {
      wake();
      celebratingUntil = performance.now() + 4200;
      paint(performance.now());
    }, options);
    pet.addEventListener('pointerdown', down, options);
    pet.addEventListener('pointermove', move, options);
    pet.addEventListener('lostpointercapture', release, options);
    pet.addEventListener('click', event => {
      if (event.detail === 0) say(sceneMessage(scene));
    }, options);

    return () => {
      controller.abort();
      observer.disconnect();
      bubbleSize.disconnect();
      cancelAnimationFrame(measureId);
      cancelAnimationFrame(jumpId);
      syncSection.current = null;
      clearInterval(timer);
    };
  }, [rail, reduced]);

  useLayoutEffect(() => {
    syncSection.current?.();
  }, [active, visible, reduced]);

  return (
    <div ref={anchor} className="absolute inset-x-0 bottom-full pointer-events-none">
      <button type="button" ref={button} aria-label="Pixel panda"
        className="absolute bottom-0 left-0 pointer-events-auto cursor-grab active:cursor-grabbing touch-none select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        style={{ width: W, height: H, transformOrigin: 'center bottom' }}>
        <canvas ref={canvas} aria-hidden="true" width={WIDTH} height={HEIGHT}
          style={{ position: 'absolute', bottom: 0, left: -PAD * CELL, width: WIDTH * CELL, height: HEIGHT * CELL, imageRendering: 'pixelated', pointerEvents: 'none' }} />
        <span ref={bubble} hidden aria-hidden="true"
          className="absolute bottom-[calc(100%+24px)] left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap px-2.5 py-1.5 bg-white border-2 border-text-primary font-mono text-[11px] font-medium text-text-primary" />
      </button>
    </div>
  );
}
