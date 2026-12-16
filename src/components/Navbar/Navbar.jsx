'use client';
// src/components/Navbar/Navbar.jsx
// ============================================================
// NAVBAR COMPONENT
// Floating pill nav with smooth active section detection via
// IntersectionObserver. Includes mobile hamburger menu.
// ============================================================

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Button from '../Button/Button';
import PixelPanda from './PixelPanda';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
];

const Navbar = () => {
  const pathname = usePathname();
  const [active, setActive] = useState('hero');
  const [menuOpen, setMenu] = useState(false);
  const [navOpacity, setNavOpacity] = useState(0);

  // All links are hash-based and scroll within the homepage. When we're not on
  // the homepage, hash links need a leading "/" so they navigate home first.
  const resolveHref = (href) => (href.startsWith('#') && pathname !== '/' ? `/${href}` : href);
  const isLinkActive = (link) => active === link.href.slice(1);

  /* ── Smooth scroll-driven reveal on homepage ── */
  useEffect(() => {
    if (pathname !== '/') return;

    const updateOpacity = () => {
      const scrollY = window.scrollY || 0;
      const start = 20;
      const statsEl = document.getElementById('about-stats');
      const end = statsEl
        ? Math.max(400, scrollY + statsEl.getBoundingClientRect().bottom - window.innerHeight + 40)
        : Math.max(400, window.innerHeight * 0.9);
      const next = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, end - start)));
      setNavOpacity(next);
    };

    const rafId = requestAnimationFrame(updateOpacity);
    window.addEventListener('scroll', updateOpacity, { passive: true });
    window.addEventListener('resize', updateOpacity, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateOpacity);
      window.removeEventListener('resize', updateOpacity);
    };
  }, [pathname]);

  /* ── Active section detection ── */
  useEffect(() => {
    // Old browsers without IntersectionObserver: skip active-link tracking
    // rather than throwing - the nav itself still works fine without it.
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = NAV_LINKS.filter((l) => !l.route).map((l) => l.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* ── Close mobile menu on resize ── */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenu(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleMobileLink = () => {
    setMenu(false);
  };

  const effectiveOpacity = menuOpen || pathname !== '/' ? 1 : navOpacity;
  const isInteractive = effectiveOpacity > 0.05;

  return (
    <nav
      className={`fixed left-1/2 -translate-x-1/2 z-[100] w-max max-w-[calc(100%-2rem)] md:max-w-none md:w-max max-md:w-[calc(100%-2rem)] transition-opacity duration-150 ease-out bottom-5 ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      style={{ opacity: effectiveOpacity }}
      aria-hidden={!isInteractive}
      aria-label="Primary navigation"
    >
      <div className="flex items-center justify-between gap-5 sm:gap-7 px-6 sm:px-8 py-2.5 sm:py-3 bg-gradient-to-r from-[#B02618] to-[#8A1C10] backdrop-blur-md rounded-full shadow-lg border-none">
        {/* Logo */}
        <a href={resolveHref('#hero')} className="font-heading text-sm sm:text-base font-bold text-white tracking-[-0.02em] flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md">
          ✦ <span>kritikalog</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-2" role="list">
          {NAV_LINKS.map((link) => {
            const { label, href } = link;
            const isActive = isLinkActive(link);
            return (
              <li key={href}>
                <a
                  href={resolveHref(href)}
                  className={`
                    text-xs sm:text-sm px-3.5 py-1.5 rounded-full transition-colors duration-250 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white
                    ${isActive
                      ? 'text-white bg-white/20 font-bold'
                      : 'font-semibold text-white/90 hover:text-white hover:bg-white/20'
                    }
                  `}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3.5">
          <div className="w-[1px] h-5 bg-white/30 shrink-0 mx-1" />
          <a
            href="/Kritika_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm whitespace-nowrap px-4 py-1.5 rounded-full font-bold border border-white/40 text-white hover:bg-white/20 transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Resume ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`
            md:hidden flex flex-col gap-[5px] cursor-pointer p-2 rounded-md transition-colors duration-250 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white
          `}
          onClick={() => setMenu((p) => !p)}
          aria-label="Toggle mobile menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`block w-[22px] h-[2px] bg-white rounded-sm transition-all duration-250 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block w-[22px] h-[2px] bg-white rounded-sm transition-all duration-250 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-[22px] h-[2px] bg-white rounded-sm transition-all duration-250 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Panda mascot - resting on the top edge of the pill. Placed BEFORE
          the mobile menu in the DOM (both are position:absolute with no
          z-index) so the menu still paints on top of it when open. */}
      <PixelPanda />

      {/* Mobile dropdown menu (opens UPWARDS) */}
      <div
        id="mobile-menu"
        className={`
          ${menuOpen ? 'flex' : 'hidden'}
          absolute bottom-[calc(100%+0.5rem)] left-0 right-0 
          bg-white/98 dark:bg-bg-dark/98 backdrop-blur-md rounded-xl 
          shadow-clay dark:shadow-none p-4 flex-col gap-1 
          border border-border-light dark:border-border-dark
          max-h-[60vh] overflow-y-auto
        `}
        role="menu"
      >
        {NAV_LINKS.map((link) => {
          const { label, href } = link;
          const isActive = isLinkActive(link);
          return (
            <a
              key={href}
              href={resolveHref(href)}
              className={`
                text-base px-4 py-3 rounded-lg transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange
                ${isActive
                  ? 'text-brand-red bg-brand-orange/10 font-semibold'
                  : 'font-medium text-text-secondary dark:text-text-dark-secondary hover:text-brand-red hover:bg-brand-orange/10'
                }
              `}
              onClick={handleMobileLink}
              role="menuitem"
            >
              {label}
            </a>
          );
        })}
        <div className="mt-2 pt-2 border-t border-border-light dark:border-border-dark">
          <Button
            variant="ghost"
            size="sm"
            href="/Kritika_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full justify-center"
          >
            Resume ↗
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
