/* eslint-disable no-unused-vars */
'use client';
// src/sections/Stack/Stack.jsx
import React from 'react';
import { LazyMotion, domAnimation, m as motion } from 'framer-motion';
import SectionWrapper from '../../components/SectionWrapper/SectionWrapper';

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiPostman,
  SiFastapi,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiSupabase,
  SiLinux,
  SiPytorch,
  SiTensorflow,
  SiOptuna,
  SiPython,
  SiC,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiJupyter,
  SiGooglecolab,
  SiKaggle,
} from 'react-icons/si';

import { TbApi, TbBinaryTree, TbBrain, TbNetwork, TbPlugConnected, TbSql } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';

const ICONS = {
  React: () => <SiReact className="w-8 h-8 text-[#61DAFB] shrink-0" />,
  Nextjs: () => <SiNextdotjs className="w-8 h-8 text-black dark:text-white shrink-0" />,
  TypeScript: () => <SiTypescript className="w-8 h-8 text-[#3178C6] shrink-0" />,
  JavaScript: () => <SiJavascript className="w-8 h-8 text-[#F7DF1E] shrink-0" />,
  Tailwind: () => <SiTailwindcss className="w-8 h-8 text-[#06B6D4] shrink-0" />,
  FramerMotion: () => <SiFramer className="w-8 h-8 text-[#0055FF] dark:text-white shrink-0" />,
  Nodejs: () => <SiNodedotjs className="w-8 h-8 text-[#5FA04E] shrink-0" />,
  Expressjs: () => <SiExpress className="w-8 h-8 text-black dark:text-white shrink-0" />,
  RestAPI: () => <TbApi className="w-9 h-9 text-[#B02618] shrink-0" />,
  Postman: () => <SiPostman className="w-8 h-8 text-[#FF6C37] shrink-0" />,
  FastAPI: () => <SiFastapi className="w-8 h-8 text-[#009688] shrink-0" />,
  APIIntegration: () => <TbPlugConnected className="w-8 h-8 text-[#B02618] shrink-0" />,
  MySQL: () => <SiMysql className="w-8 h-8 text-[#4479A1] shrink-0" />,
  MongoDB: () => <SiMongodb className="w-8 h-8 text-[#47A248] shrink-0" />,
  Redis: () => <SiRedis className="w-8 h-8 text-[#FF4438] shrink-0" />,
  Docker: () => <SiDocker className="w-8 h-8 text-[#2496ED] shrink-0" />,
  Supabase: () => <SiSupabase className="w-8 h-8 text-[#3ECF8E] shrink-0" />,
  Linux: () => <SiLinux className="w-8 h-8 text-[#FCC624] shrink-0" />,
  XGBoost: () => <TbBinaryTree className="w-8 h-8 text-[#B02618] shrink-0" />,
  PyTorch: () => <SiPytorch className="w-8 h-8 text-[#EE4C2C] shrink-0" />,
  TensorFlow: () => <SiTensorflow className="w-8 h-8 text-[#FF6F00] shrink-0" />,
  Optuna: () => <SiOptuna className="w-8 h-8 text-[#5C6BC0] shrink-0" />,
  NLP: () => <TbBrain className="w-8 h-8 text-[#B02618] shrink-0" />,
  DeepLearning: () => <TbNetwork className="w-8 h-8 text-[#B02618] shrink-0" />,
  Python: () => <SiPython className="w-8 h-8 text-[#3776AB] shrink-0" />,
  C: () => <SiC className="w-8 h-8 text-[#A8B9CC] shrink-0" />,
  CPlusPlus: () => <SiCplusplus className="w-8 h-8 text-[#00599C] shrink-0" />,
  SQL: () => <TbSql className="w-9 h-9 text-[#4479A1] shrink-0" />,
  Git: () => <SiGit className="w-8 h-8 text-[#F05032] shrink-0" />,
  GitHub: () => <SiGithub className="w-8 h-8 text-black dark:text-white shrink-0" />,
  VSCode: () => <VscVscode className="w-8 h-8 text-[#007ACC] shrink-0" />,
  Jupyter: () => <SiJupyter className="w-8 h-8 text-[#F37626] shrink-0" />,
  GoogleColab: () => <SiGooglecolab className="w-8 h-8 text-[#F9AB00] shrink-0" />,
  Kaggle: () => <SiKaggle className="w-8 h-8 text-[#20BEFF] shrink-0" />,
};

const EmojiPill = ({ emoji }) => (
  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, fontSize: 16, flexShrink: 0, lineHeight: 1 }} aria-hidden="true">
    {emoji}
  </span>
);

const CircularSkillRing = ({ name, iconKey, emoji }) => {
  const IconComponent = iconKey ? ICONS[iconKey] : null;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, scale: 0.88, y: 12 },
        show: { opacity: 1, scale: 1, y: 0 },
      }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="flex flex-col items-center gap-1.5 group p-1 rounded-xl cursor-default transition-colors duration-200"
      title={name}
    >
      <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-xl transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(176,38,24,0.35)]">
        {IconComponent ? <IconComponent /> : <EmojiPill emoji={emoji || '✦'} />}
      </div>
      <span className="text-xs font-semibold text-text-primary dark:text-text-dark-primary text-center tracking-tight max-w-[96px] leading-tight">
        {name}
      </span>
    </motion.div>
  );
};

const CategoryHeading = ({ label, index }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
    <motion.div initial={{ opacity: 0, scaleY: 0 }} whileInView={{ opacity: 1, scaleY: 1 }} viewport={{ once: false, margin: '-40px' }} transition={{ duration: 0.3, ease: 'easeOut' }} style={{ width: '3px', height: '20px', borderRadius: '4px', background: ACCENT_COLORS[index % ACCENT_COLORS.length], flexShrink: 0, transformOrigin: 'top' }} />
    <motion.h3 initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: '-40px' }} transition={{ duration: 0.35, ease: 'easeOut' }} style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', letterSpacing: '-0.01em', color: 'var(--color-text-primary)', lineHeight: 1.1, textTransform: 'uppercase' }}>
      {label}
    </motion.h3>
  </div>
);

const ACCENT_COLORS = ['#B02618', '#B02618', '#B02618', '#B02618', '#B02618', '#B02618'];

const ROW1_GROUPS = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', iconKey: 'React' },
      { name: 'Next.js', iconKey: 'Nextjs' },
      { name: 'TypeScript', iconKey: 'TypeScript' },
      { name: 'JavaScript', iconKey: 'JavaScript' },
      { name: 'Tailwind CSS', iconKey: 'Tailwind' },
      { name: 'Framer Motion', iconKey: 'FramerMotion' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', iconKey: 'Nodejs' },
      { name: 'Express.js', iconKey: 'Expressjs' },
      { name: 'REST APIs', iconKey: 'RestAPI' },
      { name: 'Postman', iconKey: 'Postman' },
      { name: 'FastAPI', iconKey: 'FastAPI' },
      { name: 'API Integration', iconKey: 'APIIntegration' },
    ],
  },
  {
    label: 'Databases & DevOps',
    skills: [
      { name: 'MySQL', iconKey: 'MySQL' },
      { name: 'MongoDB', iconKey: 'MongoDB' },
      { name: 'Redis', iconKey: 'Redis' },
      { name: 'Docker', iconKey: 'Docker' },
      { name: 'Supabase', iconKey: 'Supabase' },
      { name: 'Linux', iconKey: 'Linux' },
    ],
  },
];

const ROW2_GROUPS = [
  {
    label: 'AI / ML',
    skills: [
      { name: 'XGBoost', iconKey: 'XGBoost' },
      { name: 'PyTorch', iconKey: 'PyTorch' },
      { name: 'TensorFlow', iconKey: 'TensorFlow' },
      { name: 'Optuna', iconKey: 'Optuna' },
      { name: 'NLP', iconKey: 'NLP' },
      { name: 'Deep Learning', iconKey: 'DeepLearning' },
    ],
  },
  {
    label: 'Languages',
    skills: [
      { name: 'Python', iconKey: 'Python' },
      { name: 'C', iconKey: 'C' },
      { name: 'C++', iconKey: 'CPlusPlus' },
      { name: 'JavaScript', iconKey: 'JavaScript' },
      { name: 'TypeScript', iconKey: 'TypeScript' },
      { name: 'SQL', iconKey: 'SQL' },
    ],
  },
  {
    label: 'Developer Tools',
    skills: [
      { name: 'Git', iconKey: 'Git' },
      { name: 'GitHub', iconKey: 'GitHub' },
      { name: 'VS Code', iconKey: 'VSCode' },
      { name: 'Jupyter Notebook', iconKey: 'Jupyter' },
      { name: 'Google Colab', iconKey: 'GoogleColab' },
      { name: 'Kaggle', iconKey: 'Kaggle' },
    ],
  },
];

const CategoryGroupCard = ({ group, gIdx }) => {
  const accent = ACCENT_COLORS[gIdx % ACCENT_COLORS.length];
  return (
    <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl p-4 sm:p-5 shadow-clay-sm dark:shadow-none flex flex-col h-full transition-all duration-300 hover:border-black/20 dark:hover:border-white/20">
      <CategoryHeading label={group.label} index={gIdx} />
      <div className="w-full h-[2px] rounded-full mt-0.5 mb-4" style={{ background: `linear-gradient(90deg, ${accent} 0%, rgba(176, 38, 24, 0.2) 60%, transparent 100%)` }} />
      <motion.div variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }} initial="hidden" whileInView="show" viewport={{ once: false, margin: '-40px' }} className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 justify-items-center items-start flex-grow">
        {group.skills.map((skill) => (
          <CircularSkillRing key={skill.name} name={skill.name} iconKey={skill.iconKey} emoji={skill.emoji} accentColor={accent} />
        ))}
      </motion.div>
    </div>
  );
};

const Stack = () => (
  <SectionWrapper id="stack" label="Technologies" title="My Stack" subtitle="Tools and technologies I work with across the full product lifecycle." alt className="!py-8 md:!py-10" headerClassName="!mb-4">
    <LazyMotion features={domAnimation}>
      <div className="flex flex-col gap-4 lg:gap-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
          {ROW1_GROUPS.map((group, idx) => (
            <CategoryGroupCard key={group.label} group={group} gIdx={idx} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 items-stretch">
          {ROW2_GROUPS.map((group, idx) => (
            <CategoryGroupCard key={group.label} group={group} gIdx={idx + 3} />
          ))}
        </div>
      </div>
    </LazyMotion>
  </SectionWrapper>
);

export default Stack;
