-- Páginas institucionais e conteúdo das áreas (migrados do site antigo jermute.adv.br)
create table public.paginas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  titulo text not null,
  rotulo text,
  resumo text,
  conteudo text not null default '',
  origem_url text,
  publicado boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger paginas_updated_at before update on public.paginas
  for each row execute function public.set_updated_at();

alter table public.paginas enable row level security;
create policy "páginas publicadas são públicas" on public.paginas
  for select to anon, authenticated using (publicado);

alter table public.areas add column conteudo text;
alter table public.areas add column origem_url text;


insert into public.paginas (slug, titulo, rotulo, resumo, conteudo, origem_url) values ('sobre', 'O escritório', 'São Paulo | Brasília', $r$Unimos o rigor técnico da advocacia de São Paulo com a presença estratégica em Brasília.$r$, $md$## Além da técnica, a estratégia

Nosso trabalho não termina no protocolo; é ali que a estratégia de alta complexidade se inicia.

Fundado com a premissa de oferecer rigor técnico absoluto perante a complexidade recursal, o Jermute Moraes Advocacia atua como a ponte técnica para a revisão de decisões e a uniformização do direito nas Cortes Superiores.

Nossa atuação é pautada na **advocacia artesanal**. Não operamos por volume, mas por precisão: cada tese é desenhada sob medida para superar as rígidas barreiras de admissibilidade que, segundo dados estatísticos do STF (2025), impedem o julgamento de mérito de cerca de **93,8% do acervo recursal**.

<small>Fonte: Relatório Prestação Jurisdicional 2025.</small>

## A técnica de São Paulo

Rigor analítico e sofisticação jurídica aplicada a causas empresariais e patrimoniais. Construímos teses fundamentadas em precedentes consolidados e doutrina de vanguarda.

## A presença de Brasília

Acompanhamento institucional e técnico diário perante o STJ e o TST. Conhecimento profundo dos ritos e procedimentos regimentais para buscar o melhor trâmite processual.

## O que nos guia

- **Curadoria de causas.** Aceitamos apenas o que acreditamos ser tecnicamente viável. A honestidade sobre o risco é a nossa primeira entrega.
- **Acesso ao sócio.** Em casos de alta complexidade, não existe delegação de estratégia. O cliente fala com quem decide.
- **Combate cirúrgico.** Não discutimos fatos (que não sobem para Brasília); discutimos a violação da Lei e da Constituição.$md$, 'https://jermute.adv.br/o-escritorio/');

insert into public.paginas (slug, titulo, rotulo, resumo, conteudo, origem_url) values ('politica-de-privacidade', 'Política de privacidade', 'Documentos', null, $md$A presente Política de Privacidade tem por objetivo reafirmar o compromisso do escritório **Jermute Moraes Advocacia** com a segurança, a transparência e a proteção dos dados pessoais de seus clientes, parceiros e visitantes. Aqui, descrevemos como coletamos, utilizamos e protegemos suas informações ao acessar nosso site e utilizar nossos serviços.

## 1. Informações que Coletamos

Coletamos informações das seguintes formas:

- **Formulários de Contato e Análise de Caso:** Quando você solicita uma análise de viabilidade ou entra em contato, coletamos dados como nome, e-mail, telefone e informações pertinentes ao caso jurídico relatado.

- **Navegação e Cookies:** Utilizamos cookies e tecnologias semelhantes para entender como você interage com nosso site, visando melhorar sua experiência de navegação e a segurança da plataforma.

- **Comunicação Direta:** Caso você entre em contato via WhatsApp ou telefone disponibilizados no site, os dados fornecidos serão tratados para viabilizar o atendimento solicitado.

## 2. Finalidade do Tratamento de Dados

Os dados coletados são utilizados exclusivamente para:

- Realizar a análise técnica e de viabilidade de recursos para tribunais superiores (STF, STJ, TST).

- Estabelecer comunicação direta para responder dúvidas e solicitações.

- Prestar serviços jurídicos especializados contratados pelo cliente.

- Cumprir obrigações legais ou regulatórias inerentes à advocacia.

## 3. Compartilhamento de Dados

O escritório **Jermute Moraes Advocacia** preza pelo sigilo profissional. Não compartilhamos, vendemos ou alugamos seus dados pessoais a terceiros para fins comerciais. O compartilhamento de dados poderá ocorrer apenas em situações estritamente necessárias, tais como:

- Cumprimento de ordens judiciais ou solicitações de autoridades públicas.

- Uso de plataformas tecnológicas de suporte (ex: hospedagem de site e ferramentas de CRM), desde que estas garantam níveis adequados de proteção de dados.

## 4. Segurança dos Dados

Implementamos medidas técnicas e organizacionais para proteger seus dados contra acessos não autorizados, perda, destruição ou alteração. O acesso às informações coletadas é restrito a profissionais autorizados e vinculados ao dever de confidencialidade.

## 5. Seus Direitos (LGPD)

De acordo com a Lei Geral de Proteção de Dados, você tem o direito de:

- Confirmar a existência de tratamento de seus dados.

- Acessar, corrigir ou atualizar seus dados pessoais.

- Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários.

- Revogar o consentimento para o tratamento de dados a qualquer momento.

## 6. Retenção de Dados

Manteremos seus dados pessoais apenas pelo período necessário para cumprir as finalidades descritas nesta política, observando prazos prescricionais legais e obrigações do Estatuto da Advocacia e da OAB.

## 7. Alterações nesta Política

Esta Política de Privacidade pode ser atualizada periodicamente para refletir mudanças em nossas práticas ou adequações legislativas. Recomendamos a consulta regular a esta página.

## 8. Contato

Para exercer seus direitos ou esclarecer dúvidas sobre como tratamos seus dados, entre em contato através de nossos canais oficiais:


- **Telefone:** (11) 98339-6044

- **Endereços e demais canais:** na [página de contato](/contato).

Última atualização: Janeiro de 2026.$md$, 'https://jermute.adv.br/politica-de-privacidade/');

insert into public.paginas (slug, titulo, rotulo, resumo, conteudo, origem_url) values ('politica-de-uso-dos-cookies', 'Política de uso de cookies', 'Documentos', null, $md$O site **Jermute Moraes Advocacia** utiliza cookies e tecnologias semelhantes para garantir o funcionamento adequado da nossa plataforma, melhorar sua experiência de navegação e entender como nossos serviços são acessados.

## 1. O que são Cookies?

Cookies são pequenos arquivos de texto enviados pelo site ao seu navegador (browser) e armazenados no seu dispositivo (computador, smartphone ou tablet). Eles permitem que o site “lembre” de informações sobre sua visita, como idioma preferido, localização ou o caminho percorrido nas páginas.

## 2. Por que utilizamos Cookies?

Utilizamos cookies para finalidades distintas:

- **Cookies Essenciais:** Necessários para que o site funcione corretamente. Sem eles, algumas funcionalidades básicas podem ficar indisponíveis.

- **Cookies de Desempenho e Analíticos:** Ajudam-nos a entender como os visitantes interagem com o site (quais páginas são mais visitadas, quanto tempo permanecem em cada seção). Utilizamos essas informações para otimizar o conteúdo e a velocidade de carregamento.

- **Cookies de Funcionalidade:** Permitem que o site se lembre de escolhas que você faz (como seu nome em formulários de contato) para proporcionar uma experiência mais personalizada.

- **Cookies de Marketing:** Podem ser usados para direcionar conteúdos relevantes ou entender a eficácia de nossas comunicações em plataformas como o Google ou redes sociais.

## 3. Cookies de Terceiros

Em algumas páginas, utilizamos ferramentas de terceiros para melhorar a interação, como:

- **Google Analytics:** Para análise estatística de tráfego.

- **WhatsApp Business:** Para permitir o início de uma conversa direta com nossa equipe.

- **Google Maps:** Para exibir a localização física de nossos escritórios em Brasília e São Paulo.

Esses terceiros podem coletar seus próprios cookies ao interagir com essas ferramentas.

## 4. Como gerenciar os Cookies?

Você tem total controle sobre os cookies no seu dispositivo. A maioria dos navegadores permite que você:

- **Visualize** os cookies instalados e os apague individualmente.

- **Bloqueie** cookies de terceiros.

- **Bloqueie** cookies de sites específicos.

- **Bloqueie** todos os cookies.

Para ajustar essas preferências, consulte o menu “Opções”, “Configurações” ou “Preferências” do seu navegador. Vale ressaltar que o bloqueio de todos os cookies pode afetar a usabilidade de algumas partes do nosso site.

## 5. Consentimento

Ao continuar a navegar no site do escritório **Jermute Moraes Advocacia** sem alterar as configurações do seu navegador, você concorda com a utilização de cookies conforme descrito nesta política.

## 6. Contato

Se tiver dúvidas sobre nossa Política de Cookies ou sobre como protegemos sua privacidade, entre em contato pelos canais indicados na [página de contato](/contato).

Última atualização: Janeiro de 2026.$md$, 'https://jermute.adv.br/politica-de-uso-dos-cookies/');

insert into public.paginas (slug, titulo, rotulo, resumo, conteudo, origem_url) values ('termo-de-uso', 'Termos de uso', 'Documentos', null, $md$Bem-vindo ao site **jermute.adv.br**. Ao navegar ou utilizar as funcionalidades desta plataforma, você concorda expressamente com os termos e condições abaixo estabelecidos. Recomendamos a leitura cuidadosa deste documento.

## 1. Objeto e Caráter Informativo

O conteúdo disponibilizado neste site, incluindo artigos técnicos, análises estatísticas sobre tribunais superiores e descrições de áreas de atuação, possui caráter estritamente **informativo**.

- A leitura do conteúdo ou o envio de informações via formulário **não estabelece, por si só, uma relação advogado-cliente**.

- O conteúdo não deve ser interpretado como aconselhamento jurídico específico para o seu caso. Consultas jurídicas devem ser realizadas em ambiente privado e formalizadas por contrato.

## 2. Propriedade Intelectual

Todo o conteúdo deste site — incluindo textos, logotipos, vídeos, identidade visual, gráficos e códigos-fonte — é de propriedade exclusiva de **Jermute Moraes Advocacia** ou de seus licenciadores, protegido pelas leis brasileiras de direitos autorais e propriedade industrial.

- É proibida a reprodução, distribuição ou modificação de qualquer conteúdo sem autorização prévia por escrito.

## 3. Uso Adequado do Site

Ao utilizar este site, o usuário compromete-se a:

- Não fornecer informações falsas ou de terceiros sem autorização nos formulários de contato.

- Não utilizar robôs, spiders ou qualquer dispositivo automatizado para acessar o site para fins indevidos.

- Não praticar atos que possam danificar, inutilizar ou sobrecarregar a infraestrutura tecnológica do escritório.

## 4. Análise de Viabilidade e Solicitação de Contato

Ao preencher os campos de “Solicitar Análise de Caso” ou “Agendar Análise de Viabilidade”, o usuário está ciente de que:

- O envio das informações não garante a aceitação da causa pelo escritório.

- O escritório opera sob a lógica da **Advocacia Artesanal**, reservando-se o direito de selecionar os casos de acordo com a complexidade técnica e a disponibilidade estratégica.

- As informações enviadas são tratadas com sigilo, conforme nossa [Política de Privacidade](/politica-de-privacidade).

## 5. Limitação de Responsabilidade

O escritório **Jermute Moraes Advocacia** emprega seus melhores esforços para manter as informações do site atualizadas e precisas. Entretanto, não nos responsabilizamos por:

- Decisões tomadas por terceiros com base exclusiva nas informações genéricas contidas no site.

- Instabilidades técnicas temporárias ou vírus decorrentes do uso da internet por parte do usuário.

- Conteúdo de sites de terceiros eventualmente linkados em nossos artigos.

## 6. Links para Terceiros

Nosso site pode conter links para redes sociais (como WhatsApp) ou referências a portais de notícias jurídicas. Estes sites possuem políticas próprias, e o escritório não exerce controle sobre o conteúdo ou práticas de privacidade de plataformas externas.

## 7. Alterações nos Termos

Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento, visando a melhoria dos serviços ou adequação legal. As alterações passam a vigorar a partir da data de sua publicação no site.

## 8. Foro e Legislação Aplicável

Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de Brasília/DF ou de São Paulo/SP para dirimir quaisquer controvérsias oriundas deste documento, com renúncia a qualquer outro, por mais privilegiado que seja.$md$, 'https://jermute.adv.br/termo-de-uso/');

update public.areas set
  conteudo = $md$## Onde a advocacia comum para, nós começamos

A grande maioria dos recursos falha por um erro de estratégia: tentar discutir fatos ou provas em tribunais que analisam apenas o Direito.

A nossa expertise está na **engenharia de admissibilidade**. Não nos limitamos a recorrer; nós reconstruímos a narrativa do processo para demonstrar a violação direta à Lei Federal ou à Constituição. É assim que destravamos as portas de Brasília para o seu caso.

## Recurso Especial e Agravos

Identificação precisa da violação da legislação infraconstitucional (REsp). Focamos na técnica para superar as barreiras de admissibilidade, prevenindo Súmulas que inviabilizam o enfrentamento do mérito em questões patrimoniais.

## Recursos Extraordinários

Para causas que exigem a reversão na mais alta Corte do país. Atuamos no manejo do Recurso Extraordinário (RE) e Agravos (ARE), construindo teses que comprovam a ofensa direta à Constituição e a repercussão geral do tema.

## Recurso de Revista e Embargos

A defesa em execuções milionárias exige o manejo preciso do Recurso de Revista (RR) e Agravos de Instrumento (AIRR). Trabalhamos para uniformizar a jurisprudência via Embargos à SBDI, protegendo o patrimônio corporativo.

## Sustentação oral e memoriais

O papel aceita tudo, mas o Ministro decide ouvindo. Nossa atuação inclui a entrega pessoal de memoriais (despachos) nos gabinetes e a realização de sustentações orais combativas. Transformamos a técnica fria do papel em argumentos vivos na Tribuna.

## Atuação em parceria e Legal Opinion

Atuamos como escritório especializado (Special Counsel) para bancas de todo o Brasil na elaboração de Recursos Especiais (REsp), Extraordinários (RE), Agravos e Sustentações Orais, buscando a excelência técnica na fase recursal sem conflito de interesses com o cliente de origem.

## Como funciona a nossa admissão de casos

1. **Diagnóstico do acórdão.** Analisamos a decisão local à procura de falhas técnicas reversíveis.
2. **Teste de Súmulas.** Verificamos se o caso supera as barreiras de admissibilidade.
3. **Desenho da tese.** Se houver viabilidade, desenhamos a estratégia recursal única.
4. **Execução artesanal.** Jermute Moraes assume a liderança do recurso.$md$,
  origem_url = 'https://jermute.adv.br/atuacao-recursal/'
where slug = 'recursos-e-tribunais';


-- Mapa inicial de URLs antigas (inativo até a migração do domínio)
insert into public.redirects (origem, destino, notas) values
  ('https://jermute.adv.br/o-escritorio/', '/sobre', 'Página O Escritório'),
  ('https://jermute.adv.br/atuacao-recursal/', '/recursos-e-tribunais', 'Atuação recursal'),
  ('https://jermute.adv.br/politica-de-privacidade/', '/politica-de-privacidade', 'Mesmo caminho'),
  ('https://jermute.adv.br/politica-de-uso-dos-cookies/', '/politica-de-uso-dos-cookies', 'Mesmo caminho'),
  ('https://jermute.adv.br/termo-de-uso/', '/termo-de-uso', 'Mesmo caminho'),
  ('https://jermute.adv.br/nossa-expertise/', '/', 'Página antiga (2025), conferir conteúdo'),
  ('https://familiaesucessoes.jermute.adv.br/', '/familia-e-patrimonio', 'Subdomínio'),
  ('https://trabalhista.jermute.adv.br/', '/trabalhista', 'Subdomínio'),
  ('https://direitoeleitoral.jermute.adv.br/', '/eleitoral', 'Subdomínio'),
  ('https://formulario.jermute.adv.br/', '/contato', 'Formulário antigo');
