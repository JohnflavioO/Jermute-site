-- Registro diário de atividade: evita a pausa do plano gratuito (7 dias sem uso)
-- e deixa visível, no próprio banco, que o agendamento está rodando.
create table if not exists public.manutencao_atividade (
  id bigint generated always as identity primary key,
  origem text not null default 'agendamento-vercel',
  criado_em timestamptz not null default now()
);
alter table public.manutencao_atividade enable row level security;
-- Sem políticas: ninguém lê nem grava direto pela API. Só a função abaixo grava.
revoke all on public.manutencao_atividade from anon, authenticated;

create or replace function public.registrar_atividade()
returns timestamptz
language plpgsql
security definer
set search_path = ''
as $$
declare
  agora timestamptz := now();
begin
  -- No máximo um registro por hora, para a função não poder ser usada para encher a tabela.
  if not exists (
    select 1 from public.manutencao_atividade
    where criado_em > agora - interval '1 hour'
  ) then
    insert into public.manutencao_atividade (criado_em) values (agora);
  end if;
  -- Guarda só os últimos 60 dias.
  delete from public.manutencao_atividade where criado_em < agora - interval '60 days';
  return agora;
end;
$$;

revoke all on function public.registrar_atividade() from public;
grant execute on function public.registrar_atividade() to anon;

insert into public.manutencao_atividade (origem) values ('criacao-manual');
