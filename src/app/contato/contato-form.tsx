"use client";

import { useActionState } from "react";
import { Arrow } from "@/components/arrow";
import { enviarContato, type ContatoState } from "./actions";

type Opcao = { slug: string; nome: string };

const inicial: ContatoState = { status: "idle" };

const campoCls =
  "mt-2 block w-full border border-line bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-muted/70 focus:border-navy";

export function ContatoForm({ areas, areaInicial }: { areas: Opcao[]; areaInicial?: string }) {
  const [state, action, pending] = useActionState(enviarContato, inicial);

  if (state.status === "ok") {
    return (
      <div role="status" className="border-t border-line pt-5">
        <h2 className="font-serif text-2xl text-navy">Mensagem recebida.</h2>
        <p className="mt-3 text-muted">Obrigado pelo contato. Retornaremos pelo meio informado.</p>
      </div>
    );
  }

  const erros = state.status === "erro" ? state.campos ?? {} : {};
  const erro = (campo: string) =>
    erros[campo] ? (
      <p id={`${campo}-erro`} className="mt-1 text-sm text-[#9b2c2c]">
        {erros[campo]}
      </p>
    ) : null;
  const aria = (campo: string) =>
    erros[campo] ? { "aria-invalid": true, "aria-describedby": `${campo}-erro` } : {};

  return (
    <form action={action} noValidate className="grid gap-6">
      {state.status === "erro" ? (
        <p role="alert" className="border-l-2 border-[#9b2c2c] pl-3 text-sm text-[#9b2c2c]">
          {state.mensagem}
        </p>
      ) : null}

      <div>
        <label htmlFor="nome" className="text-sm font-semibold text-navy">Nome</label>
        <input id="nome" name="nome" autoComplete="name" required className={campoCls} {...aria("nome")} />
        {erro("nome")}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-navy">E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" className={campoCls} {...aria("email")} />
          {erro("email")}
        </div>
        <div>
          <label htmlFor="telefone" className="text-sm font-semibold text-navy">Telefone / WhatsApp</label>
          <input id="telefone" name="telefone" type="tel" autoComplete="tel" className={campoCls} />
        </div>
      </div>

      <div>
        <label htmlFor="area" className="text-sm font-semibold text-navy">Assunto</label>
        <select id="area" name="area" defaultValue={areaInicial ?? ""} className={campoCls}>
          <option value="">Selecione (opcional)</option>
          {areas.map((a) => (
            <option key={a.slug} value={a.slug}>{a.nome}</option>
          ))}
          <option value="outro">Outro assunto</option>
        </select>
      </div>

      <div>
        <label htmlFor="mensagem" className="text-sm font-semibold text-navy">Mensagem</label>
        <textarea id="mensagem" name="mensagem" rows={6} required className={campoCls} {...aria("mensagem")} />
        {erro("mensagem")}
      </div>

      {/* Armadilha para robôs */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="site">Não preencha</label>
        <input id="site" name="site" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="consentimento" className="mt-1 size-4 accent-navy" {...aria("consentimento")} />
          <span>
            Concordo com o uso destes dados para que o escritório entre em contato
            sobre a minha mensagem, conforme a{" "}
            <a href="/politica-de-privacidade" target="_blank" className="text-navy underline decoration-gold-ink underline-offset-4">
              Política de Privacidade
            </a>
            .
          </span>
        </label>
        {erro("consentimento")}
      </div>

      <div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-6 bg-navy px-5 py-3 text-sm font-semibold text-ivory hover:bg-navy-soft disabled:opacity-60"
        >
          {pending ? "Enviando…" : "Enviar mensagem"} <Arrow />
        </button>
      </div>
    </form>
  );
}
