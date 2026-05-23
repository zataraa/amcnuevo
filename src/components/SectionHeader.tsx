import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
};

export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }: Props) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-3xl ${alignClasses}`}>
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-medical-100 bg-medical-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] eyebrow-accent">
          <span className="h-1.5 w-1.5 rounded-full eyebrow-dot" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 institutional-heading text-3xl sm:text-4xl md:text-5xl text-slate-900 text-balance">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p className="mt-5 text-base md:text-lg text-[#504b4c]/80 text-balance">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
