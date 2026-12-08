import { cacheLife } from "next/cache";
import type { Area, Artigo, Pagina } from "./database.types";
import { supabasePublic } from "./supabase";

export async function getAreas(): Promise<Area[]> {
  "use cache";
  cacheLife("hours");
  const { data, error } = await supabasePublic()
    .from("areas")
    .select("*")
    .order("ordem");
  if (error) throw new Error(`Erro ao carregar áreas: ${error.message}`);
  return data;
}

export async function getArea(slug: string): Promise<Area | null> {
  const areas = await getAreas();
  return areas.find((a) => a.slug === slug) ?? null;
}

export async function getArtigosPublicados(): Promise<Artigo[]> {
  "use cache";
  cacheLife("hours");
  const { data, error } = await supabasePublic()
    .from("artigos")
    .select("*")
    .order("publicado_em", { ascending: false });
  if (error) throw new Error(`Erro ao carregar artigos: ${error.message}`);
  return data;
}

export type Escritorio = {
  advogado: string;
  oabs: string[];
  enderecos: { cidade: string; linhas: string[] }[];
  telefone?: { exibicao: string; e164: string };
  whatsapp?: { exibicao: string; e164: string };
  celular_secundario?: { exibicao: string; e164: string; exibir?: boolean };
  horario?: string;
  instagram?: string;
  razao_social?: string;
  cnpj?: string;
};

export async function getEscritorio(): Promise<Escritorio | null> {
  "use cache";
  cacheLife("hours");
  const { data, error } = await supabasePublic()
    .from("configuracoes")
    .select("valor")
    .eq("chave", "escritorio")
    .maybeSingle();
  if (error) throw new Error(`Erro ao carregar dados do escritório: ${error.message}`);
  return (data?.valor as Escritorio | undefined) ?? null;
}

export async function getPagina(slug: string): Promise<Pagina | null> {
  "use cache";
  cacheLife("hours");
  const { data, error } = await supabasePublic()
    .from("paginas")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(`Erro ao carregar página ${slug}: ${error.message}`);
  return data;
}

export async function getArtigo(slug: string): Promise<Artigo | null> {
  const artigos = await getArtigosPublicados();
  return artigos.find((a) => a.slug === slug) ?? null;
}
