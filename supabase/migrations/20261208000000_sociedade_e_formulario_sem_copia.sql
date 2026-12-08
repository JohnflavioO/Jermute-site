-- Identificação da sociedade (pedido do Dr. Jermute, 08/12/2026). Sede cadastral fora do site nesta etapa.
update configuracoes
   set valor = valor || jsonb_build_object(
     'razao_social', 'Jermute Moraes Sociedade Individual de Advocacia',
     'cnpj', '70.514.460/0001-13')
 where chave = 'escritorio';

update paginas
   set conteudo = '**Controlador dos dados:** Jermute Moraes Sociedade Individual de Advocacia, CNPJ 70.514.460/0001-13, que utiliza a marca Jermute Moraes Advocacia.' || E'\n\n' || conteudo
 where slug = 'politica-de-privacidade'
   and conteudo not like '**Controlador dos dados:**%';

-- Formulário vai só para a caixa do escritório: o banco da agência não guarda cópia.
drop policy if exists "qualquer visitante pode enviar contato" on leads;
revoke insert on leads from anon, authenticated;
