import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import {
  Heart, Shield, Zap, Target, Award, GraduationCap, BadgeCheck,
  Ambulance, Monitor, Truck, Syringe, Stethoscope, Clock, Check,
  ArrowRight, Phone, CalendarCheck, MapPin, Building2, Activity, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import FleetCard from '../components/FleetCard';

const values = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Speed',
    description: 'We average under 5 minutes from dispatch to arrival. Every second is a second chance at life.',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Compassion',
    description: 'We treat every patient as we would our own family — with dignity, respect, and unwavering compassion.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Clinical Excellence',
    description: 'Our protocols exceed national standards. Continuous education keeps us at the forefront of pre-hospital care.',
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Reliability',
    description: '99.7% on-time performance. When you call LifeLine, we show up — every time, without exception.',
  },
];

const milestones = [
  { year: '2003', title: 'Founded with 1 Ambulance', description: 'Two paramedics with a shared vision launched LifeLine EMS from a single Type III ambulance serving Chicago\'s west side.', side: 'left' as const },
  { year: '2007', title: 'Expanded to 10 Vehicles', description: 'Rapid growth to a fleet of 10, earned CHAP accreditation, and opened our first dedicated dispatch center.', side: 'right' as const },
  { year: '2012', title: 'Launched CCT / Mobile ICU', description: 'Introduced critical care transport with the region\'s first mobile ICU units, staffed by CCEMT-Ps and RNs.', side: 'left' as const },
  { year: '2016', title: '30+ Vehicles, 2nd Station', description: 'Opened a second station to cut response times in the south metro. Fleet surpassed 30 vehicles.', side: 'right' as const },
  { year: '2020', title: 'COVID-19 Response', description: 'Adapted overnight to lead the region\'s pandemic response. Expanded to 45 vehicles with decontamination protocols.', side: 'left' as const },
  { year: '2023', title: '50+ Vehicles — 20 Years', description: 'Celebrated 20 years of service with a fleet of 50+ vehicles, 200+ staff, and 25,000+ annual transports.', side: 'right' as const },
  { year: '2024', title: 'NICU Transport Program Launch', description: 'Launched specialized neonatal transport with Giraffe Omnibed incubators and dedicated NICU-trained teams.', side: 'left' as const },
];

const team = [
  { initials: 'JM', name: 'Dr. Jennifer Marsh', role: 'Medical Director — Board Certified Emergency Medicine', badge: 'FACEP' },
  { initials: 'RK', name: 'Robert Kennedy', role: 'Director of Operations — 22 Years EMS Experience', badge: 'NREMT-P' },
  { initials: 'SL', name: 'Sarah Liu', role: 'Clinical Education Coordinator', badge: 'CCEMT-P' },
  { initials: 'MT', name: 'Michael Torres', role: 'Fleet & Logistics Manager', badge: 'EVOC' },
];

const fleet = [
  {
    title: 'Type III ALS Ambulance',
    capacity: '4 patients (1 stretcher + 3 seated)',
    equipment: 'Zoll X-Series monitor, Lucas CPR, ventilator',
    staffing: '2 Paramedics or 1 Paramedic + 1 EMT',
    features: [
      'Powered stretcher with 700lb capacity',
      'On-board oxygen (3 H-tanks)',
      'Full ALS drug box and IV pump',
      'Stryker stair chair',
      'Integrated GPS/AVL tracking',
    ],
    icon: <Ambulance className="w-6 h-6" />,
    icu: false,
  },
  {
    title: 'Mobile ICU (CCT Unit)',
    capacity: '2 critical patients + 2 medical staff',
    equipment: 'Hamilton T1 ventilator, Zoll X-Series, I-STAT',
    staffing: '2 Critical Care Paramedics + 1 RN',
    features: [
      'Mechanical ventilation (invasive/non-invasive)',
      'Arterial line and ICP monitoring',
      'Blood gas analysis on board',
      'Multi-channel IV pumps (8 channels)',
      'Isolated electrical system for equipment',
    ],
    icon: <Monitor className="w-6 h-6" />,
    icu: true,
  },
  {
    title: 'Bariatric Transport Unit',
    capacity: '1 patient up to 1,000 lbs',
    equipment: 'Stryker Power-Pro XT, wide stretcher',
    staffing: '2 EMTs + 1 Paramedic (additional available)',
    features: [
      'Extra-wide rear door entry (36")',
      'Reinforced cot retention system',
      'Winch-assisted loading system',
      'Air-ride suspension for patient comfort',
      'Full ALS/BLS capability',
    ],
    icon: <Truck className="w-6 h-6" />,
    icu: false,
  },
  {
    title: 'Neonatal Transport Incubator',
    capacity: '1 neonatal patient + 1 parent/guardian',
    equipment: 'Giraffe Omnibed incubator, ventilator',
    staffing: '2 Neonatal/Pediatric Paramedics + NICU RN',
    features: [
      'Servo-controlled temperature and humidity',
      'Neonatal ventilator (SLE5000)',
      'Bilirubin phototherapy lights',
      'Compact design fits in aircraft if needed',
      'NO transport capability',
    ],
    icon: <Syringe className="w-6 h-6" />,
    icu: true,
  },
];

const trainingPrograms = [
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'Initial & Continuing Education',
    description: 'All clinical staff complete a rigorous onboarding program exceeding NREMT standards, with 48+ hours of annual continuing education.',
    accred: 'CAAHEP Accredited',
  },
  {
    icon: <Stethoscope className="w-6 h-6" />,
    title: 'Critical Care Fellowship',
    description: 'Advanced 12-month fellowship for paramedics pursuing CCEMT-P certification, covering ventilation, hemodynamics, and neonatal care.',
    accred: 'BCCTPC Certified',
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: 'Simulation Training Program',
    description: 'State-of-the-art simulation lab with high-fidelity mannequins for mass casualty, pediatric, and rare emergency scenario training.',
    accred: 'CHAP Recognized',
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Leadership Development',
    description: 'Structured pathway from field paramedic to leadership roles, including FTO, shift supervisor, and operations management tracks.',
    accred: 'AMA Accredited',
  },
];

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const cards = gsap.utils.toArray<HTMLElement>('.timeline-card');
    const dots = gsap.utils.toArray<HTMLElement>('.timeline-dot');

    const ctx = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.25,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from(dots, {
        scale: 0,
        opacity: 0,
        duration: 0.4,
        stagger: 0.25,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from('.timeline-line', {
        scaleY: 0,
        transformOrigin: 'top center',
        duration: 1.2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="relative bg-navy-600 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(220,38,38,0.1)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.06)_0%,transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=60 height=60 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M30 0v60M0 30h60%22 stroke=%22%23fff%22 stroke-width=%220.5%22/%3E%3C/svg%3E")' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-sm font-semibold text-emergency-300 uppercase tracking-widest">Who We Are</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2 mb-4">
              About LifeLine EMS
            </h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto leading-relaxed">
              Two decades of clinical excellence, powered by compassion and a relentless commitment to saving lives across the greater Chicago area.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION SECTION ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center mb-16 sm:mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Our Mission</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-600 mt-2 mb-4">
                20+ Years of Saving Lives
              </h2>
              <p className="text-navy-400 leading-relaxed mb-4">
                Founded in 2003 by paramedics who saw the gap between good and exceptional emergency care, LifeLine EMS has grown from a single ambulance to a fleet of 50+ vehicles serving the greater Chicago metro area.
              </p>
              <p className="text-navy-400 leading-relaxed mb-6">
                Our mission remains unchanged: deliver the fastest, most compassionate, clinically excellent emergency medical services to every patient, every time. We are driven by the belief that where you live should never determine whether you survive.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'CHAP Accredited', color: 'emerald' },
                  { label: 'CAAHEP Certified', color: 'emerald' },
                  { label: 'HIPAA Compliant', color: 'emerald' },
                  { label: 'Level 1 Trauma Partner', color: 'amber' },
                ].map((b) => (
                  <span
                    key={b.label}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg ${
                      b.color === 'amber'
                        ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    <BadgeCheck className={`w-4 h-4 ${b.color === 'amber' ? 'text-amber-500' : 'text-emerald-500'}`} />
                    {b.label}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((v) => (
                <div key={v.title} className="card p-5 md:p-6 text-center hover:-translate-y-1 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emergency-500/10 text-emergency-500 mb-3">
                    {v.icon}
                  </div>
                  <h3 className="font-display font-bold text-navy-600 text-sm mb-1">{v.title}</h3>
                  <p className="text-navy-400 text-xs leading-relaxed">{v.description}</p>
                </div>
              ))}
              <div className="card p-5 md:p-6 flex flex-col items-center justify-center bg-gradient-to-br from-navy-600 to-navy-700 text-white border-navy-500 col-span-2">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-display font-bold text-emergency-400">20+</div>
                    <div className="text-[11px] text-navy-300 font-medium uppercase tracking-wider">Years of Service</div>
                  </div>
                  <div className="w-px h-12 bg-navy-500" />
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-display font-bold text-amber-500">50+</div>
                    <div className="text-[11px] text-navy-300 font-medium uppercase tracking-wider">Fleet Vehicles</div>
                  </div>
                  <div className="w-px h-12 bg-navy-500" />
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-display font-bold text-emerald-400">99.7%</div>
                    <div className="text-[11px] text-navy-300 font-medium uppercase tracking-wider">Satisfaction</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-20 md:py-28 bg-navy-50/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Our Journey</span>
            <h2 className="section-heading mt-2">Company Timeline</h2>
            <p className="section-subheading mx-auto mt-3">
              From a single ambulance to a regional leader — the LifeLine EMS story.
            </p>
          </motion.div>

          <div ref={timelineRef} className="relative max-w-4xl mx-auto">
            <div className="timeline-line absolute left-1/2 top-0 bottom-0 w-0.5 bg-navy-200 -translate-x-1/2 hidden md:block" />

            <div className="space-y-10 md:space-y-16">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    m.side === 'right' ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card */}
                  <div
                    className={`timeline-card md:w-[calc(50%-2rem)] w-full ${
                      m.side === 'right' ? 'md:pl-0 md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    <div className="card p-6 md:p-8 hover:shadow-xl transition-shadow duration-300">
                      <span className="inline-block text-sm font-bold text-white bg-emergency-500 px-3 py-1 rounded-lg mb-3">
                        {m.year}
                      </span>
                      <h3 className="font-display font-bold text-navy-600 text-lg mb-2">{m.title}</h3>
                      <p className="text-navy-400 text-sm leading-relaxed">{m.description}</p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="timeline-dot absolute left-1/2 top-8 -translate-x-1/2 hidden md:flex items-center justify-center z-10">
                    <div className="w-4 h-4 rounded-full bg-emergency-500 border-4 border-white shadow-md" />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM SECTION ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Leadership</span>
            <h2 className="section-heading mt-2">Clinical & Operations Team</h2>
            <p className="section-subheading mx-auto mt-3">
              Every member of our leadership team holds current certifications and undergoes continuous skills assessment.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative mx-auto mb-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-navy-50 to-navy-100 flex items-center justify-center text-navy-600 font-bold text-xl mx-auto ring-2 ring-navy-100">
                    {member.initials}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-50 border-2 border-white flex items-center justify-center">
                    <BadgeCheck className="w-4 h-4 text-emerald-500" />
                  </div>
                </div>
                <h3 className="text-base font-display font-bold text-navy-600">{member.name}</h3>
                <p className="text-xs text-navy-400 mt-1 leading-relaxed">{member.role}</p>
                <span className="inline-block mt-3 text-[10px] font-bold text-navy-500 bg-navy-100 px-2.5 py-1 rounded uppercase tracking-wider">
                  {member.badge}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FLEET SHOWCASE ── */}
      <section className="py-20 md:py-28 bg-navy-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Our Fleet</span>
            <h2 className="section-heading mt-2">Purpose-Built for Every Emergency</h2>
            <p className="section-subheading mx-auto mt-3">
              Each vehicle in our fleet is maintained to the highest standards and equipped for its specific mission profile.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {fleet.map((v, i) => (
              <FleetCard key={v.title} {...v} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TRAINING & CERTIFICATION ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Excellence Through Education</span>
            <h2 className="section-heading mt-2">Training & Certification</h2>
            <p className="section-subheading mx-auto mt-3">
              Our clinicians are the most highly trained in the region. We invest continuously in education, simulation, and professional growth.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trainingPrograms.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-500/5 text-amber-600 mb-4">
                    {p.icon}
                  </div>
                  <h3 className="font-display font-bold text-navy-600 text-sm mb-2">{p.title}</h3>
                  <p className="text-navy-400 text-xs leading-relaxed mb-3">{p.description}</p>
                  <span className="inline-block text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded uppercase tracking-wider">
                    {p.accred}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-6 px-8 py-6 rounded-2xl bg-navy-50 border border-navy-100">
              {[
                { label: 'CHAP Accredited', icon: <BadgeCheck className="w-4 h-4 text-emerald-500" /> },
                { label: 'CAAHEP Certified', icon: <BadgeCheck className="w-4 h-4 text-emerald-500" /> },
                { label: 'NAEMT Platinum', icon: <Award className="w-4 h-4 text-amber-500" /> },
                { label: 'HIPAA Compliant', icon: <Shield className="w-4 h-4 text-emerald-500" /> },
                { label: 'OSHA Compliant', icon: <BadgeCheck className="w-4 h-4 text-emerald-500" /> },
              ].map((a) => (
                <span key={a.label} className="inline-flex items-center gap-1.5 text-sm text-navy-500 font-medium">
                  {a.icon}
                  {a.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="py-20 md:py-28 bg-navy-600">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emergency-500 to-emergency-700 text-white p-8 md:p-12 lg:p-16 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1)_0%,transparent_60%)]" />
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                Join Our Mission
              </h2>
              <p className="text-white/80 max-w-xl mx-auto mb-8 text-lg leading-relaxed">
                LifeLine EMS is always looking for skilled paramedics, EMTs, and medical professionals who share our commitment to clinical excellence and compassionate care. Build a career that saves lives every day.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 bg-white text-emergency-600 font-bold px-8 py-4 rounded-xl hover:bg-navy-50 transition-all hover:scale-105 active:scale-100 shadow-xl shadow-black/20"
                >
                  <CalendarCheck className="w-5 h-5" />
                  View Career Opportunities
                </Link>
                <a
                  href="tel:+18005551234"
                  className="inline-flex items-center gap-2.5 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-all hover:scale-105 active:scale-100 backdrop-blur-sm"
                >
                  <Phone className="w-5 h-5" />
                  Call Recruiting: 1-800-555-1234
                </a>
              </div>
              <p className="text-white/50 text-xs mt-6">
                Equal Opportunity Employer — Veterans and Military Spouses Encouraged to Apply
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
