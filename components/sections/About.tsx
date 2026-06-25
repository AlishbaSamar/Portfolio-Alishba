'use client';

import { motion } from 'framer-motion';
import type { AboutData } from '@/data/portfolio';

interface AboutProps {
  about: AboutData;
}

export default function About({ about }: AboutProps) {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="section-title">About</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Professional Profile</h2>
          <p className="mt-6 max-w-2xl leading-8 text-slate-300">{about.description}</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-4xl border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <div className="flex h-full items-center justify-center rounded-3xl bg-white/5 p-8">
            <img src="/ChatGPT Image Jun 25, 2026, 01_24_34 PM.png" alt="Alishba Samar profile" className="h-72 w-72 rounded-3xl object-cover shadow-soft" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
