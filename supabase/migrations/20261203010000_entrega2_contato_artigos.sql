-- Entrega 2 (briefing do Dr. Jermute, blocos 3 a 5)

-- Bloco 5: formulário inicial pede só nome, contato, tema, cidade/UF e data de prazo.
-- Sem mensagem livre (evita informações sigilosas); a coluna fica opcional para registros antigos.
alter table public.leads alter column mensagem drop not null;
alter table public.leads drop constraint if exists leads_mensagem_check;
alter table public.leads add constraint leads_mensagem_check
  check (mensagem is null or char_length(mensagem) between 1 and 4000);
alter table public.leads add column cidade_uf text
  check (cidade_uf is null or char_length(cidade_uf) between 2 and 80);
alter table public.leads add column data_prazo date;

-- Bloco 5: contato oficial — central em Brasília; celular de SP é secundário e não aparece no site.
update public.configuracoes set valor = '{
  "advogado": "Jermute Miranda Moraes",
  "oabs": ["OAB/SP 437.369", "OAB/PR 138.399", "OAB/SC 80.423", "OAB/DF 80.338"],
  "enderecos": [
    {"cidade": "Brasília / DF", "linhas": ["SHS Quadra 6, Conjunto A, Bloco A, Sala 601", "Complexo Brasil 21, Asa Sul", "CEP 70316-102, Brasília/DF"]}
  ],
  "telefone": {"exibicao": "(61) 2107-9424", "e164": "+556121079424"},
  "horario": "Secretaria em horário comercial",
  "instagram": "https://www.instagram.com/jermuteadv",
  "celular_secundario": {"exibicao": "(11) 98339-6044", "e164": "+5511983396044", "exibir": false}
}'::jsonb
where chave = 'escritorio';

-- Bloco 4: duas pautas iniciais como rascunho (só aparecem quando publicadas).
insert into public.artigos (slug, titulo, resumo, conteudo, area_id, publicado)
select 'inventario-o-que-reunir-antes-da-primeira-consulta',
       'Inventário: o que reunir antes da primeira consulta',
       null,
       'Rascunho — texto a ser escrito pelo escritório.',
       (select id from public.areas where slug = 'familia-e-patrimonio'),
       false
where not exists (select 1 from public.artigos where slug = 'inventario-o-que-reunir-antes-da-primeira-consulta');

insert into public.artigos (slug, titulo, resumo, conteudo, area_id, publicado)
select 'recebi-uma-decisao-judicial-o-que-verificar-antes-de-recorrer',
       'Recebi uma decisão judicial: o que verificar antes de recorrer?',
       null,
       'Rascunho — texto a ser escrito pelo escritório.',
       (select id from public.areas where slug = 'recursos-e-tribunais'),
       false
where not exists (select 1 from public.artigos where slug = 'recebi-uma-decisao-judicial-o-que-verificar-antes-de-recorrer');

-- Política de privacidade: contato pela central (celular de SP é secundário)
update public.paginas set conteudo = replace(conteudo, '- **Telefone:** (11) 98339-6044', '- **Telefone (central em Brasília, horário comercial):** (61) 2107-9424') where slug = 'politica-de-privacidade';
