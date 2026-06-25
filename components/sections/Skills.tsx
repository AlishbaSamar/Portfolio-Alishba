'use client';

import { motion } from 'framer-motion';
import type { SkillCategory } from '@/data/portfolio';
import SkillPill from '@/components/ui/SkillPill';
import {
  FaDatabase,
  FaServer,
  FaTools,
  FaCode,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaLock,
} from 'react-icons/fa';
import {
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
  SiExpress,
  SiFastapi,
  SiSqlite,
  SiDocker,
  SiVercel,
} from 'react-icons/si';

interface SkillsProps {
  skills: SkillCategory[];
}

const iconMap = {
  FaDatabase,
  FaServer,
  FaTools,
  FaCode,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaLock,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs,
  SiExpress,
  SiFastapi,
  SiSqlite,
  SiDocker,
  SiVercel,
};

export default function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="section-title">Skills</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Technical Capabilities</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {skills.map((category) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="rounded-3xl border border-white/10 bg-slate-950/80 p-6"
            >
              <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {category.items.map((skill) => {
                  const Icon = iconMap[skill.icon as keyof typeof iconMap];
                  return <SkillPill key={skill.name} name={skill.name} Icon={Icon} />;
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
