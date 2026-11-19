type Props = {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
};

export default function SectionHeading({ eyebrow, title, accent, subtitle }: Props) {
  return (
    <div className="max-w-2xl">
      <span className="chip text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-500 dark:text-brand-300">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
        {title} {accent && <span className="gradient-text">{accent}</span>}
      </h2>
      {subtitle && <p className="mt-4 text-[15px] leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}
