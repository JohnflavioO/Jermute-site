import "server-only";
import nodemailer from "nodemailer";

/**
 * Entrega do formulário de contato a UMA caixa sob controle do escritório
 * (pedido do Dr. Jermute, 08/12/2026). Sem cópia em banco nem na agência.
 *
 * Variáveis (Vercel, só servidor), todas da conta de e-mail do escritório:
 *   CONTATO_SMTP_HOST, CONTATO_SMTP_PORTA (465 ou 587),
 *   CONTATO_SMTP_USUARIO, CONTATO_SMTP_SENHA,
 *   CONTATO_DESTINO (caixa que recebe; padrão = CONTATO_SMTP_USUARIO)
 */
export type Solicitacao = {
  nome: string;
  email: string | null;
  telefone: string | null;
  tema: string;
  cidadeUf: string;
  prazo: string | null;
};

const TEMAS: Record<string, string> = {
  "familia-e-patrimonio": "Família e Patrimônio",
  "recursos-e-tribunais": "Recursos e Tribunais",
  trabalhista: "Trabalhista",
  eleitoral: "Eleitoral",
  outro: "Outro assunto",
};

function config() {
  const host = process.env.CONTATO_SMTP_HOST;
  const user = process.env.CONTATO_SMTP_USUARIO;
  const pass = process.env.CONTATO_SMTP_SENHA;
  if (!host || !user || !pass) throw new Error("SMTP do escritório não configurado");
  const port = Number(process.env.CONTATO_SMTP_PORTA ?? 465);
  return { host, port, user, pass, destino: process.env.CONTATO_DESTINO || user };
}

function dataBr(iso: string) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

/** Remove quebras de linha (evita injeção de cabeçalhos). */
const linha = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

export async function enviarParaCaixaDoEscritorio(s: Solicitacao) {
  const c = config();
  const transporte = nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.port === 465,
    requireTLS: c.port !== 465,
    auth: { user: c.user, pass: c.pass },
  });

  const tema = TEMAS[s.tema] ?? linha(s.tema);
  const corpo = [
    "Nova solicitação de contato pelo site.",
    "",
    `Nome: ${linha(s.nome)}`,
    `Contato: ${linha(s.email ?? s.telefone ?? "")}`,
    `Tema: ${tema}`,
    `Cidade/UF: ${linha(s.cidadeUf)}`,
    `Data de prazo informada: ${s.prazo ? dataBr(s.prazo) : "não informada"}`,
    "",
    "A pessoa concordou com a Política de Privacidade e foi avisada de que o",
    "primeiro contato não formaliza contratação nem transfere a responsabilidade por prazos.",
  ].join("\n");

  await transporte.sendMail({
    from: { name: "Site Jermute Moraes Advocacia", address: c.user },
    to: c.destino,
    replyTo: s.email ?? undefined,
    subject: linha(`Contato pelo site: ${tema} · ${s.cidadeUf}`),
    text: corpo,
  });
}
