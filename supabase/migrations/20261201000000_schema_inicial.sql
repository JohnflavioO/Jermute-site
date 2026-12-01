-- Schema inicial do site Jermute Moraes Advocacia
-- Ver docs/ponto-de-partida.md §5

-- Atualiza updated_at automaticamente
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Áreas de atuação ------------------------------------------------------------
create table public.areas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  nome text not null,
  resumo text,
  ordem int not null default 0,
  destaque_home boolean not null default false,
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger areas_updated_at before update on public.areas
  for each row execute function public.set_updated_at();

alter table public.areas enable row level security;
create policy "areas ativas são públicas" on public.areas
  for select to anon, authenticated using (ativo);

-- Artigos ---------------------------------------------------------------------
create table public.artigos (
  id uuid primary key default gen_random_uuid(),
  area_id uuid references public.areas (id) on delete set null,
  slug text not null unique,
  titulo text not null,
  resumo text,
  conteudo text not null default '',
  capa_url text,
  seo_titulo text,
  seo_descricao text,
  publicado boolean not null default false,
  publicado_em timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index artigos_area_id_idx on public.artigos (area_id);
create index artigos_publicado_em_idx on public.artigos (publicado_em desc) where publicado;
create trigger artigos_updated_at before update on public.artigos
  for each row execute function public.set_updated_at();

alter table public.artigos enable row level security;
create policy "artigos publicados são públicos" on public.artigos
  for select to anon, authenticated
  using (publicado and publicado_em is not null and publicado_em <= now());

-- Contatos (formulário) -------------------------------------------------------
-- Insert público com validação; leitura apenas pelo painel (service role).
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 2 and 120),
  email text check (email is null or char_length(email) <= 200),
  telefone text check (telefone is null or char_length(telefone) <= 40),
  area_slug text check (area_slug is null or char_length(area_slug) <= 80),
  mensagem text not null check (char_length(mensagem) between 1 and 4000),
  origem text check (origem is null or char_length(origem) <= 300),
  consentimento boolean not null,
  created_at timestamptz not null default now(),
  constraint leads_contato_obrigatorio check (email is not null or telefone is not null)
);
create index leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;
create policy "qualquer visitante pode enviar contato" on public.leads
  for insert to anon, authenticated
  with check (consentimento);

-- Mapa de redirecionamentos (migração dos subdomínios WordPress) ---------------
-- Sem acesso público: lido no build/servidor com a chave secreta.
create table public.redirects (
  id uuid primary key default gen_random_uuid(),
  origem text not null unique,
  destino text not null,
  status smallint not null default 301 check (status in (301, 302, 308)),
  ativo boolean not null default false,
  notas text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger redirects_updated_at before update on public.redirects
  for each row execute function public.set_updated_at();

alter table public.redirects enable row level security;

-- Configurações do escritório (contato, OAB, redes) -----------------------------
create table public.configuracoes (
  chave text primary key,
  valor jsonb not null,
  updated_at timestamptz not null default now()
);
create trigger configuracoes_updated_at before update on public.configuracoes
  for each row execute function public.set_updated_at();

alter table public.configuracoes enable row level security;
create policy "configurações são públicas" on public.configuracoes
  for select to anon, authenticated using (true);

-- Dados iniciais -----------------------------------------------------------------
insert into public.areas (slug, nome, resumo, ordem, destaque_home) values
  ('familia-e-patrimonio', 'Família e Patrimônio',
   'Partilhas, disputas familiares, sucessões e organização patrimonial.', 1, true),
  ('recursos-e-tribunais', 'Recursos e Tribunais',
   'Análise de decisões, viabilidade recursal e estratégia de contencioso.', 2, true),
  ('trabalhista', 'Direito Trabalhista', null, 3, false),
  ('eleitoral', 'Direito Eleitoral', null, 4, false);
