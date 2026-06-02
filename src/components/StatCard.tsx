import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
  icon: ReactNode;
  value: string;
  label: string;
  index: number;
}

export default function StatCard({ icon, value, label, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="text-center p-6"
    >
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emergency-500/10 text-emergency-500 mb-4">
        {icon}
      </div>
      <div className="text-3xl md:text-4xl font-display font-bold text-navy-600">{value}</div>
      <div className="text-sm text-navy-400 mt-1 font-medium">{label}</div>
    </motion.div>
  );
}
