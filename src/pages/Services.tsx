import { useEffect, useRef, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Ambulance, Baby, Weight, Building2, Heart,
  Stethoscope, Monitor, ArrowRight, CheckCircle,
  Phone, Shield, Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ComparisonTable from '../components/ComparisonTable';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  icon: ReactNode;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  highlight: boolean;
}

const services: Service[] = [
  {
    icon: <Stethoscope className="w-8 h-8" />,
    title: 'Advanced Life Support (ALS)',
    subtitle: 'Paramedic-Level Critical Care Transport',
    description:
      'Paramedic-level emergency transport for critically ill or injured patients requiring advanced airway management, cardiac monitoring, IV therapy, and medication administration during transit.',
    features: [
      'Dual paramedic staffing on every ALS unit',
      '12-lead ECG transmission to receiving hospitals',
      'Mechanical ventilation and CPAP/BiPAP',
      'Advanced cardiac life support (ACLS) protocols',
      'Continuous capnography and pulse oximetry',
      'Full ALS drug box — cardiac, sedation, analgesia',
    ],
    highlight: true,
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Basic Life Support (BLS)',
    subtitle: 'Safe, Reliable Non-Emergency Transport',
    description:
      'Reliable emergency and non-emergency transport for stable patients who require medical monitoring during transit but not advanced interventions. Ideal for hospital discharges, nursing home transfers, and dialysis appointments.',
    features: [
      'EMT-Basic and EMT-Paramedic staffing available',
      'Oxygen administration and pulse oximetry',
      'AED and basic cardiac monitoring',
      'Splinting, spinal immobilization, and KED',
      'Bedside-to-bedside service included',
      'Insurance billing assistance provided',
    ],
    highlight: false,
  },
  {
    icon: <Monitor className="w-8 h-8" />,
    title: 'ICU Ambulance (Mobile CCT)',
    subtitle: 'Hospital-Grade Intensive Care Transport',
    description:
      'Mobile intensive care for critically ill patients requiring continuous hemodynamic monitoring, mechanical ventilation, and advanced life support during inter-facility transfers to tertiary care centers.',
    features: [
      'Hamilton T1 mechanical ventilator — invasive & non-invasive',
      'Arterial line, ICP, and CVP monitoring',
      'Multi-channel IV infusion pumps (8+ channels)',
      'Point-of-care blood gas analysis (i-STAT)',
      'Critical Care Paramedic + RN staffing',
      'Isolated electrical system for all equipment',
    ],
    highlight: false,
  },
  {
    icon: <Baby className="w-8 h-8" />,
    title: 'Neonatal & Pediatric Transport',
    subtitle: 'Specialized Care for Our Smallest Patients',
    description:
      'Dedicated neonatal and pediatric transport with incubator-equipped ambulances and staff trained in neonatal resuscitation and pediatric advanced life support.',
    features: [
      'Servo-controlled incubators with humidity control',
      'Pediatric-specific medication and dosing protocols',
      'Neonatal ventilator (SLE5000) capability',
      'NRP and PALS certified team members',
      'Parent or guardian transport accommodated',
      'Compatible with fixed-wing and rotorcraft',
    ],
    highlight: false,
  },
  {
    icon: <Weight className="w-8 h-8" />,
    title: 'Bariatric Transport',
    subtitle: 'Safe, Dignified Transport for All Body Types',
    description:
      'Dignified, safe transport for patients up to 1,000+ lbs with specialized bariatric equipment designed for patient comfort and crew safety.',
    features: [
      'Bariatric Stryker Power-Load cot system',
      'Extra-wide stretchers (30"+), 1,000+ lb capacity',
      'Wheelchair-accessible wide-entry doors',
      'Winch-assisted loading for patient safety',
      'Additional attendants available as needed',
      'Full ALS or BLS capability per acuity level',
    ],
    highlight: false,
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: 'Corporate Event Medical Coverage',
    subtitle: 'On-Site Medical Standby for Any Event',
    description:
      'Comprehensive on-site medical coverage for corporate events, concerts, festivals, sporting events, construction sites, and film productions of any scale.',
    features: [
      'Custom risk assessment and tailored staffing plan',
      'ALS or BLS unit on standby with full equipment',
      'On-site treatment station with medical supplies',
      'Emergency action plan development',
      'Incident documentation and reporting',
      'Seamless coordination with local EMS and hospitals',
    ],
    highlight: false,
  },
];

export default function Services() {
  const headerIconRef = useRef<HTMLDivElement>(null);
  const sectionContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerIconRef.current) {
        gsap.to(headerIconRef.current, {
          y: -15,
          duration: 2.5,
          ease: 'power1.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      const imageEls = sectionContainerRef.current?.querySelectorAll('.service-image');
      if (imageEls) {
        imageEls.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 60, scale: 0.95 },
            {
              y: 0,
              scale: 1,
              scrollTrigger: {
                trigger: el.closest('.service-section'),
                start: 'top 75%',
                end: 'top 25%',
                scrub: 1.5,
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ============ PAGE HEADER ============ */}
      <section className="relative bg-navy-600 py-20 md:py-28 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(220,38,38,0.1)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.05)_0%,transparent_50%)]" />

        <div
          ref={headerIconRef}
          className="absolute right-[10%] top-1/4 hidden lg:block"
        >
          <div className="relative">
            <div className="w-24 h-24 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              <Ambulance className="w-12 h-12 text-emergency-400/60" />
            </div>
            <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-emergency-500 animate-ping" />
            <div className="absolute -bottom-1 -left-1 w-3 h-3 rounded-full bg-amber-500/50" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-emergency-300 uppercase tracking-widest mb-4">
              <Shield className="w-4 h-4" />
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2 mb-4 leading-tight">
              Medical Transport Services
            </h1>
            <p className="text-navy-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              From critical 911 emergencies to scheduled non-emergency transfers,
              LifeLine EMS provides the right level of care — every time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============ SERVICE DETAIL SECTIONS ============ */}
      <section ref={sectionContainerRef} className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-24 md:space-y-32">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="service-section grid md:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Content */}
              <div className={i % 2 === 0 ? 'md:order-1' : 'md:order-2'}>
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 ${s.highlight ? 'bg-emergency-500 text-white shadow-lg shadow-emergency-500/20' : 'bg-navy-50 text-navy-600'}`}
                >
                  {s.icon}
                </div>
                <span className="text-xs font-semibold text-emergency-500 uppercase tracking-widest">
                  {s.subtitle}
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-navy-600 mt-1 mb-4">
                  {s.title}
                </h2>
                <p className="text-navy-400 leading-relaxed mb-6">
                  {s.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-navy-500">
                      <CheckCircle
                        className={`w-5 h-5 shrink-0 mt-0.5 ${s.highlight ? 'text-emergency-500' : 'text-navy-300'}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-600 hover:text-emergency-500 transition-colors group"
                >
                  Book This Service
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Image placeholder (alternating sides) */}
              <div className={`service-image ${i % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                <div className="relative bg-navy-50 rounded-3xl p-8 md:p-12 overflow-hidden group">
                  <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-navy-100/50" />
                  <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-navy-100/30" />

                  <div className="relative aspect-[4/3] rounded-2xl bg-white/80 backdrop-blur-sm border border-navy-100/60 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-300">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-navy-50 to-navy-100 flex items-center justify-center">
                        {s.icon}
                      </div>
                      <p className="text-navy-300 text-sm font-medium">{s.title}</p>
                      <p className="text-navy-200 text-xs mt-1">Equipment Preview</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ COMPARISON TABLE ============ */}
      <section className="py-20 md:py-28 bg-navy-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">
              Compare Services
            </span>
            <h2 className="section-heading mt-2">Equipment & Staffing Matrix</h2>
            <p className="section-subheading mx-auto mt-3">
              See exactly what equipment and staffing each transport tier includes.
            </p>
          </motion.div>
          <ComparisonTable />
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative card bg-gradient-to-br from-navy-600 via-navy-700 to-navy-800 text-white p-6 sm:p-8 md:p-12 lg:p-16 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.08)_0%,transparent_60%)]" />
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-emergency-500/5 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-blue-500/5 blur-2xl" />

            <div className="relative">
              <Activity className="w-14 h-14 text-emergency-400 mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Not Sure Which Service You Need?
              </h2>
              <p className="text-navy-200 max-w-xl mx-auto mb-8 leading-relaxed">
                Our clinical coordination team will help you select the right level of
                transport for your situation. Call us for a free, no-obligation consultation.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="tel:+18005551234"
                  className="inline-flex items-center gap-3 bg-emergency-500 hover:bg-emergency-600 text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl shadow-emergency-500/30 transition-all hover:scale-105 active:scale-100"
                >
                  <Phone className="w-5 h-5" />
                  1-800-555-1234
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border-2 border-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/10 transition-all"
                >
                  <ArrowRight className="w-5 h-5" />
                  Send a Message
                </Link>
              </div>
              <p className="text-navy-400 text-sm mt-4">Available 24/7/365</p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
