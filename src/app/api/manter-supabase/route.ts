import { connection } from "next/server";
import { supabasePublic } from "@/lib/supabase";

/**
 * Chamado 1x por dia pelo agendamento da Vercel (vercel.json → crons).
 * Faz uma leitura simples para o projeto gratuito do Supabase não ser
 * pausado por inatividade. Não expõe dados.
 */
export async function GET(request: Request) {
  await connection();
  const segredo = process.env.CRON_SECRET;
  if (segredo && request.headers.get("authorization") !== `Bearer ${segredo}`) {
    return new Response("Não autorizado.", { status: 401 });
  }
  const { error } = await supabasePublic().from("areas").select("slug").limit(1);
  if (error) {
    console.error("Supabase indisponível no ping diário:", error.code);
    return Response.json({ ok: false }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
