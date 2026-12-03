import type { Escritorio } from "@/lib/data";

/** "Jermute Miranda Moraes | OAB/SP … | OAB/PR …" — identificação do responsável. */
export function Responsavel({ e, className }: { e: Escritorio; className?: string }) {
  return (
    <p className={className}>
      <span className="font-semibold text-navy">{e.advogado}</span>
      {e.oabs.map((o) => (
        <span key={o}>
          {" "}
          <span className="whitespace-nowrap">
            <span aria-hidden="true" className="pr-2 text-gold-ink">|</span>
            {o}
          </span>
        </span>
      ))}
    </p>
  );
}

/** Central de atendimento (endereço real) e canais. */
export function Central({ e }: { e: Escritorio }) {
  return (
    <div className="grid gap-6">
      {e.enderecos.map((end) => (
        <address key={end.cidade} className="not-italic">
          <p className="eyebrow text-gold-ink">Central de atendimento · {end.cidade}</p>
          <p className="mt-2 leading-relaxed text-muted">
            {end.linhas.map((l, i) => (
              <span key={i} className="block">{l}</span>
            ))}
          </p>
        </address>
      ))}
      <Canais e={e} />
    </div>
  );
}

export function Canais({ e }: { e: Escritorio }) {
  return (
    <ul className="grid gap-2 text-sm">
      {e.telefone ? (
        <li>
          <a href={`tel:${e.telefone.e164}`} className="text-base font-semibold text-navy underline decoration-gold-ink underline-offset-4">
            {e.telefone.exibicao}
          </a>
          {e.horario ? <span className="block text-muted">{e.horario}</span> : null}
        </li>
      ) : null}
      {e.whatsapp ? (
        <li>
          <a
            href={`https://wa.me/${e.whatsapp.e164.replace(/\D/g, "")}`}
            className="text-navy underline decoration-gold-ink underline-offset-4"
          >
            WhatsApp {e.whatsapp.exibicao}
          </a>
        </li>
      ) : null}
      {e.instagram ? (
        <li>
          <a href={e.instagram} className="text-navy underline decoration-gold-ink underline-offset-4">
            Instagram
          </a>
        </li>
      ) : null}
    </ul>
  );
}
