# Jermute Moraes Advocacia — novo site

Migração dos sites atuais em WordPress (`jermute.adv.br` e subdomínios por área)
para um **site único** em `jermute.adv.br`, com nova estrutura, nova identidade
visual e novo banco de dados.

> Status: **Home em desenvolvimento** (conceito para aprovação, não indexado).

## Stack

- **Front-end:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Banco / Auth / Storage:** Supabase (a configurar)
- **Deploy:** Vercel (cada push gera uma prévia; `main` = produção)

## Desenvolvimento

```bash
npm install
npm run dev
```

## Documentação

- [Ponto de partida](docs/ponto-de-partida.md) — escopo, arquitetura, identidade visual, modelo de dados, regras de implantação e critérios de aceite
- [Conceito visual da Home (PDF)](docs/referencias/JMM_Conceito_Visual_Home_1.pdf) — estudo de marca enviado pelo Dr. Jermute
