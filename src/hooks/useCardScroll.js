import { useLayoutEffect } from 'react';

// Both animations follow the continuous page offset in pixels per card.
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

// Let Lenis handle momentum and page boundaries for both input axes.
export function cardGestures() {
  let touchAxis;
  return data => {
    const { event, deltaX, deltaY } = data;
    const wheel = event.type === 'wheel';
    if (event.type === 'touchstart') touchAxis = undefined;
    if (event.ctrlKey || event.touches?.length > 1 || (!deltaX && !deltaY)) return;

    const sideways = Math.abs(deltaX) > Math.abs(deltaY);
    if (!wheel && touchAxis === undefined) touchAxis = sideways ? 'x' : 'y';
    if (wheel ? !sideways : touchAxis !== 'x') return;

    const strip = event.target.closest?.('#certificates[data-card-count]');
    if (!strip || event.target.closest('[role="dialog"], [data-lenis-prevent]')) return;

    // Translate sideways input into page distance without snapping or clamping
    // to the last card. The same Lenis gesture can continue past either end.
    data.deltaY = deltaX;
    data.deltaX = 0;
  };
}
