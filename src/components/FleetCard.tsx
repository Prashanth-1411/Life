import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { Check } from 'lucide-react';

interface Props {
  title: string;
  capacity: string;
  equipment: string;
  staffing: string;
  features: string[];
  icon: ReactNode;
  icu?: boolean;
  index: number;
}

export default function FleetCard({ title, capacity, equipment, staffing, features, icon, icu, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`card overflow-hidden ${icu ? 'ring-2 ring-emergency-500/20' : ''}`}
    >
      {icu && (
        <div className="bg-emergency-500 text-white text-center text-[11px] font-bold uppercase tracking-widest py-1.5">
          Intensive Care Unit — Advanced Life Support
        </div>
      )}
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${icu ? 'bg-emergency-500/10 text-emergency-500' : 'bg-navy-50 text-navy-600'}`}>
              {icon}
            </div>
            <div>
              <h3 className="text-lg font-display font-bold text-navy-600">{title}</h3>
              <p className="text-sm text-navy-400">{capacity}</p>
            </div>
          </div>
          {icu && <span className="text-[10px] font-bold text-emergency-500 bg-emergency-50 px-2 py-1 rounded uppercase tracking-wider">ALS</span>}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5 p-4 bg-navy-50 rounded-xl text-sm">
          <div>
            <span className="text-navy-400 text-xs">Equipment</span>
            <p className="font-semibold text-navy-600">{equipment}</p>
          </div>
          <div>
            <span className="text-navy-400 text-xs">Staffing</span>
            <p className="font-semibold text-navy-600">{staffing}</p>
          </div>
        </div>

        <ul className="space-y-2">
          {features.map((f) => (
            <li key={f} className="text-sm text-navy-400 flex items-start gap-2.5">
              <Check className={`w-4 h-4 mt-0.5 shrink-0 ${icu ? 'text-emergency-500' : 'text-navy-400'}`} />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
