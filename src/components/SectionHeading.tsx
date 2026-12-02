interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ index, title, subtitle, className = 'mb-10' }: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="font-mono text-xs font-medium tracking-wider text-blue-400 tabular-nums">
        {index}
      </p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
