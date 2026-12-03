# Water Valley — Proposta de novo site

Redesign conceitual do site do **Water Valley Parque Aquático** (Joinville/SC), no estilo dos grandes parques temáticos: hero em tela cheia com slideshow, ondas, cores vibrantes, cards de atrações, ingressos estilo "bilhete", galeria com filtros e lightbox, vídeo, chalés e mapa.

> ⚠️ Projeto de apresentação (conceito). Não é o site oficial do parque. Textos e fotos vêm do site atual (watervalley.com.br) para demonstrar a proposta ao parque.

## Estrutura

```
index.html          → página única
css/style.css       → visual
js/main.js          → slideshow, galeria, lightbox, menu mobile, animações
assets/img/         → fotos (baixadas automaticamente pelo GitHub Action)
scripts/images.txt  → lista das fotos do site original
.github/workflows/baixar-fotos.yml → baixa as fotos pro repositório
```

## Fotos

O workflow **"Baixar fotos do site original"** roda sozinho no primeiro push e salva as 57 fotos em `assets/img/`.
Se precisar rodar de novo: aba **Actions → Baixar fotos do site original → Run workflow**.
Enquanto as fotos não estiverem no repositório, o site carrega as imagens direto do site original (fallback automático).

## Publicar (GitHub Pages)

Settings → Pages → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
O site fica em `https://viniverk.github.io/watervalley/`.

## Ideias para vender a proposta ao parque

- Venda de ingressos online (Mercado Pago / PIX) — resolve o problema de internet instável no caixa
- Botão de WhatsApp para reservas de chalé e grupos
- Calendário de dias abertos / previsão do tempo
- Página de aniversários e eventos com formulário de orçamento
- Domínio próprio + Google Meu Negócio atualizado
