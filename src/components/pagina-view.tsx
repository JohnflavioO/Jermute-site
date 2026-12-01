import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPagina } from "@/lib/data";
import { Arrow } from "./arrow";
import { Markdown } from "./markdown";
import { PageHero } from "./page-hero";

export async function paginaMetadata(slug: string): Promise<Metadata> {
  const p = await getPagina(slug);
  return p ? { title: p.titulo, description: p.resumo ?? undefined } : {};
}

/** Página institucional cujo conteúdo vem da tabela `paginas`. */
export async function PaginaView({ slug, cta = false }: { slug: string; cta?: boolean }) {
  const p = await getPagina(slug);
  if (!p) notFound();
  return (
    <>
      <PageHero eyebrow={p.rotulo ?? p.titulo} title={p.titulo}>
        {p.resumo ? <p>{p.resumo}</p> : null}
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <Markdown>{p.conteudo}</Markdown>
        {cta ? (
          <Link
            href="/contato"
            className="mt-12 inline-flex items-center gap-6 bg-navy px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-navy-soft"
          >
            Agendar consulta <Arrow />
          </Link>
        ) : null}
      </section>
    </>
  );
}
