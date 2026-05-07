# Projeto: dralfredometzger.med.br

Landing page única (single-page, scroll-based) para Dr. Alfredo Renato Metzger Filho, ortopedista em Porto Alegre/RS.

## Stack obrigatório

- Vite 6+ com template react-ts
- React 19 + TypeScript (tsconfig strict: true)
- Tailwind CSS v4 via @tailwindcss/vite — NÃO criar tailwind.config.js, NÃO criar postcss.config.js
- Sem React Router (single-page)
- Sem backend, sem CMS, sem blog
- Build output em /dist
- Node 20+

## Hospedagem

HostGator addon domain, document root /public_html/dralfredometzger/.
Deploy via GitHub Actions FTP (workflow .github/workflows/deploy.yml).

## Identidade visual

- Primária: #1E3A8A (azul médico)
- Primária escura: #1E40AF
- Secundária: #FFFFFF
- Acento: #64748B (cinza)
- Texto: #1F2937
- BG suave: #F8FAFC
- Tipografia: Inter (Google Fonts), weights 400/600/700
- Body: line-height 1.7

## Conteúdo médico (não inventar dados)

- Nome: Dr. Alfredo Renato Metzger Filho
- CRM-RS 39343 · RQE 44522
- Especialidades: Ortopedia, Traumatologia, Medicina da Dor
- Endereço: MEDPLEX NORTE — KLINIK, Rua Gomes Jardim, 201, Sala 505 — Santana — Porto Alegre/RS
- WhatsApp: (51) 92000-4467 → wa.me/5551920004467
- Email: contato@dralfredometzger.med.br
- Horário: Seg-Sex 8h-18h · Sáb 8h-12h
- Instagram: instagram.com/dr.alfredo.metzger
- Lattes: lattes.cnpq.br/0681383464724828
- Vinculado à Humana Ortopedia: humanaortopedia.com.br

## Regras técnicas inegociáveis

- HTML semântico: header, nav, main, section com aria-label, footer
- Mobile-first, breakpoints Tailwind padrão
- Toda imagem com alt-text descritivo (placeholder = alt="" + role="presentation")
- Não usar <form> — todos CTAs vão pra wa.me ou mailto
- scroll-behavior: smooth no html
- Lighthouse target: 95+ Performance, 100 Accessibility, 100 Best Practices, 100 SEO
- Sem console.log, sem comentários TODO no código final
- Schema.org JSON-LD Physician no <head> do index.html
- Open Graph + Twitter Card completos
- Canonical: https://www.dralfredometzger.med.br/
