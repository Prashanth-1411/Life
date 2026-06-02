import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, ChevronRight, ChevronLeft, Check, CheckCircle, ArrowRight, Send, Ambulance, Heart, Activity, Hospital, CalendarDays, User, Home, Navigation, Stethoscope, AlertCircle, X } from 'lucide-react';

const steps = [
  { label: 'Patient', icon: User },
  { label: 'Pickup', icon: Home },
  { label: 'Hospital', icon: Hospital },
  { label: 'Date & Time', icon: CalendarDays },
  { label: 'Medical', icon: Stethoscope },
  { label: 'Review', icon: CheckCircle },
];

interface FormData {
  patientName: string;
  patientAge: string;
  patientContact: string;
  pickupStreet: string;
  pickupCity: string;
  pickupState: string;
  pickupZip: string;
  pickupNotes: string;
  hospitalName: string;
  hospitalAddress: string;
  hospitalDepartment: string;
  transportDate: string;
  transportTime: string;
  returnTransport: boolean;
  medicalOxygen: boolean;
  medicalWheelchair: boolean;
  medicalStretcher: boolean;
  medicalVentilator: boolean;
  medicalAttendant: boolean;
}

interface Errors {
  [key: string]: string;
}

function SuccessScreen({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center py-12 px-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
        className="w-24 h-24 mx-auto mb-6 rounded-full bg-emerald-100 flex items-center justify-center"
      >
        <CheckCircle className="w-12 h-12 text-emerald-500" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-2xl md:text-3xl font-display font-bold text-navy-600 mb-3">
          Booking Successfully Submitted!
        </h3>
        <p className="text-navy-400 max-w-md mx-auto mb-6">
          Your non-emergency transport request has been received. We will confirm your booking within 30 minutes.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center gap-8 mb-8"
      >
        <div className="text-6xl">🚑</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="space-y-3"
      >
        <p className="text-sm text-navy-500">
          A confirmation will be sent to your contact number shortly.
        </p>
        <button onClick={onReset} className="btn-secondary mt-4">
          <ArrowRight className="w-4 h-4" />
          Book Another Transport
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Contact() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState<FormData>({
    patientName: '',
    patientAge: '',
    patientContact: '',
    pickupStreet: '',
    pickupCity: '',
    pickupState: '',
    pickupZip: '',
    pickupNotes: '',
    hospitalName: '',
    hospitalAddress: '',
    hospitalDepartment: '',
    transportDate: '',
    transportTime: '',
    returnTransport: false,
    medicalOxygen: false,
    medicalWheelchair: false,
    medicalStretcher: false,
    medicalVentilator: false,
    medicalAttendant: false,
  });

  const [generalForm, setGeneralForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [generalSubmitted, setGeneralSubmitted] = useState(false);

  const update = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Errors = {};
    switch (step) {
      case 0:
        if (!form.patientName.trim()) newErrors.patientName = 'Patient name is required';
        if (!form.patientAge.trim()) newErrors.patientAge = 'Age is required';
        else if (isNaN(Number(form.patientAge)) || Number(form.patientAge) < 0 || Number(form.patientAge) > 150)
          newErrors.patientAge = 'Enter a valid age (0-150)';
        if (!form.patientContact.trim()) newErrors.patientContact = 'Contact number is required';
        else if (!/^[\d\s\-\(\)\+]{7,}$/.test(form.patientContact.trim()))
          newErrors.patientContact = 'Enter a valid phone number';
        break;
      case 1:
        if (!form.pickupStreet.trim()) newErrors.pickupStreet = 'Street address is required';
        if (!form.pickupCity.trim()) newErrors.pickupCity = 'City is required';
        if (!form.pickupState.trim()) newErrors.pickupState = 'State is required';
        if (!form.pickupZip.trim()) newErrors.pickupZip = 'ZIP code is required';
        break;
      case 2:
        if (!form.hospitalName.trim()) newErrors.hospitalName = 'Hospital name is required';
        if (!form.hospitalAddress.trim()) newErrors.hospitalAddress = 'Hospital address is required';
        break;
      case 3:
        if (!form.transportDate.trim()) newErrors.transportDate = 'Date is required';
        if (!form.transportTime.trim()) newErrors.transportTime = 'Time is required';
        break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    if (!validateStep(currentStep)) return;
    setShowSuccess(true);
  };

  const resetBooking = () => {
    setCurrentStep(0);
    setShowSuccess(false);
    setErrors({});
    setForm({
      patientName: '',
      patientAge: '',
      patientContact: '',
      pickupStreet: '',
      pickupCity: '',
      pickupState: '',
      pickupZip: '',
      pickupNotes: '',
      hospitalName: '',
      hospitalAddress: '',
      hospitalDepartment: '',
      transportDate: '',
      transportTime: '',
      returnTransport: false,
      medicalOxygen: false,
      medicalWheelchair: false,
      medicalStretcher: false,
      medicalVentilator: false,
      medicalAttendant: false,
    });
  };

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralSubmitted(true);
  };

  const renderField = (
    label: string,
    field: keyof FormData,
    type: string = 'text',
    placeholder: string = '',
    required: boolean = true
  ) => (
    <div>
      <label className="block text-sm font-medium text-navy-600 mb-1.5">
        {label} {required && <span className="text-emergency-500">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          rows={3}
          value={form[field] as string}
          onChange={(e) => update(field, e.target.value)}
          className={`w-full px-4 py-2.5 rounded-xl border ${
            errors[field] ? 'border-emergency-500 bg-emergency-50/50' : 'border-navy-200 focus:border-navy-400'
          } focus:ring-2 focus:ring-navy-100 outline-none transition-colors text-sm resize-none`}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          value={form[field] as string}
          onChange={(e) => update(field, e.target.value)}
          className={`w-full px-4 py-2.5 rounded-xl border ${
            errors[field] ? 'border-emergency-500 bg-emergency-50/50' : 'border-navy-200 focus:border-navy-400'
          } focus:ring-2 focus:ring-navy-100 outline-none transition-colors text-sm`}
          placeholder={placeholder}
        />
      )}
      {errors[field] && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-emergency-500 mt-1 flex items-center gap-1"
        >
          <AlertCircle className="w-3 h-3" /> {errors[field]}
        </motion.p>
      )}
    </div>
  );

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  const [direction, setDirection] = useState(0);

  const handleNextWithDir = () => {
    setDirection(1);
    handleNext();
  };

  const handlePrevWithDir = () => {
    setDirection(-1);
    handlePrev();
  };

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-navy-600">Patient Information</h4>
                <p className="text-xs text-navy-400">Who is this transport for?</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {renderField('Patient Full Name', 'patientName', 'text', 'John Doe')}
              {renderField('Age', 'patientAge', 'number', '45')}
            </div>
            {renderField('Contact Number', 'patientContact', 'tel', '(555) 123-4567')}
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center">
                <Home className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-navy-600">Pickup Address</h4>
                <p className="text-xs text-navy-400">Where should we pick up the patient?</p>
              </div>
            </div>
            {renderField('Street Address', 'pickupStreet', 'text', '123 Main St, Apt 4B')}
            <div className="grid sm:grid-cols-3 gap-4">
              {renderField('City', 'pickupCity', 'text', 'Chicago')}
              {renderField('State', 'pickupState', 'text', 'IL')}
              {renderField('ZIP Code', 'pickupZip', 'text', '60601')}
            </div>
            {renderField('Pickup Notes (optional)', 'pickupNotes', 'textarea', 'Landmark, gate code, floor number, etc.', false)}
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center">
                <Hospital className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-navy-600">Destination Hospital</h4>
                <p className="text-xs text-navy-400">Where is the patient going?</p>
              </div>
            </div>
            {renderField('Hospital Name', 'hospitalName', 'text', 'Midwest Medical Center')}
            {renderField('Hospital Address', 'hospitalAddress', 'text', '500 Healthcare Blvd, Chicago, IL 60607')}
            {renderField('Department / Unit (optional)', 'hospitalDepartment', 'text', 'ER, Radiology, ICU, etc.', false)}
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center">
                <CalendarDays className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-navy-600">Date & Time</h4>
                <p className="text-xs text-navy-400">When is the transport needed?</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {renderField('Transport Date', 'transportDate', 'date')}
              {renderField('Preferred Time', 'transportTime', 'time')}
            </div>
            <label className="flex items-center gap-3 p-4 rounded-xl border border-navy-200 hover:border-navy-400 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={form.returnTransport}
                onChange={(e) => update('returnTransport', e.target.checked)}
                className="w-4 h-4 rounded border-navy-300 text-emergency-500 focus:ring-emergency-500"
              />
              <div>
                <span className="text-sm font-medium text-navy-600">This is a return / round-trip transport</span>
                <p className="text-xs text-navy-400">Same pickup and drop-off in reverse</p>
              </div>
            </label>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-navy-600">Medical Requirements</h4>
                <p className="text-xs text-navy-400">Select all equipment or assistance needed</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { key: 'medicalOxygen', label: 'Oxygen', desc: ' Supplemental O₂ during transport' },
                { key: 'medicalWheelchair', label: 'Wheelchair', desc: ' Wheelchair accessible transport' },
                { key: 'medicalStretcher', label: 'Stretcher', desc: ' Stretcher / gurney transport' },
                { key: 'medicalVentilator', label: 'Ventilator', desc: ' Ventilator support required' },
                { key: 'medicalAttendant', label: 'Attendant', desc: ' Medical attendant to accompany' },
              ].map((item) => (
                <label
                  key={item.key}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    form[item.key as keyof FormData]
                      ? 'border-emergency-500 bg-emergency-50/50'
                      : 'border-navy-200 hover:border-navy-400'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form[item.key as keyof FormData] as boolean}
                    onChange={(e) => update(item.key as keyof FormData, e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-navy-300 text-emergency-500 focus:ring-emergency-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-navy-600">{item.label}</span>
                    <p className="text-xs text-navy-400">{item.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-navy-600">Review & Confirm</h4>
                <p className="text-xs text-navy-400">Please verify all information before submitting</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-navy-50 rounded-xl p-4 space-y-3 text-sm">
                <div>
                  <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">Patient</span>
                  <p className="text-navy-600 font-medium">{form.patientName || '—'} | Age: {form.patientAge || '—'}</p>
                  <p className="text-navy-500">{form.patientContact || '—'}</p>
                </div>
                <div className="border-t border-navy-200" />
                <div>
                  <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">Pickup</span>
                  <p className="text-navy-600">{form.pickupStreet || '—'}</p>
                  <p className="text-navy-500">{form.pickupCity}{form.pickupCity && form.pickupState ? ', ' : ''}{form.pickupState} {form.pickupZip}</p>
                  {form.pickupNotes && <p className="text-navy-400 text-xs mt-1">Note: {form.pickupNotes}</p>}
                </div>
                <div className="border-t border-navy-200" />
                <div>
                  <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">Destination</span>
                  <p className="text-navy-600 font-medium">{form.hospitalName || '—'}</p>
                  <p className="text-navy-500">{form.hospitalAddress || '—'}</p>
                  {form.hospitalDepartment && <p className="text-navy-400 text-xs mt-1">Dept: {form.hospitalDepartment}</p>}
                </div>
                <div className="border-t border-navy-200" />
                <div>
                  <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">Schedule</span>
                  <p className="text-navy-600">{form.transportDate || '—'} at {form.transportTime || '—'}</p>
                  {form.returnTransport && <p className="text-navy-500 text-xs mt-1">Includes return transport</p>}
                </div>
                <div className="border-t border-navy-200" />
                <div>
                  <span className="text-xs font-semibold text-navy-400 uppercase tracking-wider">Medical Requirements</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {form.medicalOxygen && <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 text-xs px-2.5 py-1 rounded-full">Oxygen</span>}
                    {form.medicalWheelchair && <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 text-xs px-2.5 py-1 rounded-full">Wheelchair</span>}
                    {form.medicalStretcher && <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 text-xs px-2.5 py-1 rounded-full">Stretcher</span>}
                    {form.medicalVentilator && <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 text-xs px-2.5 py-1 rounded-full">Ventilator</span>}
                    {form.medicalAttendant && <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full">Attendant</span>}
                    {!form.medicalOxygen && !form.medicalWheelchair && !form.medicalStretcher && !form.medicalVentilator && !form.medicalAttendant && (
                      <span className="text-navy-400">None selected</span>
                    )}
                  </div>
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                <p>By submitting, you authorize LifeLine EMS to dispatch a transport unit. We may call to confirm or clarify details. For medical emergencies, call 911 immediately.</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const progressPercent = ((currentStep + 1) / steps.length) * 100;

  return (
    <>
      <section className="relative bg-navy-600 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(220,38,38,0.08)_0%,transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold text-emergency-300 uppercase tracking-widest">Get In Touch</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2 mb-4">
              Contact & Book a Transport
            </h1>
            <p className="text-navy-200 text-lg max-w-2xl mx-auto">
              For emergencies, always call 911 or our emergency hotline. Use the forms below for non-emergency inquiries and scheduled transport.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-navy-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="card bg-emergency-500 text-white p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative flex h-6 w-6 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-50" />
                <span className="relative inline-flex rounded-full h-6 w-6 bg-white" />
              </div>
              <div>
                <p className="text-lg md:text-xl font-bold">Active Medical Emergency?</p>
                <p className="text-white/80 text-sm">Do not use this form. Hang up and dial our emergency line now.</p>
              </div>
            </div>
            <a href="tel:+18005551234" className="inline-flex items-center gap-2 bg-white text-emergency-600 font-bold px-8 py-4 rounded-xl text-lg hover:bg-navy-50 transition-colors shrink-0">
              <Phone className="w-5 h-5" />
              1-800-555-1234
            </a>
          </div>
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
            <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Contact Information</span>
            <h2 className="section-heading mt-2">How to Reach Us</h2>
            <p className="section-subheading mx-auto mt-3">
              Multiple ways to get in touch — we're here when you need us.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              className="card p-6 md:p-8 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-emergency-500/10 text-emergency-500 flex items-center justify-center mx-auto mb-4 emergency-pulse">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-navy-600 mb-2">Emergency Hotline</h3>
              <a href="tel:+18005551234" className="text-2xl font-bold text-emergency-500 hover:underline block mb-1">
                1-800-555-1234
              </a>
              <p className="text-sm text-navy-400">Available 24/7/365 — dispatch within 60 seconds</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card p-6 md:p-8 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-navy-600 mb-2">Email & WhatsApp</h3>
              <a href="mailto:dispatch@lifeline-ems.com" className="text-sm font-medium text-navy-600 hover:text-emergency-500 transition-colors block mb-1">
                dispatch@lifeline-ems.com
              </a>
              <a
                href="https://wa.me/18005551234"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card p-6 md:p-8 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-navy-50 text-navy-600 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-navy-600 mb-2">Location & Hours</h3>
              <address className="text-sm text-navy-500 not-italic mb-3">
                742 Medical Center Dr, Suite 100<br />Chicago, IL 60601
              </address>
              <div className="space-y-1 text-xs text-navy-400">
                <p><span className="font-semibold text-emergency-500">Emergency:</span> 24/7/365</p>
                <p><span className="font-semibold text-navy-600">Non-Emergency:</span> 6 AM – 10 PM Daily</p>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="card p-6 md:p-8 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-navy-600">Our Coverage Area</h3>
                </div>
                <div className="flex-1 rounded-2xl bg-gradient-to-br from-navy-50 via-navy-100/50 to-navy-50 border border-navy-200 flex items-center justify-center p-8 min-h-[280px]">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-navy-300 mx-auto mb-3" />
                    <p className="text-navy-400 font-medium">Interactive Map</p>
                    <p className="text-navy-300 text-xs mt-1">Serving all of Cook County & surrounding areas</p>
                    <div className="mt-4 flex items-center justify-center gap-2 text-xs text-navy-400">
                      <span className="w-2 h-2 rounded-full bg-emergency-500" />
                      Emergency coverage — 5 min avg response
                    </div>
                    <div className="mt-1 flex items-center justify-center gap-2 text-xs text-navy-400">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      Non-emergency coverage — 60 min window
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div className="card p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy-600 flex items-center justify-center">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-navy-600">Send Us a Message</h3>
                    <p className="text-xs text-navy-400">We respond within 2 hours during business hours</p>
                  </div>
                </div>
                {generalSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h4 className="font-display font-bold text-navy-600 mb-2">Message Sent</h4>
                    <p className="text-navy-400 text-sm">Thank you! Our team will get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleGeneralSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-600 mb-1.5">Name <span className="text-emergency-500">*</span></label>
                        <input
                          type="text" required
                          value={generalForm.name}
                          onChange={(e) => setGeneralForm({ ...generalForm, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100 outline-none transition-colors text-sm"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-600 mb-1.5">Email <span className="text-emergency-500">*</span></label>
                        <input
                          type="email" required
                          value={generalForm.email}
                          onChange={(e) => setGeneralForm({ ...generalForm, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100 outline-none transition-colors text-sm"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-600 mb-1.5">Phone</label>
                      <input
                        type="tel"
                        value={generalForm.phone}
                        onChange={(e) => setGeneralForm({ ...generalForm, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100 outline-none transition-colors text-sm"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-600 mb-1.5">Message <span className="text-emergency-500">*</span></label>
                      <textarea
                        required rows={4}
                        value={generalForm.message}
                        onChange={(e) => setGeneralForm({ ...generalForm, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-navy-400 focus:ring-2 focus:ring-navy-100 outline-none transition-colors text-sm resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full">
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            id="booking"
          >
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-emergency-500 uppercase tracking-widest">Scheduled Transport</span>
              <h2 className="section-heading mt-2">Book Non-Emergency Patient Transport</h2>
              <p className="section-subheading mx-auto mt-3">
                Complete the 6-step wizard below and we'll confirm your booking within 30 minutes.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="card p-6 md:p-8 lg:p-10">
                {showSuccess ? (
                  <SuccessScreen onReset={resetBooking} />
                ) : (
                  <>
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-2">
                        {steps.map((s, i) => {
                          const StepIcon = s.icon;
                          const isActive = i === currentStep;
                          const isComplete = i < currentStep;
                          return (
                            <div key={s.label} className="flex flex-col items-center">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                                  isComplete
                                    ? 'bg-emerald-500 text-white'
                                    : isActive
                                    ? 'bg-emergency-500 text-white shadow-lg shadow-emergency-500/30'
                                    : 'bg-navy-100 text-navy-400'
                                }`}
                              >
                                {isComplete ? <Check className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                              </div>
                              <span
                                className={`text-[10px] font-medium mt-1 hidden sm:block ${
                                  isActive ? 'text-emergency-500' : isComplete ? 'text-emerald-500' : 'text-navy-400'
                                }`}
                              >
                                {s.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="relative mt-2 h-2 bg-navy-100 rounded-full overflow-hidden">
                        <motion.div
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-emergency-500 to-emergency-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                        />
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-xs text-navy-400">Step {currentStep + 1} of {steps.length}</span>
                        <span className="text-xs text-navy-400">{Math.round(progressPercent)}% Complete</span>
                      </div>
                    </div>

                    <div className="min-h-[340px]">
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                          key={currentStep}
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                        >
                          {renderStepContent(currentStep)}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-navy-100">
                      <button
                        type="button"
                        onClick={handlePrevWithDir}
                        disabled={currentStep === 0}
                        className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-navy-600"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Back
                      </button>
                      {currentStep === steps.length - 1 ? (
                        <button type="button" onClick={handleSubmit} className="btn-primary">
                          <CheckCircle className="w-4 h-4" />
                          Confirm & Submit Booking
                        </button>
                      ) : (
                        <button type="button" onClick={handleNextWithDir} className="btn-primary">
                          Next Step
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="max-w-2xl mx-auto mb-8">
              <div className="w-16 h-16 rounded-full bg-emergency-500/10 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-emergency-400" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-3">Emergency Disclaimer</h3>
              <p className="text-navy-300 leading-relaxed">
                If you are experiencing a medical emergency, <span className="text-emergency-400 font-bold">call 911 immediately</span>.
                Do not use this form or website for emergency situations. After calling 911,
                you can contact LifeLine EMS at{' '}
                <a href="tel:+18005551234" className="text-emergency-400 font-bold hover:underline">1-800-555-1234</a>{' '}
                to alert our dispatch team. LifeLine EMS is a registered medical transport provider.
                In a life-threatening emergency, always call 911 first.
              </p>
            </div>

            <div className="border-t border-navy-800 pt-8">
              <p className="text-navy-400 mb-4">Prefer to book by phone?</p>
              <a
                href="tel:+18005555678"
                className="inline-flex items-center gap-3 bg-emergency-500 hover:bg-emergency-600 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:scale-105 active:scale-100"
              >
                <Phone className="w-5 h-5" />
                Call Non-Emergency Line: 1-800-555-5678
              </a>
              <p className="text-navy-500 text-xs mt-3">Available daily 6:00 AM – 10:00 PM</p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
