import Link from "next/link";

const nav = [
  { href: "/#atuacao", label: "Atuação" },
  { href: "/#metodo", label: "Método" },
  { href: "/artigos", label: "Artigos" },
];

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-line/60 bg-ivory">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-5 sm:px-8">
        {/* Composição provisória — substituir pelo arquivo oficial do símbolo JM */}
        <Link href="/" className="leading-tight">
          <span className="block font-serif text-lg tracking-wide text-navy">
            JERMUTE MORAES
          </span>
          <span className="eyebrow block text-gold-ink">Advocacia</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-navy hover:text-gold-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contato"
          className="hidden border border-gold-ink/50 px-8 py-2.5 text-sm font-semibold text-navy hover:bg-sand md:inline-block"
        >
          Contato
        </Link>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none border-b border-gold-ink pb-1 text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <nav
            aria-label="Principal"
            className="absolute right-0 z-10 mt-3 flex w-48 flex-col border border-line bg-ivory py-2 shadow-sm"
          >
            {[...nav, { href: "/contato", label: "Contato" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm text-navy hover:bg-sand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
