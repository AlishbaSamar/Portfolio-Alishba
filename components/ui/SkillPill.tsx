import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';

interface SkillPillProps {
  name: string;
  Icon: IconType;
}

export default function SkillPill({ name, Icon }: SkillPillProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100"
    >
      <Icon className="h-4 w-4 text-brand-300" />
      <span>{name}</span>
    </motion.div>
  );
}
