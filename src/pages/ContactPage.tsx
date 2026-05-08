import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronRight, Send, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import InnerPageHeader from '../components/InnerPageHeader';
import amcAerial from '../assets/amc/amc-aerial.jpg';

const SPECIALTIES = [
  'Internal Medicine',
  'Cardiology',
  'Pediatrics',
  'Gynecology',
  'Orthopedics',
  'Emergency Medicine',
  'General Surgery',
  'Dermatology',
  'Neurology',
  'Diagnostic Imaging',
];

const INFO = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'Paseo de la Marina #4116, Col. El Médano',
    sub: 'Cabo San Lucas, B.C.S., C.P. 23453',
    href: 'https://maps.google.com/?q=Paseo+de+la+Marina+4116+Cabo+San+Lucas+BCS',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+52 (624) 143-4911',
    sub: 'Monday to Sunday: 24 hours',
    href: 'tel:+526241434911',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@amchospitals.com',
    sub: 'We reply within 24 hours',
    href: 'mailto:info@amchospitals.com',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Monday to Sunday: 24 hours',
    sub: 'AMC Hospital',
    href: null,
  },
];

type FormState = {
  name: string;
  email: string;
  phone: string;
  specialty: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const item = {
  hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', specialty: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email';
    if (!form.phone.trim()) e.phone = 'Please enter a phone number';
    if (!form.specialty) e.specialty = 'Please select a specialty';
    if (!form.message.trim()) e.message = 'Please include a short message';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSuccess(true);
    setForm({ name: '', email: '', phone: '', specialty: '', message: '' });
  }

  function field(key: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">
      <Navbar />
      <main>
        <InnerPageHeader
          eyebrow="Get in Touch"
          title="Contact\nUs"
          subtitle="Request an appointment, ask a question, or find us in Cabo San Lucas. Our team is here to help, 24 hours a day."
          breadcrumb="Contact Us"
          image={amcAerial}
          imageAlt="AMC Hospitals campus aerial view"
        />

        {/* Info cards */}
        <section className="bg-white pt-16 pb-0">
          <div className="container-px mx-auto max-w-[1400px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {INFO.map(({ icon: Icon, label, value, sub, href }) => (
                <motion.div key={label} variants={item}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md hover:border-medical-200 transition-all duration-300 h-full"
                    >
                      <CardContent Icon={Icon} label={label} value={value} sub={sub} />
                    </a>
                  ) : (
                    <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm h-full">
                      <CardContent Icon={Icon} label={label} value={value} sub={sub} />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Map + Form */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container-px mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-4"
              >
                <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm aspect-[4/3] lg:aspect-auto lg:h-[520px]">
                  <iframe
                    title="AMC Hospitals location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.7!2d-109.9167!3d22.8893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86af4b3b8b2b2b2b%3A0x0!2sPaseo+de+la+Marina+4116%2C+Cabo+San+Lucas%2C+B.C.S.!5e0!3m2!1sen!2smx!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>

                <a
                  href="https://maps.google.com/?q=Paseo+de+la+Marina+4116+Cabo+San+Lucas+BCS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-medical-700 hover:text-medical-800 transition-colors"
                >
                  <MapPin className="h-4 w-4 flex-none" />
                  Paseo de la Marina #4116, Col. El Médano, Cabo San Lucas, B.C.S., C.P. 23453
                  <ChevronRight className="h-3.5 w-3.5 flex-none" />
                </a>
              </motion.div>

              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="rounded-2xl border border-slate-100 bg-white shadow-sm p-8 md:p-10"
              >
                {success ? (
                  <div className="flex flex-col items-center text-center gap-5 py-12">
                    <div className="grid place-items-center h-16 w-16 rounded-full bg-green-50 text-green-600">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">Request received</h3>
                      <p className="mt-2 text-slate-500 text-sm leading-relaxed max-w-xs">
                        Thank you. Our care team will get back to you shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="mt-2 text-sm font-medium text-medical-700 hover:text-medical-800 transition-colors"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <span className="inline-flex items-center gap-2 rounded-full border border-medical-200 bg-medical-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-medical-700 mb-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-medical-500" />
                        Appointment Request
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                        Request an <span className="text-medical-700">appointment</span>
                      </h2>
                      <p className="mt-2 text-sm text-slate-500">All requests are handled with confidentiality and care.</p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field label="Full name" error={errors.name}>
                          <input
                            type="text"
                            placeholder="Your full name"
                            value={form.name}
                            onChange={(e) => field('name', e.target.value)}
                            className={input(!!errors.name)}
                          />
                        </Field>
                        <Field label="Phone number" error={errors.phone}>
                    <input
                      type="tel"
                      placeholder="+52 624 000 0000"
                      value={form.phone}
                      onChange={(e) => field('phone', e.target.value)}
                      className={input(!!errors.phone)}
                    />
                        </Field>
                      </div>

                      <Field label="Email address" error={errors.email}>
                        <input
                          type="email"
                          placeholder="name@example.com"
                          value={form.email}
                          onChange={(e) => field('email', e.target.value)}
                          className={input(!!errors.email)}
                        />
                      </Field>

                      <Field label="Specialty" error={errors.specialty}>
                        <select
                          value={form.specialty}
                          onChange={(e) => field('specialty', e.target.value)}
                          className={input(!!errors.specialty) + ' bg-white'}
                        >
                          <option value="">Select a specialty</option>
                          {SPECIALTIES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </Field>

                      <Field label="Message" error={errors.message}>
                        <textarea
                          rows={4}
                          placeholder="Tell us briefly how we can help"
                          value={form.message}
                          onChange={(e) => field('message', e.target.value)}
                          className={input(!!errors.message) + ' resize-none'}
                        />
                      </Field>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-medical-700 px-7 py-3.5 text-sm font-semibold text-white hover:bg-medical-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-60 shadow-lg shadow-medical-900/15"
                      >
                        {submitting ? (
                          <>
                            <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send Request
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function CardContent({ Icon, label, value, sub }: { Icon: React.ElementType; label: string; value: string; sub: string }) {
  return (
    <>
      <div className="grid place-items-center h-10 w-10 rounded-xl bg-medical-50 text-medical-700 group-hover:bg-medical-100 transition-colors">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-slate-900">{value}</p>
        <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
      </div>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-700 tracking-wide">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function input(hasError: boolean) {
  return `w-full rounded-xl border px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-200 focus:ring-2 focus:ring-medical-300 focus:border-medical-400 ${
    hasError ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
  }`;
}
