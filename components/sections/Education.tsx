'use client';

import { motion } from 'framer-motion';
import type { EducationData } from '@/data/portfolio';

interface EducationProps {
  education: EducationData;
}

export default function Education({ education }: EducationProps) {
  return (
    <section id="education" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="section-title">Education</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Academic Background</h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold text-white">{education.degree}</h3>
              <p className="text-brand-300">{education.institution}</p>
            </div>
            <div className="rounded-3xl bg-white/5 px-4 py-3 text-sm text-slate-300">
              {education.dates}
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">CGPA</p>
              <p className="mt-3 text-3xl font-semibold text-white">{education.cgpa}</p>
              <p className="mt-2 text-sm text-slate-300">{education.highlight}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Relevant Courses</p>
              <ul className="mt-4 space-y-2 text-slate-300">
                {education.courses.map((course) => (
                  <li key={course} className="flex items-center gap-3">
                    <span className="block h-2.5 w-2.5 rounded-full bg-brand-500" />
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
