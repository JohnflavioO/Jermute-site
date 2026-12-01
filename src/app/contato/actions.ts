"use server";

import { supabasePublic } from "@/lib/supabase";

export type ContatoState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "erro"; mensagem: string; campos?: Record<string, string> };

function texto(form: FormData, nome: string, max: number) {
  const v = String(form.get(nome) ?? "").trim();
  return v ? v.slice(0, max) : null;
}

export async function enviarContato(_prev: ContatoState, form: FormData): Promise<ContatoState> {
  // Campo-armadilha para robôs: pessoas não veem nem preenchem
  if (form.get("site")) return { status: "ok" };

  const nome = texto(form, "nome", 120);
  const email = texto(form, "email", 200);
  const telefone = texto(form, "telefone", 40);
  const area = texto(form, "area", 80);
  const mensagem = texto(form, "mensagem", 4000);
  const consentimento = form.get("consentimento") === "on";

  const campos: Record<string, string> = {};
  if (!nome || nome.length < 2) campos.nome = "Informe seu nome.";
  if (!email && !telefone) campos.email = "Informe um e-mail ou telefone para retorno.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) campos.email = "E-mail inválido.";
  if (!mensagem) campos.mensagem = "Escreva uma mensagem.";
  if (!consentimento) campos.consentimento = "É preciso concordar para enviarmos o retorno.";
  if (Object.keys(campos).length) {
    return { status: "erro", mensagem: "Revise os campos destacados.", campos };
  }

  const { error } = await supabasePublic().from("leads").insert({
    nome: nome!,
    email,
    telefone,
    area_slug: area,
    mensagem: mensagem!,
    origem: "site:/contato",
    consentimento,
  });

  if (error) {
    console.error("Falha ao salvar contato", error);
    return {
      status: "erro",
      mensagem: "Não foi possível enviar agora. Tente novamente em instantes.",
    };
  }
  return { status: "ok" };
}
