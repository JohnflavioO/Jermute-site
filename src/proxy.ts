import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Prévia restrita (pedido do Dr. Jermute, 03/12/2026).
 *
 * Todo o site exige usuário e senha (HTTP Basic) definidos nas variáveis
 * PREVIA_USUARIO e PREVIA_SENHA da Vercel. Sem elas, ninguém entra:
 * a restrição falha fechada. Remover este arquivo só na publicação aprovada.
 */
function igual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function autorizado(request: NextRequest) {
  const usuario = process.env.PREVIA_USUARIO;
  const senha = process.env.PREVIA_SENHA;
  if (!usuario || !senha) return false;

  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return false;
  const decodificado = Buffer.from(header.slice(6), "base64").toString("utf8");
  const sep = decodificado.indexOf(":");
  if (sep < 0) return false;
  return (
    igual(decodificado.slice(0, sep), usuario) &&
    igual(decodificado.slice(sep + 1), senha)
  );
}

export function proxy(request: NextRequest) {
  if (autorizado(request)) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }
  return new NextResponse("Prévia restrita.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Previa Jermute Moraes", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export const config = {
  // Tudo, exceto os arquivos internos de build (sem conteúdo do site).
  matcher: ["/((?!_next/static|_next/image|api/manter-supabase).*)"],
};
