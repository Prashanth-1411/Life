import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Shield, FileText, BarChart3, Users, Phone, Mail,
  Send, Check, ArrowRight, Heart, Award, Target, Clock, Zap,
  Activity, CheckCircle, Globe, Briefcase, Handshake, TrendingUp,
  CalendarCheck
} from 'lucide-react';

const targetAudience = [
  {
    icon: <Building2 className="w-7 h-7" />,
    title: 'Hospitals & Health Systems',
    description: 'Streamlined inter-facility transfers, 911 backup, and specialty transport including NICU, PICU, and cardiac critical care.',
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: 'Clinics & Dialysis Centers',
    description: 'Reliable scheduled transport for recurring appointments with real-time status tracking and EHR integration.',
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: 'Nursing Homes & Rehab',
    description: 'Bedside-to-bedside service for resident transfers, hospital admissions, and discharge transport with same-day availability.',
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: 'Insurance Companies',
    description: 'In-network partnerships with competitive reimbursement, electronic claims, and automated utilization reporting.',
  },
  {
    icon: <Briefcase className="w-7 h-7" />,
    title: 'Corporate Organizations',
    description: 'On-site medical standby, event coverage, employee wellness transport, and workplace emergency preparedness.',
  },
];

const benefits = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Dedicated Dispatch',
    description: 'Your own priority channel with automated queuing. Contract partners average sub-4-minute response for emergency calls.',
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: 'Contract Ambulance Services',
    description: 'Predictable volume-based pricing with transparent billing. Negotiated rates locked in for the contract term with no surprises.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Emergency Backup Support',
    description: 'Guaranteed backup coverage during peak loads, mass casualty incidents, or when your facility needs additional capacity.',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Monthly Reporting & Analytics',
    description: 'Comprehensive dashboards with response times, transport volumes, utilization trends, and SLA compliance metrics.',
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'SLA Management',
    description: 'Contractually guaranteed response times, vehicle availability, and quality benchmarks reviewed quarterly with your team.',
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: 'Priority Response',
    description: 'Contract partners receive top dispatch priority across our fleet of 50+ vehicles serving the greater Chicagoland area.',
  },
];

const serviceOptions = ['ALS', 'BLS', 'ICU', 'Neonatal', 'Bariatric', 'Event'];

type FormData = {
  orgName: string;
  contactPerson: string;
  email: string;
  phone: string;
  monthlyVolume: string;
  services: string[];
  notes: string;
};

export default function Partnerships() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    orgName: '',
    contactPerson: '',
    email: '',
    phone: '',
    monthlyVolume: '',
    services: [],
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const updateField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const toggleService = (svc: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(svc)
        ? prev.services.filter(s => s !== svc)
        : [...prev.services, svc],
    }));
  };

  const validateStep = (s: number): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (s === 1) {
      if (!formData.orgName.trim()) newErrors.orgName = 'Organization name is required';
      if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
      if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    }
    if (s === 2) {
      if (!formData.monthlyVolume.trim()) newErrors.monthlyVolume = 'Please estimate your monthly volume';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) {
      setDirection(1);
      setStep(prev => prev + 1);
    }
  };

  const goBack = () => {
    setDirection(-1);
    setStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <>
      <section className="relative bg-navy-600 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-600/50 to-navy-600" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-sm font-semibold text-emergency-300 uppercase tracking-widest">B2B & Partnerships</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2 mb-4">
              B2B & Partnerships
            </h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">
              Trusted by hospitals, clinics, and corporations across the greater Chicago area.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Who We Partner With</span>
            <h2 className="section-heading mt-2">Target Audience</h2>
            <p className="section-subheading mx-auto mt-3">
              Purpose-built transport solutions designed for the unique needs of each healthcare sector.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {targetAudience.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card p-6 text-center hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-sm font-display font-bold text-navy-600 mb-2">{item.title}</h3>
                <p className="text-xs text-navy-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-navy-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-14"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Why Partner With Us</span>
            <h2 className="section-heading mt-2">Partnership Benefits</h2>
            <p className="section-subheading mx-auto mt-3">
              Comprehensive benefits designed to make your transport operations seamless and efficient.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-emergency-500/10 text-emergency-500 flex items-center justify-center mb-4">
                  {b.icon}
                </div>
                <h3 className="text-base font-display font-bold text-navy-600 mb-2">{b.title}</h3>
                <p className="text-sm text-navy-400 leading-relaxed">{b.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Get Started</span>
            <h2 className="section-heading mt-2">Request a Partnership Quote</h2>
            <p className="section-subheading mx-auto mt-3">
              Fill out the form below and our B2B team will respond within one business day.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-10 md:p-14 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-10 h-10" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-2xl md:text-3xl font-display font-bold text-navy-600 mb-3">
                  Inquiry Submitted
                </h3>
                <p className="text-navy-400 max-w-md mx-auto">
                  Thank you, <strong className="text-navy-600">{formData.contactPerson}</strong>. Your RFQ for <strong className="text-navy-600">{formData.orgName}</strong> has been received. Our partnerships team will reach out within one business day.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="tel:+13125557890" className="btn-secondary">
                    <Phone className="w-4 h-4" />
                    (312) 555-7890
                  </a>
                  <a href="mailto:partnerships@lifelineems.com" className="btn-outline-light border-navy-300 text-navy-600 hover:bg-navy-600 hover:text-white">
                    <Mail className="w-4 h-4" />
                    partnerships@lifelineems.com
                  </a>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <div className="card overflow-hidden bg-white/80 backdrop-blur-xl border border-navy-100/60 shadow-xl shadow-navy-900/10">
              <div className="px-6 md:px-10 pt-8 md:pt-10 pb-2">
                <div className="flex items-center justify-between max-w-md mx-auto mb-2">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                          s < step
                            ? 'bg-emerald-500 text-white'
                            : s === step
                            ? 'bg-navy-600 text-white ring-4 ring-navy-100'
                            : 'bg-navy-100 text-navy-400'
                        }`}
                      >
                        {s < step ? <Check className="w-4 h-4" /> : s}
                      </div>
                      {s < 4 && (
                        <div
                          className={`w-10 sm:w-16 md:w-24 h-1 mx-1 rounded transition-colors duration-300 ${
                            s < step ? 'bg-emerald-400' : 'bg-navy-100'
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between max-w-md mx-auto text-[10px] font-medium text-navy-400 uppercase tracking-wider px-1">
                  <span>Organization</span>
                  <span>Requirements</span>
                  <span>Notes</span>
                  <span>Review</span>
                </div>
              </div>

              <div className="px-6 md:px-10 pb-8 md:pb-10 pt-6">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    {step === 1 && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-navy-600 mb-1.5">Organization Name *</label>
                          <input
                            type="text"
                            value={formData.orgName}
                            onChange={e => updateField('orgName', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors text-sm bg-white/60 backdrop-blur-sm ${
                              errors.orgName
                                ? 'border-emergency-400 focus:ring-2 focus:ring-emergency-100'
                                : 'border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100'
                            }`}
                            placeholder="e.g. Northwestern Medical Center"
                          />
                          {errors.orgName && <p className="text-xs text-emergency-500 mt-1">{errors.orgName}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy-600 mb-1.5">Contact Person *</label>
                          <input
                            type="text"
                            value={formData.contactPerson}
                            onChange={e => updateField('contactPerson', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors text-sm bg-white/60 backdrop-blur-sm ${
                              errors.contactPerson
                                ? 'border-emergency-400 focus:ring-2 focus:ring-emergency-100'
                                : 'border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100'
                            }`}
                            placeholder="e.g. Dr. Sarah Mitchell"
                          />
                          {errors.contactPerson && <p className="text-xs text-emergency-500 mt-1">{errors.contactPerson}</p>}
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-navy-600 mb-1.5">Email *</label>
                            <input
                              type="email"
                              value={formData.email}
                              onChange={e => updateField('email', e.target.value)}
                              className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors text-sm bg-white/60 backdrop-blur-sm ${
                                errors.email
                                  ? 'border-emergency-400 focus:ring-2 focus:ring-emergency-100'
                                  : 'border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100'
                              }`}
                              placeholder="s.mitchell@hospital.org"
                            />
                            {errors.email && <p className="text-xs text-emergency-500 mt-1">{errors.email}</p>}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy-600 mb-1.5">Phone *</label>
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={e => updateField('phone', e.target.value)}
                              className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors text-sm bg-white/60 backdrop-blur-sm ${
                                errors.phone
                                  ? 'border-emergency-400 focus:ring-2 focus:ring-emergency-100'
                                  : 'border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100'
                              }`}
                              placeholder="(312) 555-1234"
                            />
                            {errors.phone && <p className="text-xs text-emergency-500 mt-1">{errors.phone}</p>}
                          </div>
                        </div>
                        <div className="flex justify-end pt-2">
                          <button onClick={goNext} className="btn-primary">
                            Next Step
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-navy-600 mb-1.5">
                            Monthly Transport Volume Estimate *
                          </label>
                          <select
                            value={formData.monthlyVolume}
                            onChange={e => updateField('monthlyVolume', e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors text-sm bg-white/60 backdrop-blur-sm ${
                              errors.monthlyVolume
                                ? 'border-emergency-400 focus:ring-2 focus:ring-emergency-100'
                                : 'border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100'
                            }`}
                          >
                            <option value="">Select estimated volume...</option>
                            <option value="1-10">1-10 transports / month</option>
                            <option value="11-50">11-50 transports / month</option>
                            <option value="51-200">51-200 transports / month</option>
                            <option value="201-500">201-500 transports / month</option>
                            <option value="500+">500+ transports / month</option>
                          </select>
                          {errors.monthlyVolume && <p className="text-xs text-emergency-500 mt-1">{errors.monthlyVolume}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy-600 mb-3">
                            Services Needed
                          </label>
                          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {serviceOptions.map(svc => {
                              const selected = formData.services.includes(svc);
                              return (
                                <button
                                  key={svc}
                                  type="button"
                                  onClick={() => toggleService(svc)}
                                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                                    selected
                                      ? 'bg-navy-600 text-white border-navy-600 shadow-md'
                                      : 'bg-white/60 border-navy-200 text-navy-500 hover:border-navy-300'
                                  }`}
                                >
                                  <div
                                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${
                                      selected
                                        ? 'bg-white border-white'
                                        : 'border-navy-300'
                                    }`}
                                  >
                                    {selected && <Check className="w-3.5 h-3.5 text-navy-600" />}
                                  </div>
                                  {svc}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        <div className="flex justify-between pt-2">
                          <button onClick={goBack} className="btn-secondary">
                            <ArrowRight className="w-4 h-4 rotate-180" />
                            Back
                          </button>
                          <button onClick={goNext} className="btn-primary">
                            Next Step
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-5">
                        <div>
                          <label className="block text-sm font-medium text-navy-600 mb-1.5">
                            Special Requirements or Notes
                          </label>
                          <textarea
                            rows={5}
                            value={formData.notes}
                            onChange={e => updateField('notes', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100 outline-none transition-colors text-sm resize-none bg-white/60 backdrop-blur-sm"
                            placeholder="Tell us about any specific requirements, current challenges, facility access considerations, or anything else we should know..."
                          />
                          <p className="text-xs text-navy-400 mt-1.5">Optional — helps us prepare a tailored proposal.</p>
                        </div>
                        <div className="flex justify-between pt-2">
                          <button onClick={goBack} className="btn-secondary">
                            <ArrowRight className="w-4 h-4 rotate-180" />
                            Back
                          </button>
                          <button onClick={goNext} className="btn-primary">
                            Review Submission
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div className="space-y-5">
                        <div className="bg-navy-50/70 rounded-2xl p-5 md:p-6 space-y-4">
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-navy-400 font-semibold">Organization</p>
                              <p className="text-sm font-semibold text-navy-600 mt-0.5">{formData.orgName}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-navy-400 font-semibold">Contact</p>
                              <p className="text-sm font-semibold text-navy-600 mt-0.5">{formData.contactPerson}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-navy-400 font-semibold">Email</p>
                              <p className="text-sm text-navy-600 mt-0.5">{formData.email}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-navy-400 font-semibold">Phone</p>
                              <p className="text-sm text-navy-600 mt-0.5">{formData.phone}</p>
                            </div>
                          </div>
                          <hr className="border-navy-200" />
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-navy-400 font-semibold">
                                Monthly Volume
                              </p>
                              <p className="text-sm font-semibold text-navy-600 mt-0.5">{formData.monthlyVolume}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-navy-400 font-semibold">
                                Services
                              </p>
                              <div className="flex flex-wrap gap-1.5 mt-1">
                                {formData.services.length > 0 ? (
                                  formData.services.map(s => (
                                    <span
                                      key={s}
                                      className="text-[11px] font-semibold bg-navy-600 text-white px-2.5 py-0.5 rounded-full"
                                    >
                                      {s}
                                    </span>
                                  ))
                                ) : (
                                  <span className="text-sm text-navy-400">None selected</span>
                                )}
                              </div>
                            </div>
                          </div>
                          {formData.notes.trim() && (
                            <>
                              <hr className="border-navy-200" />
                              <div>
                                <p className="text-[10px] uppercase tracking-wider text-navy-400 font-semibold">
                                  Additional Notes
                                </p>
                                <p className="text-sm text-navy-600 mt-0.5">{formData.notes}</p>
                              </div>
                            </>
                          )}
                        </div>

                        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
                          <CheckCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-amber-800">
                            By submitting this RFQ, you agree to our privacy policy. All information is HIPAA-protected and will only be used to prepare your partnership proposal.
                          </p>
                        </div>

                        <div className="flex justify-between pt-2">
                          <button onClick={goBack} className="btn-secondary">
                            <ArrowRight className="w-4 h-4 rotate-180" />
                            Back
                          </button>
                          <button onClick={handleSubmit} className="btn-primary">
                            <Send className="w-4 h-4" />
                            Submit RFQ Request
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.06)_0%,transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Handshake className="w-14 h-14 text-emergency-400 mx-auto mb-5" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Ready to Partner?
            </h2>
            <p className="text-navy-300 max-w-xl mx-auto mb-4 text-lg">
              Let's build a transport partnership that works for your organization.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-8">
              <a href="tel:+13125557890" className="btn-primary text-lg px-8 py-4">
                <Phone className="w-5 h-5" />
                (312) 555-7890
              </a>
              <a href="mailto:partnerships@lifelineems.com" className="btn-outline-light text-lg px-8 py-4">
                <Mail className="w-5 h-5" />
                partnerships@lifelineems.com
              </a>
            </div>
            <p className="text-navy-400 text-sm mt-6">
              Existing partners: reach your dedicated account manager through the Partner Portal or call the partner support line.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
