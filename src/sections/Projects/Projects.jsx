import { getImageProps } from 'next/image';
// src/sections/Projects/Projects.jsx
// ============================================================
// PROJECTS SECTION - Asymmetric Bento Grid
// ── Edit: PROJECTS array below ─────────────────────────────
// ============================================================

import React from 'react';
import SectionWrapper from '../../components/SectionWrapper/SectionWrapper';
import RevealGroup from '../../components/RevealGroup/RevealGroup';



const { props: laptop } = getImageProps({
  src: '/laptop_mockup_transparent.webp',
  alt: '',
  width: 1200,
  height: 655,
  sizes: '(min-width: 1024px) min(calc(48vw - 5.88rem), 578px), (min-width: 640px) min(calc(100vw - 5rem), 700px), calc(100vw - 4rem)',
});

const PROJECTS = [
  {
    id: 'p6',
    color: 'teal',
    title: 'SKINEST',
    subtitle: 'DERMATOLOGIST-GRADE SKINCARE AI',
    image: '/kritika-mandale-project-skin-analysis.png',
    imageAlt: 'Skinest landing page for AI-powered skin analysis and personalized skincare recommendations',
    imagePosition: 'left top',
    dimensions: [1897, 869],
    desc: 'AI-powered skin analysis platform personalized for Indian skin tones. Features live camera skin scanning, smart product recommendations, a dermatologist review queue, and privacy-first image processing.',
    tags: ['Next.js 14', 'FastAPI', 'TensorFlow.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/kritikamandale/skin-analysis-platform',
    liveUrl: 'https://skiinest.vercel.app/',
    featured: true,
  },
  {
    id: 'p2',
    color: 'blue',
    title: 'OFFROAD SEGMENTATION',
    subtitle: 'AUTONOMOUS TERRAIN SEGMENTATION',
    image: '/kritika-mandale-project-offroad-segmentation.png',
    imageAlt: 'Offroad terrain segmentation dashboard showing terrain masks, traversability maps and safety scores',
    dimensions: [1918, 858],
    desc: 'Hackathon-winning real-time offroad terrain segmentation system. Supports photo, video, and webcam inputs with automated traversability map generation and safety scoring for autonomous navigation.',
    tags: ['PyTorch', 'SMP', 'Albumentations', 'Gemini API', 'Python'],
    githubUrl: 'https://github.com/kritikamandale/HackDaysNagpur',
    liveUrl: 'https://huggingface.co/spaces/Critika/offroad-terrain-segmentation',
    featured: true,
  },
  {
    id: 'p7',
    color: 'maroon',
    title: 'MILAP',
    subtitle: 'AI-POWERED SMART EVENT PLATFORM',
    image: '/kritika-mandale-project-milap.png',
    imageAlt: 'Milap event-planning homepage for discovering vendors and organizing celebrations',
    dimensions: [1024, 465],
    desc: 'AI-powered smart event platform connecting hosts with 10,000+ verified vendors across India. Features an AI event planning assistant, automated vendor discovery filters, budget estimation tools, and guest RSVP management.',
    tags: ['Next.js 15', 'TypeScript', 'Groq AI', 'Framer Motion', 'Prisma', 'Tailwind CSS'],
    githubUrl: 'https://github.com/kritikamandale/milap',
    liveUrl: 'https://milaap-five.vercel.app/',
    featured: true,
  },
];

const ProjectCard = ({ project }) => {
  const {
    title, subtitle, desc, tags, liveUrl, githubUrl, featured, image, imagePosition
  } = project;
  const [width, height] = project.dimensions;
  // The screen spans 44.28% of the laptop, capped at 700px.
  const { props: screen } = getImageProps({
    src: image.replace(/\.png$/, '.webp'),
    alt: project.imageAlt,
    width,
    height,
    sizes: '(min-width: 1024px) min(calc(21.25vw - 2.6rem), 256px), (min-width: 640px) min(calc(44.28vw - 2rem), 310px), calc(44.28vw - 1.8rem)',
  });

  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-dark-alt transition-all duration-300 ease-smooth hover:-translate-y-1.5 hover:shadow-card-hover hover:border-black/25 dark:hover:border-white/25 flex flex-col lg:flex-row w-full"
      tabIndex={0}
      aria-label={title}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute z-30 top-4 left-4 sm:top-5 sm:left-5">
           <span className="bg-brand-red text-white text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-pill shadow-[0_4px_12px_rgba(176,38,24,0.3)]">
             ✦ Featured
           </span>
        </div>
      )}

      {/* Left Image / Mockup Column */}
      <div className="relative w-full lg:w-[48%] flex-shrink-0 overflow-hidden bg-surface-2-light dark:bg-surface-2-dark flex items-center justify-center p-4 lg:p-6">
        <div className="relative w-[115%] sm:w-[110%] lg:w-[125%] max-w-[700px] mx-auto group-hover:-translate-y-1 transition-transform duration-500">
          {/* Screen Content */}
          <div
            className="absolute z-0 overflow-hidden bg-white"
            style={{
              top: '13.35%',
              left: '27.88%',
              width: '44.28%',
              height: '48.83%',
            }}
          >
            <picture className="block w-full h-full">
              <source srcSet={screen.srcSet} sizes={screen.sizes} type="image/webp" />
              <img
                src={image}
                alt={screen.alt}
                width={width}
                height={height}
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-700 group-hover:brightness-110"
                style={{ objectPosition: imagePosition || 'center top' }}
              />
            </picture>
          </div>

          <img
            {...laptop}
            aria-hidden="true"
            className="relative z-10 w-full h-auto pointer-events-none drop-shadow-lg transform-gpu [backface-visibility:hidden]"
          />
        </div>
      </div>

      {/* Right Content Column */}
      <div className="p-6 lg:p-8 flex flex-col justify-center gap-3.5 flex-grow z-10 bg-bg-light dark:bg-bg-dark-alt w-full lg:w-[52%]">
        
        {/* Main Titles */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold text-brand-orange uppercase tracking-[0.15em]">{subtitle}</span>
          <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary dark:text-text-dark-primary leading-tight uppercase tracking-tight">{title}</h3>
        </div>

        {/* 2-3 Lines Description */}
        <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">{desc}</p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-1">
          {tags.map((tag) => (
             <span key={tag} className="text-[10px] sm:text-[11px] font-medium text-accent dark:text-brand-yellow bg-accent/8 dark:bg-brand-yellow/10 border border-accent/15 dark:border-brand-yellow/20 px-2 py-[1px] sm:px-2.5 sm:py-0.5 rounded-full uppercase tracking-normal sm:tracking-wider">{tag}</span>
          ))}
        </div>

        {/* Buttons: View on GitHub and Live Demo */}
        <div className="flex flex-wrap gap-2 sm:gap-3 pt-2 mt-1 items-center">
          {githubUrl && (
            <a href={githubUrl} aria-label={`GitHub repository for ${title}`} className="text-[11px] sm:text-[13px] font-bold no-underline inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-pill border-2 border-transparent text-white bg-[#3A2418] shadow-md transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-0.5 hover:bg-[#251608] hover:shadow-lg" target="_blank" rel="noopener noreferrer">
              ↗ View on GitHub
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} aria-label={`Live demo of ${title}`} className="text-[11px] sm:text-[13px] font-bold no-underline inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-pill border-2 border-transparent text-white bg-[#B02618] shadow-md transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-0.5 hover:bg-[#8A1C10] hover:shadow-lg" target="_blank" rel="noopener noreferrer">
              ↗ Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  return (
    <SectionWrapper
      id="projects"
      label="My Portfolio"
      title="My Projects"
      subtitle="Engineering intelligent systems at the intersection of AI, Full-Stack, and High-Performance Web."
    >
      <RevealGroup staggerDelay={90} className="flex flex-col gap-8 lg:gap-10 mt-4">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </RevealGroup>

      {/* Buttons row */}
      <div className="mt-16 flex flex-col items-center gap-5 w-full">
        <a
          href="https://github.com/kritikamandale"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] font-bold no-underline inline-flex items-center gap-2 px-8 py-3 rounded-pill border-2 border-text-primary/25 dark:border-text-dark-primary/25 text-text-primary dark:text-text-dark-primary bg-surface-2-light dark:bg-surface-2-dark shadow-md transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1 hover:border-text-primary dark:hover:border-text-dark-primary hover:shadow-lg"
        >
          ↗ View All Projects on GitHub
        </a>
      </div>
    </SectionWrapper>
  );
};

export default Projects;

