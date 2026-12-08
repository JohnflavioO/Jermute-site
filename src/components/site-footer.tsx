import Link from "next/link";
import { getEscritorio } from "@/lib/data";
import { Central, Responsavel } from "./escritorio-info";
import { Logo } from "./logo";

export async function SiteFooter() {
  const e = await getEscritorio();
  return (
    <footer className="mt-auto border-t border-line bg-sand/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <Logo className="h-12 w-auto self-start" />
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy">
            <Link href="/#atuacao" className="hover:text-gold-ink">Atuação</Link>
            <Link href="/#como-atendemos" className="hover:text-gold-ink">Como atendemos</Link>
            <Link href="/artigos" className="hover:text-gold-ink">Artigos</Link>
            <Link href="/sobre" className="hover:text-gold-ink">Sobre</Link>
            <Link href="/contato" className="hover:text-gold-ink">Contato</Link>
          </nav>
        </div>
        {e ? (
          <div className="mt-10 grid gap-8 border-t border-line pt-8 text-sm md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="eyebrow text-gold-ink">Advogado responsável</p>
              <Responsavel e={e} className="mt-2 leading-relaxed text-muted" />
            </div>
            <Central e={e} />
          </div>
        ) : null}
        <nav
          aria-label="Documentos"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-muted"
        >
          <Link href="/politica-de-privacidade" className="hover:text-navy">Política de privacidade</Link>
          <Link href="/politica-de-uso-dos-cookies" className="hover:text-navy">Política de cookies</Link>
          <Link href="/termo-de-uso" className="hover:text-navy">Termos de uso</Link>
        </nav>
        {e?.razao_social ? (
          <p className="mt-4 text-xs leading-relaxed text-muted">
            <span>{e.razao_social}</span>
            {e.cnpj ? (
              <>
                {" "}· <span className="whitespace-nowrap">CNPJ {e.cnpj}</span>
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    </footer>
  );
}
