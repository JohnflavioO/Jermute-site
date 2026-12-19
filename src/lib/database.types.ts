// Gerado a partir do Supabase (projeto jermute-site-sp). Regenerar após mudanças no schema.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: { PostgrestVersion: "17.1" };
  public: {
    Tables: {
      areas: {
        Row: {
          ativo: boolean;
          conteudo: string | null;
          created_at: string;
          destaque_home: boolean;
          id: string;
          nome: string;
          ordem: number;
          origem_url: string | null;
          resumo: string | null;
          slug: string;
          updated_at: string;
        };
        Insert: {
          ativo?: boolean;
          conteudo?: string | null;
          origem_url?: string | null;
          created_at?: string;
          destaque_home?: boolean;
          id?: string;
          nome: string;
          ordem?: number;
          resumo?: string | null;
          slug: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["areas"]["Insert"]>;
        Relationships: [];
      };
      artigos: {
        Row: {
          area_id: string | null;
          capa_url: string | null;
          conteudo: string;
          created_at: string;
          id: string;
          publicado: boolean;
          publicado_em: string | null;
          resumo: string | null;
          seo_descricao: string | null;
          seo_titulo: string | null;
          slug: string;
          titulo: string;
          updated_at: string;
        };
        Insert: {
          area_id?: string | null;
          capa_url?: string | null;
          conteudo?: string;
          created_at?: string;
          id?: string;
          publicado?: boolean;
          publicado_em?: string | null;
          resumo?: string | null;
          seo_descricao?: string | null;
          seo_titulo?: string | null;
          slug: string;
          titulo: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["artigos"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "artigos_area_id_fkey";
            columns: ["area_id"];
            isOneToOne: false;
            referencedRelation: "areas";
            referencedColumns: ["id"];
          },
        ];
      };
      configuracoes: {
        Row: { chave: string; updated_at: string; valor: NonNullable<Json> };
        Insert: { chave: string; updated_at?: string; valor: NonNullable<Json> };
        Update: { chave?: string; updated_at?: string; valor?: NonNullable<Json> };
        Relationships: [];
      };
      leads: {
        Row: {
          area_slug: string | null;
          cidade_uf: string | null;
          consentimento: boolean;
          created_at: string;
          data_prazo: string | null;
          email: string | null;
          id: string;
          mensagem: string | null;
          nome: string;
          origem: string | null;
          telefone: string | null;
        };
        Insert: {
          area_slug?: string | null;
          cidade_uf?: string | null;
          consentimento: boolean;
          created_at?: string;
          data_prazo?: string | null;
          email?: string | null;
          id?: string;
          mensagem?: string | null;
          nome: string;
          origem?: string | null;
          telefone?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["leads"]["Insert"]>;
        Relationships: [];
      };
      paginas: {
        Row: {
          conteudo: string;
          created_at: string;
          id: string;
          origem_url: string | null;
          publicado: boolean;
          resumo: string | null;
          rotulo: string | null;
          slug: string;
          titulo: string;
          updated_at: string;
        };
        Insert: {
          conteudo?: string;
          created_at?: string;
          id?: string;
          origem_url?: string | null;
          publicado?: boolean;
          resumo?: string | null;
          rotulo?: string | null;
          slug: string;
          titulo: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["paginas"]["Insert"]>;
        Relationships: [];
      };
      redirects: {
        Row: {
          ativo: boolean;
          created_at: string;
          destino: string;
          id: string;
          notas: string | null;
          origem: string;
          status: number;
          updated_at: string;
        };
        Insert: {
          ativo?: boolean;
          created_at?: string;
          destino: string;
          id?: string;
          notas?: string | null;
          origem: string;
          status?: number;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["redirects"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      registrar_atividade: { Args: Record<PropertyKey, never>; Returns: string };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};

export type Area = Database["public"]["Tables"]["areas"]["Row"];
export type Artigo = Database["public"]["Tables"]["artigos"]["Row"];
export type Pagina = Database["public"]["Tables"]["paginas"]["Row"];
