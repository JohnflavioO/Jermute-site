import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-sand/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-base tracking-wide text-navy">JERMUTE MORAES</p>
          <p className="eyebrow text-gold-ink">Advocacia</p>
          {/* Pendente: número da OAB, endereço e telefone (tabela configuracoes) */}
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-navy">
          <Link href="/#atuacao" className="hover:text-gold-ink">Atuação</Link>
          <Link href="/#metodo" className="hover:text-gold-ink">Método</Link>
          <Link href="/artigos" className="hover:text-gold-ink">Artigos</Link>
          <Link href="/contato" className="hover:text-gold-ink">Contato</Link>
        </nav>
      </div>
    </footer>
  );
}
