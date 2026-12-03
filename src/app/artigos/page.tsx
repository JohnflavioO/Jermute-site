import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { getArtigosPublicados } from "@/lib/data";

export const metadata: Metadata = { title: "Artigos" };

const dataBR = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" });

export default async function ArtigosPage() {
  const artigos = await getArtigosPublicados();

  return (
    <>
      <PageHero eyebrow="Artigos" title="Leituras sobre família, patrimônio e recursos." />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        {artigos.length === 0 ? (
          <p className="max-w-xl border-t border-line pt-5 text-muted">
            Os artigos estão sendo migrados para o novo site e serão publicados aqui em breve.
          </p>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {artigos.map((a) => (
              <li key={a.id} className="border-t border-line pt-5">
                {a.publicado_em ? (
                  <p className="eyebrow text-gold-ink">{dataBR.format(new Date(a.publicado_em))}</p>
                ) : null}
                <h2 className="mt-2 font-serif text-2xl text-navy">
                  <Link href={`/artigos/${a.slug}`} className="hover:underline hover:decoration-gold-ink hover:underline-offset-4">
                    {a.titulo}
                  </Link>
                </h2>
                {a.resumo ? <p className="mt-2 text-sm leading-relaxed text-muted">{a.resumo}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
