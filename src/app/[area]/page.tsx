import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/arrow";
import { Markdown } from "@/components/markdown";
import { PageHero } from "@/components/page-hero";
import { getArea, getAreas } from "@/lib/data";

export async function generateStaticParams() {
  const areas = await getAreas();
  return areas.filter((a) => a.ativo).map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[area]">): Promise<Metadata> {
  const area = await getArea((await params).area);
  if (!area) return {};
  return { title: area.nome, description: area.resumo ?? undefined };
}

export default async function AreaPage({ params }: PageProps<"/[area]">) {
  const area = await getArea((await params).area);
  if (!area || !area.ativo) notFound();

  return (
    <>
      <PageHero eyebrow="Área de atuação" title={area.nome}>
        {area.resumo ? <p>{area.resumo}</p> : null}
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        {area.conteudo ? (
          <Markdown>{area.conteudo}</Markdown>
        ) : (
          <div className="max-w-2xl border-t border-line pt-5">
            <h2 className="eyebrow text-gold-ink">Conteúdo em revisão</h2>
            <p className="mt-3 leading-relaxed text-muted">
              O conteúdo desta página está sendo revisto para o novo site e será
              publicado em breve.
            </p>
          </div>
        )}

        <div className="mt-12 max-w-2xl border-t border-line pt-5">
          <h2 className="eyebrow text-gold-ink">Método de trabalho</h2>
          <p className="mt-3 font-serif text-xl text-navy">
            Entender o caso. Explicar as opções. Definir os próximos passos.
          </p>
          <Link
            href={`/contato?area=${area.slug}`}
            className="mt-8 inline-flex items-center gap-6 bg-navy px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-navy-soft"
          >
            Falar com o advogado <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
