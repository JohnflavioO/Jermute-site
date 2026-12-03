import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { PageHero } from "@/components/page-hero";
import { getArtigo, getArtigosPublicados } from "@/lib/data";

// Com Cache Components é preciso ao menos um parâmetro; sem artigos publicados usa um marcador que dá 404.
const SEM_ARTIGOS = "__sem-artigos__";

export async function generateStaticParams() {
  const artigos = await getArtigosPublicados();
  return artigos.length ? artigos.map((a) => ({ slug: a.slug })) : [{ slug: SEM_ARTIGOS }];
}

export async function generateMetadata({ params }: PageProps<"/artigos/[slug]">): Promise<Metadata> {
  const a = await getArtigo((await params).slug);
  if (!a) return {};
  return { title: a.seo_titulo ?? a.titulo, description: a.seo_descricao ?? a.resumo ?? undefined };
}

const dataBR = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" });

export default async function ArtigoPage({ params }: PageProps<"/artigos/[slug]">) {
  const a = await getArtigo((await params).slug);
  if (!a) notFound();
  return (
    <>
      <PageHero
        eyebrow={a.publicado_em ? `Artigo · ${dataBR.format(new Date(a.publicado_em))}` : "Artigo"}
        title={a.titulo}
      >
        {a.resumo ? <p>{a.resumo}</p> : null}
      </PageHero>
      <article className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <Markdown>{a.conteudo}</Markdown>
        <p className="mt-12 max-w-2xl border-t border-line pt-5 text-sm text-muted">
          Conteúdo informativo, que não substitui a análise do caso concreto.{" "}
          <Link href="/contato" className="text-navy underline decoration-gold-ink underline-offset-4">
            Solicitar contato
          </Link>
        </p>
      </article>
    </>
  );
}
