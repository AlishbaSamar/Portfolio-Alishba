'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { HeroData } from '@/data/portfolio';

interface HeroProps {
  hero: HeroData;
}

export default function Hero({ hero }: HeroProps) {
  const [activeTitleIndex, setActiveTitleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveTitleIndex((prev) => (prev + 1) % hero.titles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [hero.titles.length]);

  return (
    <section id="hero" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-hero-gradient opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="text-sm uppercase tracking-[0.32em] text-brand-300">Hi, I&apos;m Alishba Samar</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.name}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-lg font-medium text-slate-300">{hero.titles[activeTitleIndex]}</span>
            <span className="h-5 w-1 rounded-full bg-brand-500" />
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{hero.bio}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            {hero.cta.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                target={cta.external ? '_blank' : '_self'}
                rel={cta.external ? 'noreferrer' : undefined}
                className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-500"
              >
                {cta.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
