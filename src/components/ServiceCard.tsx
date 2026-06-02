import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  href: string;
  accent?: boolean;
  index: number;
}

export default function ServiceCard({ icon, title, description, features, href, accent, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className={`card p-5 sm:p-6 md:p-8 group ${accent ? 'ring-2 ring-emergency-500/20' : ''}`}
    >
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 ${accent ? 'bg-emergency-500 text-white' : 'bg-navy-50 text-navy-600'}`}>
        {icon}
      </div>
      <h3 className="text-lg font-display font-bold text-navy-600 mb-2">{title}</h3>
      <p className="text-navy-400 text-sm leading-relaxed mb-4">{description}</p>
      <ul className="space-y-1.5 mb-5">
        {features.map((f) => (
          <li key={f} className="text-sm text-navy-400 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emergency-400 shrink-0" />
            {f}
          </li>
        ))}
      </ul>
      <Link
        to={href}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-600 group-hover:text-emergency-500 transition-colors"
      >
        Learn More <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}
