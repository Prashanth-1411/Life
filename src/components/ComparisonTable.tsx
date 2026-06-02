import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';

const rows = [
  { label: 'Paramedic (EMT-P) on board', als: true, bls: false, neonatal: true, bariatric: true },
  { label: 'EMT-Basic on board', als: true, bls: true, neonatal: true, bariatric: true },
  { label: '12-lead ECG / Cardiac Monitoring', als: true, bls: false, neonatal: true, bariatric: true },
  { label: 'IV Therapy / Medications', als: true, bls: false, neonatal: true, bariatric: false },
  { label: 'Mechanical Ventilator', als: true, bls: false, neonatal: true, bariatric: false },
  { label: 'Defibrillator / AED', als: true, bls: true, neonatal: true, bariatric: true },
  { label: 'Stryker Power-Load / Cot', als: true, bls: true, neonatal: false, bariatric: true },
  { label: 'Incubator / Isolette', als: false, bls: false, neonatal: true, bariatric: false },
  { label: 'Bariatric-capable (1,000+ lbs)', als: false, bls: false, neonatal: false, bariatric: true },
  { label: 'Pulse Oximetry / Capnography', als: true, bls: true, neonatal: true, bariatric: true },
  { label: 'Oxygen Delivery Systems', als: true, bls: true, neonatal: true, bariatric: true },
  { label: 'Suction Equipment', als: true, bls: true, neonatal: true, bariatric: true },
];

const columns = [
  { key: 'als', label: 'ALS Advanced' },
  { key: 'bls', label: 'BLS Basic' },
  { key: 'neonatal', label: 'Neonatal / Ped' },
  { key: 'bariatric', label: 'Bariatric' },
] as const;

export default function ComparisonTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="overflow-x-auto rounded-2xl border border-navy-200"
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-navy-600">
            <th className="text-left px-5 py-4 font-semibold text-white min-w-[220px]">Equipment / Staff</th>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-4 font-semibold text-white text-center min-w-[110px]">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-navy-50/50'}>
              <td className="px-5 py-3.5 text-navy-600 font-medium border-r border-navy-100">{row.label}</td>
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3.5 text-center border-r border-navy-100 last:border-r-0">
                  {row[c.key as keyof typeof row] ? (
                    <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                  ) : (
                    <Minus className="w-5 h-5 text-navy-300 mx-auto" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
