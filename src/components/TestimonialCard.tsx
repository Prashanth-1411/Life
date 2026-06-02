import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

interface Props {
  name: string;
  role: string;
  quote: string;
  rating: number;
  index: number;
}

export default function TestimonialCard({ name, role, quote, rating, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="card p-6 md:p-8 relative"
    >
      <Quote className="absolute top-4 right-4 w-8 h-8 text-navy-100" />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`w-4 h-4 ${i < rating ? 'text-amber-500 fill-amber-500' : 'text-navy-200'}`} />
        ))}
      </div>
      <p className="text-navy-400 text-sm leading-relaxed mb-6 italic">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center text-navy-600 font-bold text-sm">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <p className="text-sm font-semibold text-navy-600">{name}</p>
          <p className="text-xs text-navy-400">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}
