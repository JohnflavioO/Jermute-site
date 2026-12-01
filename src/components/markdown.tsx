import { marked } from "marked";

/**
 * Renderiza conteúdo editorial em Markdown vindo do banco.
 * O conteúdo é escrito apenas pela equipe (sem acesso público de escrita).
 */
export function Markdown({ children, className }: { children: string; className?: string }) {
  const html = marked.parse(children, { async: false, gfm: true });
  return <div className={`prose-jmm ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
