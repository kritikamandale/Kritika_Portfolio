import { useLayoutEffect } from 'react';

// The certificate strip uses this distance continuously. Only awards snap.
export const CARD_STEP = 300;

export function useCardScroll(sectionRef, reduced, render) {
  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const last = Number(section.dataset.cardCount) - 1;
    let previous;
    function update() {
      // Native scroll offsets round to device pixels, unlike layout bounds.
      const distance = Math.round(-section.getBoundingClientRect().top);
      const progress = Math.max(0, Math.min(last, distance / CARD_STEP));
      if (previous === progress) return;
      previous = progress;
      render(progress);
    }
    const resize = new ResizeObserver(() => {
      previous = undefined;
      update();
    });
    resize.observe(section);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      resize.disconnect();
      render(null);
    };
  }, [sectionRef, reduced, render]);
}

// A trackpad flick or a finger swipe sends several events. Consume its tail
// only after taking a step, and release normal scrolling at either boundary.
export function cardGestures() {
  let lastWheel = -Infinity;
  let lastMagnitude = 0;
  let wheelDirection = 0;
  let taken = false;
  let accumulated = 0;
  let touch = false;
  let swipingStrip = false;
  let lastMove = 0;
  let speed = 0;

  return (lenis, { event, deltaX, deltaY }) => {
    if (!lenis) return;
    const wheel = event.type === 'wheel';
    const direction = Math.sign(deltaY);
    // Momentum often trails off in increasingly sparse, smaller wheel events.
    const gap = event.timeStamp - lastWheel;
    const newWheel = direction !== wheelDirection || gap > 450 ||
      (gap > 160 && Math.abs(deltaY) >= lastMagnitude);
    if (event.type === 'touchstart' || (wheel && (touch || newWheel))) {
      taken = false;
      accumulated = 0;
      touch = !wheel;
    }
    if (wheel) {
      lastWheel = event.timeStamp;
      lastMagnitude = Math.abs(deltaY);
      wheelDirection = direction;
    }
    if (lenis.isStopped || event.ctrlKey || event.touches?.length > 1 ||
        event.target.closest('[data-lenis-prevent], textarea, [role="dialog"]')) return;
    if (event.type === 'touchstart') {
      swipingStrip = false;
      lastMove = event.timeStamp;
      speed = 0;
      return;
    }

    // Map sideways swipes and trackpad movement to the same continuous
    // progress as vertical scrolling, without moving past either end.
    if (swipingStrip || Math.abs(deltaX) > Math.abs(deltaY)) {
      const strip = event.target.closest('#certificates[data-card-count]');
      if (strip && !event.target.closest('nav')) {
        const top = strip.getBoundingClientRect().top;
        const length = (Number(strip.dataset.cardCount) - 1) * CARD_STEP;
        if (top <= 2 && top >= -length - 2) {
          if (event.cancelable) event.preventDefault();
          swipingStrip = !wheel && event.type !== 'touchend';
          const start = window.scrollY + top;
          let delta = deltaX;
          if (swipingStrip) {
            const elapsed = Math.max(12, event.timeStamp - lastMove);
            speed = speed * 0.4 + (deltaX / elapsed) * 0.6;
            lastMove = event.timeStamp;
          } else if (!wheel) {
            // Carry a quick flick forward, but stop if the finger paused.
            delta = event.timeStamp - lastMove < 100 ? speed * 360 : 0;
          }
          const target = Math.max(start, Math.min(start + length, lenis.targetScroll + delta));
          lenis.scrollTo(target, { programmatic: false, lerp: swipingStrip ? 1 : lenis.options.lerp });
          return false;
        }
      }
    }
    if (taken) {
      if (event.cancelable) event.preventDefault();
      return false;
    }
    if (!direction || Math.abs(deltaX) > Math.abs(deltaY)) return;

    for (const section of document.querySelectorAll('[data-card-snap]')) {
      const last = Number(section.dataset.cardCount) - 1;
      const top = section.getBoundingClientRect().top;
      const end = top + last * CARD_STEP;
      const y = window.scrollY;
      const start = y + top;
      const entering = direction > 0 ? top > 2 : end < -2;
      if (direction > 0 ? end <= 2 : top >= -2) continue;

      if (entering) {
        const distance = direction > 0 ? top : -end;
        // Catch large wheel deltas and swipe inertia at the first/last card.
        const travel = event.type === 'touchend'
          ? Math.abs(lenis.velocity) ** lenis.options.touchInertiaExponent
          : Math.abs(deltaY);
        if (distance > travel + Math.abs(lenis.targetScroll - y) + 1) continue;
      }
      if (event.cancelable) event.preventDefault();
      accumulated += deltaY;
      if (Math.abs(accumulated) < (wheel ? 4 : 18) && event.type !== 'touchend') return false;

      const position = -top / CARD_STEP;
      const index = direction > 0 ? Math.floor(position + 0.01) + 1 : Math.ceil(position - 0.01) - 1;
      const target = start + Math.max(0, Math.min(last, index)) * CARD_STEP;
      taken = true;
      lenis.scrollTo(target, {
        duration: 0.432,
        easing: t => t * t * (3 - 2 * t),
      });
      return false;
    }
  };
}
