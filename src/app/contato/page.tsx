import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { getAreas } from "@/lib/data";
import { ContatoForm } from "./contato-form";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale diretamente com o advogado. Atendimento por vídeo e presencial quando necessário.",
};

async function Formulario({ searchParams }: { searchParams: PageProps<"/contato">["searchParams"] }) {
  const areas = (await getAreas()).filter((a) => a.ativo).map(({ slug, nome }) => ({ slug, nome }));
  const sp = await searchParams;
  const area = typeof sp.area === "string" && areas.some((a) => a.slug === sp.area) ? sp.area : undefined;
  return <ContatoForm areas={areas} areaInicial={area} />;
}

export default function ContatoPage({ searchParams }: PageProps<"/contato">) {
  return (
    <>
      <PageHero eyebrow="Contato" title="Conte o que está acontecendo.">
        <p>Atendimento direto com o advogado, por vídeo e presencial quando necessário.</p>
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <div className="max-w-2xl">
          <Suspense fallback={<p className="text-muted">Carregando formulário…</p>}>
            <Formulario searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
