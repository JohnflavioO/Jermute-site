import type { Escritorio } from "@/lib/data";

/** Advogado, OABs, endereços e canais de contato. */
export function EscritorioInfo({ e, compacto = false }: { e: Escritorio; compacto?: boolean }) {
  return (
    <div className={compacto ? "grid gap-6 text-sm sm:grid-cols-3" : "grid gap-8"}>
      <div>
        <p className="font-semibold text-navy">{e.advogado}</p>
        <ul className="mt-1 text-muted">
          {e.oabs.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
      {e.enderecos.map((end) => (
        <address key={end.cidade} className="not-italic">
          <p className="eyebrow text-gold-ink">{end.cidade}</p>
          <p className="mt-2 leading-relaxed text-muted">
            {end.linhas.map((l, i) => (
              <span key={i} className="block">{l}</span>
            ))}
          </p>
        </address>
      ))}
    </div>
  );
}

export function Canais({ e }: { e: Escritorio }) {
  return (
    <ul className="grid gap-2 text-sm">
      {e.telefone ? (
        <li>
          <a href={`tel:${e.telefone.e164}`} className="text-navy underline decoration-gold-ink underline-offset-4">
            {e.telefone.exibicao}
          </a>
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
      {e.horario ? <li className="text-muted">{e.horario}</li> : null}
    </ul>
  );
}
