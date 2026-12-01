import type { ReactNode } from "react";

/** Faixa azul-noturno de abertura das páginas internas. */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark bg-navy text-ivory">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 md:py-16">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
        {children ? (
          <div className="mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/85">{children}</div>
        ) : null}
      </div>
    </section>
  );
}
