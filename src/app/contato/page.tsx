import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { Central, Responsavel } from "@/components/escritorio-info";
import { getAreas, getEscritorio } from "@/lib/data";
import { ContatoForm } from "./contato-form";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Solicite contato com a central do escritório em Brasília, que atende em horário comercial.",
};

async function Formulario({ searchParams }: { searchParams: PageProps<"/contato">["searchParams"] }) {
  const areas = (await getAreas()).filter((a) => a.ativo).map(({ slug, nome }) => ({ slug, nome }));
  const sp = await searchParams;
  const area = typeof sp.area === "string" && areas.some((a) => a.slug === sp.area) ? sp.area : undefined;
  return <ContatoForm areas={areas} areaInicial={area} />;
}

async function Atendimento() {
  const e = await getEscritorio();
  if (!e) return null;
  return (
    <aside aria-label="Dados do escritório" className="grid gap-8 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
      <Central e={e} />
      <div className="border-t border-line pt-5 text-sm">
        <p className="eyebrow text-gold-ink">Advogado responsável</p>
        <Responsavel e={e} className="mt-2 leading-relaxed text-muted" />
      </div>
    </aside>
  );
}

export default function ContatoPage({ searchParams }: PageProps<"/contato">) {
  return (
    <>
      <PageHero eyebrow="Contato" title="Solicitar contato.">
        <p>
          Nossa central em Brasília recebe os primeiros contatos em horário comercial. Depois de
          verificar se o escritório pode atender à demanda, combinamos, quando cabível, uma
          consulta reservada com o advogado.
        </p>
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="max-w-2xl">
            <Suspense fallback={<p className="text-muted">Carregando formulário…</p>}>
              <Formulario searchParams={searchParams} />
            </Suspense>
          </div>
          <Atendimento />
        </div>
      </section>
    </>
  );
}
