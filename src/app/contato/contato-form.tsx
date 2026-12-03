"use client";

import { useActionState } from "react";
import { Arrow } from "@/components/arrow";
import { enviarContato, type ContatoState } from "./actions";

type Opcao = { slug: string; nome: string };

const inicial: ContatoState = { status: "idle" };

const campoCls =
  "mt-2 block w-full border border-line bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-muted/70 focus:border-navy";
const linkCls = "text-navy underline decoration-gold-ink underline-offset-4";

export function ContatoForm({ areas, areaInicial }: { areas: Opcao[]; areaInicial?: string }) {
  const [state, action, pending] = useActionState(enviarContato, inicial);

  if (state.status === "ok") {
    return (
      <div role="status" className="border-t border-line pt-5">
        <h2 className="font-serif text-2xl text-navy">Contato recebido.</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Nossa central em Brasília retornará em horário comercial pelo meio informado.
          Se houver prazo próximo, não aguarde o retorno para tomar as providências necessárias.
        </p>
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

      <div>
        <label htmlFor="contato" className="text-sm font-semibold text-navy">Telefone ou e-mail</label>
        <input id="contato" name="contato" autoComplete="tel" inputMode="text" required className={campoCls} {...aria("contato")} />
        {erro("contato")}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="tema" className="text-sm font-semibold text-navy">Tema</label>
          <select id="tema" name="tema" defaultValue={areaInicial ?? ""} required className={campoCls} {...aria("tema")}>
            <option value="" disabled>Selecione</option>
            {areas.map((a) => (
              <option key={a.slug} value={a.slug}>{a.nome}</option>
            ))}
            <option value="outro">Outro assunto</option>
          </select>
          {erro("tema")}
        </div>
        <div>
          <label htmlFor="cidade_uf" className="text-sm font-semibold text-navy">Cidade / UF</label>
          <input id="cidade_uf" name="cidade_uf" autoComplete="address-level2" placeholder="Ex.: Curitiba/PR" required className={campoCls} {...aria("cidade_uf")} />
          {erro("cidade_uf")}
        </div>
      </div>

      <div className="sm:max-w-xs">
        <label htmlFor="data_prazo" className="text-sm font-semibold text-navy">
          Data de prazo <span className="font-normal text-muted">(se houver)</span>
        </label>
        <input id="data_prazo" name="data_prazo" type="date" className={campoCls} {...aria("data_prazo")} />
        {erro("data_prazo")}
      </div>

      {/* Armadilha para robôs */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="site">Não preencha</label>
        <input id="site" name="site" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-3 border-l-2 border-gold-ink/60 pl-4 text-sm leading-relaxed text-muted">
        <p>
          Não envie documentos nem informações sigilosas neste formulário. Os detalhes do caso
          são tratados na consulta reservada com o advogado.
        </p>
        <p>
          O primeiro contato não formaliza contratação nem transfere ao escritório a
          responsabilidade por prazos.
        </p>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="consentimento" className="mt-1 size-4 accent-navy" {...aria("consentimento")} />
          <span>
            Li o aviso acima e concordo com o uso destes dados para que o escritório retorne o
            contato, conforme a{" "}
            <a href="/politica-de-privacidade" target="_blank" className={linkCls}>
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
          {pending ? "Enviando…" : "Solicitar contato"} <Arrow />
        </button>
      </div>
    </form>
  );
}
