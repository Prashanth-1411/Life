import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import {
  Phone,
  CalendarCheck,
  Clock,
  Truck,
  Heart,
  Shield,
  Ambulance as AmbulanceIcon,
  Users,
  Stethoscope,
  Activity,
  Star,
  ArrowRight,
  BadgeCheck,
  Award,
  Target,
  Baby,
  Monitor,
  Syringe,
  MapPin,
  CheckCircle,
} from 'lucide-react';
import RoadAnimation from '../components/RoadAnimation';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import AnimatedCounter from '../components/AnimatedCounter';

const stats = [
  {
    icon: <Clock className="w-6 h-6" />,
    label: 'Average Response Time',
    end: 5,
    prefix: '< ',
    suffix: ' min',
    decimals: 0,
  },
  {
    icon: <Truck className="w-6 h-6" />,
    label: 'Fleet Vehicles',
    end: 50,
    prefix: '',
    suffix: '+',
    decimals: 0,
  },
  {
    icon: <Heart className="w-6 h-6" />,
    label: 'Years of Service',
    end: 20,
    prefix: '',
    suffix: '+',
    decimals: 0,
  },
  {
    icon: <Users className="w-6 h-6" />,
    label: 'Patient Satisfaction',
    end: 99.7,
    prefix: '',
    suffix: '%',
    decimals: 1,
  },
];

const services = [
  {
    icon: <AmbulanceIcon className="w-6 h-6" />,
    title: 'Emergency Ambulance',
    description:
      'Immediate dispatch of ALS/BLS ambulances with paramedic-level care for life-threatening emergencies. 24/7/365 coverage across all service areas.',
    features: [
      'Advanced Life Support paramedics',
      '< 5 min average urban response',
      'Real-time GPS tracking and ETA',
    ],
    href: '/services',
    accent: true,
  },
  {
    icon: <Monitor className="w-6 h-6" />,
    title: 'ICU Ambulance',
    description:
      'Mobile intensive care units with hospital-grade monitoring, ventilators, and critical care nurses for high-acuity inter-facility transfers.',
    features: [
      'Full ICU monitoring capabilities',
      'Critical care RN + paramedic team',
      'Ventilator, IV pump, cardiac monitor',
    ],
    href: '/services',
    accent: true,
  },
  {
    icon: <CalendarCheck className="w-6 h-6" />,
    title: 'Non-Emergency Transport',
    description:
      'Scheduled, comfortable patient transfers between hospitals, rehab centers, nursing homes, and private residences with compassionate care.',
    features: [
      'Bedside-to-bedside service',
      'Insurance billing assistance',
      'Bariatric and wheelchair options',
    ],
    href: '/contact',
    accent: false,
  },
  {
    icon: <Baby className="w-6 h-6" />,
    title: 'Neonatal Ambulance',
    description:
      'Specialized transport for premature and critically ill newborns with neonatal incubators, trained NICU teams, and temperature-controlled environments.',
    features: [
      'Transport incubator with warmer',
      'NICU-trained paramedic team',
      'Neonatal ventilator & monitoring',
    ],
    href: '/services',
    accent: false,
  },
  {
    icon: <Stethoscope className="w-6 h-6" />,
    title: 'Event Medical Coverage',
    description:
      'On-site standby ambulances and medical teams for concerts, sporting events, corporate gatherings, festivals, and large-scale public events.',
    features: [
      'Custom staffing per risk level',
      'On-site treatment station setup',
      'Emergency action planning & drill',
    ],
    href: '/services',
    accent: false,
  },
];

const certifications = [
  { icon: <BadgeCheck className="w-6 h-6" />, label: 'CHAP Accredited', sub: 'Community Health Accreditation' },
  { icon: <Shield className="w-6 h-6" />, label: 'HIPAA Compliant', sub: 'Full Patient Privacy Protection' },
  { icon: <Award className="w-6 h-6" />, label: 'Licensed & Insured', sub: 'State & Federal Certified' },
  { icon: <Target className="w-6 h-6" />, label: 'NAEMT Member', sub: 'National EMS Association' },
  { icon: <CheckCircle className="w-6 h-6" />, label: 'CAMTS Certified', sub: 'Commission on Accreditation' },
  { icon: <MapPin className="w-6 h-6" />, label: '9-1-1 Service Area', sub: 'Greater Chicago Metro Region' },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Family Caregiver',
    quote:
      'When my father had his stroke, LifeLine EMS arrived in under 4 minutes. The paramedics were incredibly professional and compassionate. They kept us calm through the entire process.',
    rating: 5,
  },
  {
    name: 'Dr. James Hartwell',
    role: 'Chief of Emergency, Midwest Medical',
    quote:
      'LifeLine EMS is our preferred transport partner. Their communication, clinical standards, and reliability are unmatched. They feel like an extension of our own ER team.',
    rating: 5,
  },
  {
    name: 'Maria Gonzalez',
    role: 'Event Coordinator, Riverfront Festival',
    quote:
      'We contract LifeLine for all our large events. Their team integrates seamlessly with our safety plan. Last year they handled 3 separate medical incidents flawlessly.',
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Home() {
  const statsRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const trustRef = useRef<HTMLElement>(null);
  const fleetRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sectionRefs = [statsRef, servicesRef, trustRef, fleetRef, ctaRef];

      sectionRefs.forEach((ref) => {
        if (!ref.current) return;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              const targets = entry.target.querySelectorAll('.gsap-reveal');
              if (targets.length) {
                gsap.fromTo(
                  targets,
                  { y: 50, opacity: 0 },
                  {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    duration: 0.7,
                    ease: 'power3.out',
                  }
                );
              }
              observer.unobserve(entry.target);
            }
          },
          { threshold: 0.15 }
        );

        observer.observe(ref.current);
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center bg-navy-950">
        <RoadAnimation />

        {/* Overlay */}
        <div className="absolute inset-0 gradient-overlay z-[1]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.1)_0%,transparent_60%)] z-[1]" />

        {/* Animated Ambulance — inline SVG with CSS animation */}
        <div className="hidden md:flex absolute bottom-[22%] left-0 z-0 pointer-events-none ambulance-drive">
          <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10 shadow-2xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emergency-500" />
            </span>
            <span className="relative flex h-2 w-2 ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency-400 opacity-75 animation-delay-300" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <AmbulanceIcon className="w-10 h-10 sm:w-12 sm:h-12 text-white drop-shadow-lg" />
            <div className="hidden sm:flex flex-col">
              <span className="text-[10px] font-bold text-emergency-300 uppercase tracking-wider leading-tight">
                24/7
              </span>
              <span className="text-[8px] text-white/60 uppercase tracking-widest">
                Responding
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-[3] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 md:py-40 w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 bg-emergency-500/10 text-emergency-400 text-sm font-semibold px-4 py-1.5 rounded-full border border-emergency-500/20 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emergency-400" />
                </span>
                24/7 Emergency Response — Always On Call
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.05] mb-6"
            >
              When Every Second Matters,
              <br />
              <span className="text-emergency-400">LifeLine EMS Responds.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-navy-200/90 max-w-2xl mb-10 leading-relaxed"
            >
              Rapid emergency medical response, critical care transport, and
              reliable non-emergency services — delivered with clinical
              excellence and compassion across the greater Chicago region.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="tel:+18005551234"
                className="btn-primary text-lg py-4 px-8 emergency-pulse"
              >
                <Phone className="w-5 h-5" />
                Call Emergency Now
              </a>
              <Link
                to="/contact"
                className="btn-outline-light text-lg py-4 px-8"
              >
                <CalendarCheck className="w-5 h-5" />
                Book Non-Emergency Transport
              </Link>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-6 mt-12 text-navy-300 text-sm"
            >
              {['Licensed & Insured', 'HIPAA Compliant', 'CHAP Accredited'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="flex items-center gap-1.5 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10"
                  >
                    <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    {badge}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-navy-400">
            Scroll
          </span>
          <div className="w-5 h-8 rounded-full border-2 border-navy-400 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-navy-400 animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* ─── QUICK STATS ─── */}
      <section
        ref={statsRef}
        className="relative -mt-16 z-10 pb-8 md:pb-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-reveal card grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-navy-100 overflow-hidden backdrop-blur-sm bg-white/95 shadow-2xl shadow-navy-900/10">
            {stats.map((s, i) => (
              <div key={s.label} className="text-center p-4 sm:p-6 md:p-8">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emergency-500/10 text-emergency-500 mb-4">
                  {s.icon}
                </div>
                <div className="text-3xl md:text-4xl font-display font-bold text-navy-600">
                  <AnimatedCounter
                    end={s.end}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.decimals}
                  />
                </div>
                <div className="text-sm text-navy-400 mt-1.5 font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section ref={servicesRef} className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">
              What We Do
            </span>
            <h2 className="section-heading mt-3">
              Full-Spectrum Medical Transport
            </h2>
            <p className="section-subheading mx-auto mt-3">
              From 911 emergencies to scheduled transfers, we provide the right
              level of care for every patient.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((s, i) => (
              <div key={s.title} className="gsap-reveal">
                <ServiceCard {...s} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TRUST ─── */}
      <section ref={trustRef} className="py-20 md:py-28 bg-navy-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">
              Our Credentials
            </span>
            <h2 className="section-heading mt-3">
              Certified, Licensed & Accredited
            </h2>
            <p className="section-subheading mx-auto mt-3">
              We meet the highest standards in emergency medical services.
            </p>
          </motion.div>

          <div className="gsap-reveal grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
            {certifications.map((cert) => (
              <div
                key={cert.label}
                className="card flex flex-col items-center text-center p-5 hover:border-emergency-500/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center mb-3">
                  {cert.icon}
                </div>
                <span className="text-sm font-bold text-navy-600 mb-0.5">
                  {cert.label}
                </span>
                <span className="text-[11px] text-navy-400 leading-tight">
                  {cert.sub}
                </span>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">
              Trusted by Thousands
            </span>
            <h2 className="section-heading mt-3">
              What Our Community Says
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className="gsap-reveal">
                <TestimonialCard {...t} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FLEET ─── */}
      <section ref={fleetRef} className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card bg-navy-600 text-white overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-6 sm:p-8 md:p-12 lg:p-16">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="text-sm font-semibold text-emergency-300 uppercase tracking-widest">
                    Our Fleet
                  </span>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">
                    Modern Fleet, Mission-Ready
                  </h2>
                  <p className="text-navy-200/90 mb-8 leading-relaxed max-w-lg">
                    Every vehicle in our fleet is equipped with state-of-the-art
                    medical technology, GPS tracking, and maintained to the
                    highest safety standards. Always ready, always reliable.
                  </p>

                  <div className="gsap-reveal grid grid-cols-2 gap-3 mb-8">
                    {[
                      { num: 28, label: 'ALS Ambulances' },
                      { num: 12, label: 'BLS Ambulances' },
                      { num: 6, label: 'Mobile ICUs' },
                      { num: 4, label: 'Bariatric Units' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/5"
                      >
                        <div className="text-2xl font-display font-bold text-white">
                          <AnimatedCounter end={item.num} />
                        </div>
                        <div className="text-sm text-navy-300 mt-0.5">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/about"
                    className="btn-outline-light inline-flex items-center gap-2"
                  >
                    Explore the Fleet <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>

              <div className="relative hidden md:block bg-gradient-to-br from-emergency-500/10 via-navy-500/20 to-navy-700/30 min-h-[400px] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.08)_0%,transparent_70%)]" />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-sm aspect-square rounded-2xl bg-navy-500/30 backdrop-blur-sm border border-white/10 flex flex-col items-center justify-center gap-4"
                  >
                    <div className="relative">
                      <div className="absolute -inset-4 bg-emergency-500/20 rounded-full blur-xl animate-pulse-slow" />
                      <AmbulanceIcon className="w-24 h-24 text-white/40 relative" />
                    </div>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((d) => (
                        <div
                          key={d}
                          className="w-1.5 h-1.5 rounded-full bg-white/30"
                        />
                      ))}
                    </div>
                    <span className="text-white/20 text-xs font-mono tracking-wider">
                      50+ VEHICLES • 24/7
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        ref={ctaRef}
        className="py-16 md:py-24 bg-navy-950 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(220,38,38,0.08)_0%,transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.02]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="cta-grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-emergency-500/10 text-emergency-400 text-sm font-semibold px-4 py-1.5 rounded-full border border-emergency-500/20 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emergency-400" />
              </span>
              24/7 EMERGENCY RESPONSE
            </motion.span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 leading-tight">
              We&apos;re Ready.{' '}
              <span className="text-emergency-400">Are You Prepared?</span>
            </h2>
            <p className="text-navy-300/80 max-w-xl mx-auto mb-10 text-lg">
              Save our emergency number in your phone today. In a medical crisis,
              every second matters — and we&apos;re always here.
            </p>

            <div className="gsap-reveal flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+18005551234"
                className="inline-flex items-center gap-3 bg-emergency-500 hover:bg-emergency-600 text-white px-10 py-5 rounded-2xl text-xl font-bold shadow-2xl shadow-emergency-500/30 transition-all hover:scale-105 hover:shadow-emergency-500/40 active:scale-100 emergency-pulse"
              >
                <Phone className="w-6 h-6" />
                1-800-555-1234
              </a>
              <span className="text-navy-500 text-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available 24/7/365
              </span>
            </div>

            <div className="gsap-reveal mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-navy-500">
              <span>CHAP Accredited</span>
              <span className="w-1 h-1 rounded-full bg-navy-600" />
              <span>HIPAA Compliant</span>
              <span className="w-1 h-1 rounded-full bg-navy-600" />
              <span>Licensed & Insured</span>
              <span className="w-1 h-1 rounded-full bg-navy-600" />
              <span>NAEMT Member</span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
