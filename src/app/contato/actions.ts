"use server";

import { enviarParaCaixaDoEscritorio } from "@/lib/email";

export type ContatoState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "erro"; mensagem: string; campos?: Record<string, string> };

function texto(form: FormData, nome: string, max: number) {
  const v = String(form.get(nome) ?? "").trim();
  return v ? v.slice(0, max) : null;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Formulário inicial (bloco 5): nome, contato, tema, cidade/UF e eventual data de prazo. */
export async function enviarContato(_prev: ContatoState, form: FormData): Promise<ContatoState> {
  // Campo-armadilha para robôs: pessoas não veem nem preenchem
  if (form.get("site")) return { status: "ok" };

  const nome = texto(form, "nome", 120);
  const contato = texto(form, "contato", 200);
  const tema = texto(form, "tema", 80);
  const cidadeUf = texto(form, "cidade_uf", 80);
  const prazo = texto(form, "data_prazo", 10);
  const consentimento = form.get("consentimento") === "on";

  const campos: Record<string, string> = {};
  if (!nome || nome.length < 2) campos.nome = "Informe seu nome.";

  let email: string | null = null;
  let telefone: string | null = null;
  if (!contato) {
    campos.contato = "Informe um telefone ou e-mail para retorno.";
  } else if (contato.includes("@")) {
    if (EMAIL.test(contato)) email = contato;
    else campos.contato = "E-mail inválido.";
  } else if (contato.replace(/\D/g, "").length >= 10) {
    telefone = contato.slice(0, 40);
  } else {
    campos.contato = "Informe o telefone com DDD ou um e-mail.";
  }

  if (!tema) campos.tema = "Escolha o tema.";
  if (!cidadeUf || cidadeUf.length < 2) campos.cidade_uf = "Informe a cidade e o estado.";
  if (prazo && !/^\d{4}-\d{2}-\d{2}$/.test(prazo)) campos.data_prazo = "Data inválida.";
  if (!consentimento) campos.consentimento = "É preciso concordar para recebermos o contato.";

  if (Object.keys(campos).length) {
    return { status: "erro", mensagem: "Revise os campos destacados.", campos };
  }

  // Envio único para a caixa do escritório. Nada é gravado em banco nem em log.
  try {
    await enviarParaCaixaDoEscritorio({ nome: nome!, email, telefone, tema: tema!, cidadeUf: cidadeUf!, prazo });
  } catch (e) {
    console.error("Falha ao enviar contato:", e instanceof Error ? e.name : "erro");
    return {
      status: "erro",
      mensagem: "Não foi possível enviar agora. Tente novamente ou ligue para a central.",
    };
  }
  return { status: "ok" };
}
