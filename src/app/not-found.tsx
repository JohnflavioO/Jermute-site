import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Página não encontrada" title="Este endereço não existe.">
        <p>Ele pode ter mudado com o novo site.</p>
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <Link href="/" className="text-navy underline decoration-gold-ink underline-offset-4">
          Voltar ao início
        </Link>
      </section>
    </>
  );
}
