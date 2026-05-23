import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronRight, Send, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import InnerPageHeader from '../components/InnerPageHeader';
import amcAerial from '../assets/amc/amc-aerial.jpg';
import { useLanguage } from '../context/LanguageContext';

const infoIcons = [MapPin, Phone, Mail, Clock];
const infoHrefs = [
  'https://maps.google.com/?q=Paseo+de+la+Marina+4116+Cabo+San+Lucas+BCS',
  'tel:+526241434911',
  'mailto:info@amchospitals.com',
  null,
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
  const { t } = useLanguage();
  const page = t.contactPage;
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', specialty: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    const e: Errors = {};
    if (!form.name.trim()) e.name = t.contact.form.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.contact.form.errors.email;
    if (!form.phone.trim()) e.phone = t.contact.form.errors.phone;
    if (!form.specialty) e.specialty = t.contact.form.errors.specialty;
    if (!form.message.trim()) e.message = t.contact.form.errors.message;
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
          eyebrow={page.hero.eyebrow}
          title={page.hero.title}
          subtitle={page.hero.subtitle}
          breadcrumb={page.hero.breadcrumb}
          image={amcAerial}
          imageAlt={page.hero.imageAlt}
        />

        {/* Locations (full list) */}
        <section className="bg-white pt-12 md:pt-14 pb-0">
          <div className="container-px mx-auto max-w-[1400px]">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">{page.locations.eyebrow}</p>
              <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight text-slate-900 font-[family-name:Times_New_Roman,Times,serif]">
                {page.locations.titlePrefix} <span className="text-medical-700">{page.locations.titleAccent}</span> {page.locations.titleSuffix}
              </h2>
              <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
                {page.locations.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {t.footer.locations.map((location) => (
                <div key={location.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-slate-500">{location.name}</div>
                  <a
                    className="mt-2 inline-block text-slate-900 text-base font-semibold tracking-tight hover:text-medical-700 transition-colors"
                    href={`tel:${location.phone.replace(/[^+\\d]/g, '')}`}
                  >
                    {location.phone}
                  </a>
                  <div className="mt-3 text-sm text-slate-600 leading-relaxed">{location.address}</div>
                  <div className="mt-3 text-xs text-slate-500">{location.hours}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info cards */}
        <section className="bg-white pt-14 md:pt-16 pb-0">
          <div className="container-px mx-auto max-w-[1400px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {page.infoCards.map(({ label, value, sub }, index) => {
                const Icon = infoIcons[index] ?? MapPin;
                const href = infoHrefs[index];

                return (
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
                );
              })}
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
                    title={page.formPanel.mapLabel}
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
                  {page.formPanel.mapLabel}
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
                      <h3 className="text-xl font-semibold text-slate-900">{page.formPanel.successTitle}</h3>
                      <p className="mt-2 text-slate-500 text-sm leading-relaxed max-w-xs">
                        {page.formPanel.successText}
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="mt-2 text-sm font-medium text-medical-700 hover:text-medical-800 transition-colors"
                    >
                      {page.formPanel.sendAnother}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <span className="inline-flex items-center gap-2 rounded-full border border-medical-200 bg-medical-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-medical-700 mb-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-medical-500" />
                        {page.formPanel.eyebrow}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight font-[family-name:Times_New_Roman,Times,serif]">
                        {page.formPanel.titlePrefix} <span className="text-medical-700">{page.formPanel.titleAccent}</span>
                      </h2>
                      <p className="mt-2 text-sm text-slate-500">{page.formPanel.note}</p>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field label={t.contact.form.name} error={errors.name}>
                          <input
                            type="text"
                            placeholder={t.contact.form.namePlaceholder}
                            value={form.name}
                            onChange={(e) => field('name', e.target.value)}
                            className={input(!!errors.name)}
                          />
                        </Field>
                        <Field label={t.contact.form.phone} error={errors.phone}>
                    <input
                      type="tel"
                      placeholder="+52 624 000 0000"
                      value={form.phone}
                      onChange={(e) => field('phone', e.target.value)}
                      className={input(!!errors.phone)}
                    />
                        </Field>
                      </div>

                      <Field label={t.contact.form.email} error={errors.email}>
                        <input
                          type="email"
                          placeholder={t.contact.form.emailPlaceholder}
                          value={form.email}
                          onChange={(e) => field('email', e.target.value)}
                          className={input(!!errors.email)}
                        />
                      </Field>

                      <Field label={t.contact.form.specialty} error={errors.specialty}>
                        <select
                          value={form.specialty}
                          onChange={(e) => field('specialty', e.target.value)}
                          className={input(!!errors.specialty) + ' bg-white'}
                        >
                          <option value="">{t.contact.form.specialtyPlaceholder}</option>
                          {page.specialties.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </Field>

                      <Field label={t.contact.form.message} error={errors.message}>
                        <textarea
                          rows={4}
                          placeholder={t.contact.form.messagePlaceholder}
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
                            {t.contact.form.submitting}
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            {t.contact.form.submit}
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
