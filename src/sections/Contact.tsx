import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { useLanguage } from '../context/LanguageContext';

type FormState = {
  name: string;
  email: string;
  phone: string;
  specialty: string;
  date: string;
  message: string;
};

const initial: FormState = {
  name: '',
  email: '',
  phone: '',
  specialty: '',
  date: '',
  message: '',
};

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const update = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) e.name = t.contact.form.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.contact.form.errors.email;
    if (form.phone.trim().length < 6) e.phone = t.contact.form.errors.phone;
    if (!form.specialty) e.specialty = t.contact.form.errors.specialty;
    if (form.message.trim().length < 10) e.message = t.contact.form.errors.message;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    await new Promise((r) => setTimeout(r, 900));
    setStatus('success');
    setForm(initial);
    setTimeout(() => setStatus('idle'), 5000);
  };

  const infos = [
    { icon: MapPin, ...t.contact.info.address },
    { icon: Phone, ...t.contact.info.phone },
    { icon: Mail, ...t.contact.info.email },
    { icon: Clock, ...t.contact.info.hours },
  ];

  return (
    <section id="contact" className="section-y bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="mt-14 grid lg:grid-cols-5 gap-6">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-3xl bg-gradient-to-br from-medical-700 to-medical-950 text-white p-8 md:p-10 flex flex-col gap-6">
              <div>
                <h3 className="font-display text-2xl font-semibold">AMC Hospitals</h3>
                <p className="mt-2 text-white/75 text-sm">
                  Our patient services team is available every day to help you plan your visit.
                </p>
              </div>
              <div className="space-y-4">
                {infos.map((info, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="grid place-items-center h-10 w-10 rounded-xl bg-white/10 border border-white/10 flex-none">
                      <info.icon className="h-5 w-5" />
                    </span>
                    <div className="text-sm">
                      <div className="text-white/60 uppercase tracking-wider text-xs font-semibold">
                        {info.label}
                      </div>
                      <div className="mt-0.5 font-medium">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-6 border-t border-white/10 text-xs text-white/60">
                For emergencies please call our 24/7 line immediately.
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/70 bg-white p-6 md:p-8 shadow-sm grid md:grid-cols-2 gap-5"
            >
              <Field
                label={t.contact.form.name}
                placeholder={t.contact.form.namePlaceholder}
                value={form.name}
                onChange={(v) => update('name', v)}
                error={errors.name}
                required
              />
              <Field
                label={t.contact.form.email}
                type="email"
                placeholder={t.contact.form.emailPlaceholder}
                value={form.email}
                onChange={(v) => update('email', v)}
                error={errors.email}
                required
              />
              <Field
                label={t.contact.form.phone}
                type="tel"
                placeholder={t.contact.form.phonePlaceholder}
                value={form.phone}
                onChange={(v) => update('phone', v)}
                error={errors.phone}
                required
              />
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  {t.contact.form.specialty}
                </label>
                <select
                  value={form.specialty}
                  onChange={(e) => update('specialty', e.target.value)}
                  className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-medical-400 focus:ring-2 focus:ring-medical-200 ${
                    errors.specialty ? 'border-red-300' : 'border-slate-200'
                  }`}
                >
                  <option value="">{t.contact.form.specialtyPlaceholder}</option>
                  {t.specialties.items.map((s) => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                {errors.specialty && <p className="mt-1.5 text-xs text-red-500">{errors.specialty}</p>}
              </div>
              <Field
                label={t.contact.form.date}
                type="date"
                value={form.date}
                onChange={(v) => update('date', v)}
              />
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  {t.contact.form.message}
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-medical-400 focus:ring-2 focus:ring-medical-200 ${
                    errors.message ? 'border-red-300' : 'border-slate-200'
                  }`}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
              </div>

              <div className="md:col-span-2 flex items-center justify-between gap-4 flex-wrap">
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {t.contact.form.success}
                    </motion.div>
                  )}
                </AnimatePresence>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="ml-auto group inline-flex items-center gap-2 rounded-full bg-medical-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-medical-600/20 hover:bg-medical-700 disabled:opacity-70 transition-all"
                >
                  {status === 'submitting' ? t.contact.form.submitting : t.contact.form.submit}
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-medical-600"> *</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-medical-400 focus:ring-2 focus:ring-medical-200 ${
          error ? 'border-red-300' : 'border-slate-200'
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}
