export function PageHero({
  kicker,
  title,
  titleAccent,
  subtitle,
  children,
}: {
  kicker: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-ink px-6 py-20 text-white sm:px-10 lg:py-24">
      <div
        aria-hidden
        className="glow-accent pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 [--glow:0.5]"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
          {kicker}
        </span>
        <h1 className="display-1 mt-6 text-balance text-white">
          {title} <span className="text-violet-300">{titleAccent}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-zinc-400">
          {subtitle}
        </p>
        {children && (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
