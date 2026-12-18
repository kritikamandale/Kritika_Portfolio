'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import PixelPanda from './PixelPanda';

const NAV_LINKS = [
  ['hero', 'Home'],
  ['about', 'About'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['github', 'GitHub'],
  ['stack', 'My Stack'],
  ['achievements', 'Achievements'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState('hero');
  const rail = useRef(null);
  const [reveal, setReveal] = useState(0);
  const opacity = pathname === '/' ? reveal : 1;
  const selected = active === 'footer' ? 'contact' : active;

  useEffect(() => {
    if (pathname !== '/') return;

    function updateNav() {
      // Read live positions so pinned and lazy-loaded sections count too.
      const height = window.innerHeight;
      const line = Math.max(114, height * 0.25);
      const aboutTop = document.getElementById('about')?.getBoundingClientRect().top ?? height;
      // Fade only as About travels from the bottom edge to the active line.
      const progress = (height - aboutTop) / Math.max(1, height - line);
      setReveal(Math.min(1, Math.max(0, progress)));

      const footer = document.getElementById('footer')?.getBoundingClientRect();
      const atFooter = footer && (footer.bottom <= height + 32 || footer.top <= line);
      const current = NAV_LINKS.findLast(([id]) =>
        document.getElementById(id)?.getBoundingClientRect().top <= line
      );
      setActive(atFooter ? 'footer' : current?.[0] ?? 'hero');
    }

    updateNav();
    const observer = new ResizeObserver(updateNav);
    observer.observe(document.body);
    window.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateNav);
      window.removeEventListener('resize', updateNav);
    };
  }, [pathname]);

  return (
    <nav aria-label="Primary navigation"
      className="fixed left-1/2 -translate-x-1/2 bottom-5 z-[100] w-max max-w-[calc(100%_-_1.5rem)] pointer-events-none">
      <ul ref={rail} role="list" data-lenis-prevent-horizontal data-section={active}
        style={{ opacity, visibility: opacity > 0 ? 'visible' : 'hidden', scrollbarWidth: 'none' }}
        className="pointer-events-auto flex items-center gap-1 overflow-x-auto overscroll-x-contain rounded-full bg-gradient-to-r from-[#B02618] to-[#8A1C10] shadow-lg px-4 py-1.5 md:py-2">
        {NAV_LINKS.map(([id, label]) => (
          <li key={id} className="shrink-0">
            <a href={(pathname === '/' ? '#' : '/#') + id}
              aria-current={id === selected ? 'location' : undefined}
              className="flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full px-3 xl:px-3.5 text-sm font-semibold text-white hover:bg-white/15 aria-[current=location]:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <PixelPanda active={active} visible={opacity > 0} rail={rail} />
    </nav>
  );
}
