import Link from "next/link";
import { ArchLines } from "@/components/arch-lines";
import { Arrow } from "@/components/arrow";
import { Responsavel } from "@/components/escritorio-info";
import { getAreas, getArtigosPublicados, getEscritorio } from "@/lib/data";

export default async function Home() {
  const [todas, escritorio, publicados] = await Promise.all([
    getAreas(),
    getEscritorio(),
    getArtigosPublicados(),
  ]);
  const areas = todas.filter((a) => a.ativo && a.destaque_home);
  // Bloco 4: dois espaços, exibidos só quando houver artigos publicados
  const artigos = publicados.slice(0, 2);

  return (
    <>
      <section className="on-dark bg-navy text-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr] md:py-20">
          <div>
            <p className="font-serif text-lg text-gold sm:text-xl">
              Decisões que pedem leitura cuidadosa.
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Advocacia em família, patrimônio e recursos.
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ivory/85">
              Atendimento direto pelo advogado, com central em Brasília e atuação em
              São Paulo, Paraná, Santa Catarina e no Distrito Federal.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/#atuacao"
                className="inline-flex items-center justify-between gap-6 bg-gold px-4 py-3 text-sm font-semibold text-navy hover:bg-[#e2c999] sm:justify-start"
              >
                Conhecer as áreas de atuação <Arrow />
              </Link>
              <Link
                href="/contato"
                className="inline-flex items-center justify-between gap-6 border border-gold/70 px-4 py-3 text-sm font-semibold text-ivory hover:bg-navy-soft sm:justify-start"
              >
                Solicitar contato <Arrow />
              </Link>
            </div>
          </div>
          <ArchLines className="-mb-16 ml-auto w-1/2 max-w-[220px] text-gold md:mx-auto md:mb-0 md:w-full md:max-w-sm" />
        </div>
      </section>

      <section id="atuacao" aria-labelledby="atuacao-titulo" className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <h2 id="atuacao-titulo" className="eyebrow text-gold-ink">
          Áreas de atuação
        </h2>
        <ul className="mt-6 grid gap-8 md:grid-cols-2 md:gap-10">
          {areas.map((a, i) => (
            <li key={a.id} className="border-t border-line pt-5">
              <Link href={`/${a.slug}`} className="group flex items-start justify-between gap-6">
                <div>
                  <span className="eyebrow text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-serif text-2xl text-navy group-hover:underline group-hover:decoration-gold-ink group-hover:underline-offset-4">
                    {a.nome}
                  </h3>
                  {a.resumo ? (
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{a.resumo}</p>
                  ) : null}
                  <span className="mt-4 inline-block text-sm font-semibold text-navy underline decoration-gold-ink underline-offset-4">
                    Conhecer a área
                  </span>
                </div>
                <span className="mt-8 text-gold-ink transition-transform group-hover:translate-x-1">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="como-atendemos" aria-labelledby="como-atendemos-titulo" className="bg-sand/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
          <div>
            <h2 id="como-atendemos-titulo" className="eyebrow text-gold-ink">
              Como atendemos
            </h2>
            <p className="mt-3 font-serif text-2xl leading-snug text-navy">
              Entender o caso. Explicar as opções. Definir os próximos passos.
            </p>
          </div>
          <div className="md:border-l md:border-line md:pl-12">
            <p className="text-[15px] leading-relaxed text-muted">
              Nossa central em Brasília recebe os primeiros contatos em horário
              comercial. Depois de verificar se o escritório pode atender à demanda,
              combinamos, quando cabível, uma consulta reservada com o advogado.
            </p>
            {escritorio ? (
              <div className="mt-6 border-t border-line pt-5 text-sm">
                <p className="eyebrow text-gold-ink">Advogado responsável</p>
                <Responsavel e={escritorio} className="mt-2 leading-relaxed text-muted" />
              </div>
            ) : null}
            <Link
              href="/contato"
              className="mt-8 inline-flex items-center gap-6 bg-navy px-4 py-3 text-sm font-semibold text-ivory hover:bg-navy-soft"
            >
              Solicitar contato <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {artigos.length > 0 ? (
        <section aria-labelledby="artigos-titulo" className="mx-auto max-w-6xl px-4 py-14 sm:px-8">
          <div className="flex items-baseline justify-between gap-6">
            <h2 id="artigos-titulo" className="eyebrow text-gold-ink">
              Artigos
            </h2>
            <Link href="/artigos" className="text-sm text-navy underline decoration-gold-ink underline-offset-4">
              Ver todos
            </Link>
          </div>
          <ul className="mt-6 grid gap-8 md:grid-cols-2 md:gap-10">
            {artigos.map((a) => (
              <li key={a.id} className="border-t border-line pt-5">
                <Link href={`/artigos/${a.slug}`} className="group block">
                  <h3 className="font-serif text-xl leading-snug text-navy group-hover:underline group-hover:decoration-gold-ink group-hover:underline-offset-4">
                    {a.titulo}
                  </h3>
                  {a.resumo ? <p className="mt-2 text-sm leading-relaxed text-muted">{a.resumo}</p> : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
