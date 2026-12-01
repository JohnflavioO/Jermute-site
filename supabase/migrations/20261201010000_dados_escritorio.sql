-- Dados oficiais do escritório (fonte: Dr. Jermute + site antigo jermute.adv.br)
insert into public.configuracoes (chave, valor) values
('escritorio', '{
  "advogado": "Dr. Jermute Miranda Moraes",
  "oabs": ["OAB/SP 437.369", "OAB/DF 80.338", "OAB/SC 80.423", "OAB/PR 138.399"],
  "enderecos": [
    {"cidade": "Brasília / DF", "linhas": ["SHS Quadra 6, Conjunto A, Bloco A, Sala 501", "Complexo Brasil 21, Asa Sul", "CEP 70316-102"]},
    {"cidade": "São Paulo / SP", "linhas": ["Av. Pedro Forner, 403, Centro", "Engenheiro Coelho/SP", "CEP 13445-019"]}
  ],
  "telefone": {"exibicao": "(11) 98339-6044", "e164": "+5511983396044"},
  "horario": "Horário a combinar",
  "instagram": "https://www.instagram.com/jermuteadv"
}'::jsonb)
on conflict (chave) do update set valor = excluded.valor;
