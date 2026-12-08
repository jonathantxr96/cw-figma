# Sessão · Casca de página do DS nas telas de Múltiplos caixas (08/12/2026)

Passagem de contexto da sessão "Estrutura de página do DS" (sessão filha da de Múltiplos caixas).
Quem continuar: carregar a skill `pdcw` (Regra 3b), ler este arquivo inteiro e conferir no Figma se os nós abaixo ainda existem. O Figma é a verdade; este arquivo é o mapa.

## 1 · Onde
- Portal CW · FY2026.2 (`W81jTjB5rlvo9CmQ7H4Akz`), página `↳ 🚧 WIP - Múltiplos caixas`.
- Escopo pedido pelo Jonathan: **só a section 05** (`🟡 05 · [TO BE] Jornada refinada · call com o Lessa (07/12/2026)`, `40008459:18874`), section interna `Telas · fluxo novo da jornada refinada (07/12/2026)` (`40008459:23372`).
- Referência: DS Chef (`9kpP0uFskxiEDYDX47I2wv`), frame E1 `3398:125202` (1440) e `3398:126571` (1280), página "🚧 WIP ▸ Table", section `3398:108572`.
- Superfície Portal, modo `web` (já explícito nas telas).

## 2 · Lógica do arquivo
- 26 telas CX alteradas (todas as visíveis da section, de CX-00 a CX-14a). As 3 telas `❌ DEPRECATED` ocultas, os blueprints e a section 03 ficaram intocados.
- Cada tela agora: `Topo · mestre` (novo) · `❌ DEPRECATED - App · Header` (oculto) · `Corpo` (antigo `Body`) com `❌ DEPRECATED - Sidebar` (oculta) · `Menu · mestre` (novo) · `Conteúdo` (vira o painel). Overlays (scrim, modal) intocados.

## 3 · Regras decididas
1. O painel de conteúdo sobe para a linha da topbar (padrão do DS, não defeito). Jonathan, 08/12.
2. Casca inteira do DS (logo, cartão da loja, navegação agrupada, busca, Guia de configuração, Recebendo pedidos, sino, conta), não só a estrutura. Jonathan, 08/12.
3. Item ativo nas telas de Caixa: "Operação" (inferido; a validar com produto em qual grupo o Caixa mora).

## 4 · Padrões aplicados
Ver Regra 3b da skill. Chaves (DS Chef): Logo `aee063a545bb6ae2065999cc492f89d4c1c97116` · RestaurantLogo Symbol `73b512411f99dfefc98ce117be8320299cfc73a1` · ícones Outline Bold: MagnifyingGlass `f9f1ca3a…`, CaretDown `79533097…`, CaretRight `7c66f312…`, Bell `c69fefff…`, House `488d8d5d…`, Receipt `52012ea1…`, BookOpen `45a742f0…`, SquaresFour `2ff2b9d0…`, Storefront `7c6b79c4…`, Package `025eac2f…`, ChartLine `9b323a24…`, TrendUp `80524cff…`, Wallet Fill `f74589c5…`, Gear `ad8c0836…`. Variáveis extras: `spacing/gap-xl` `de94482a…`, `surface/chrome` `b3678303…`.
Mudanças no painel: padding de 24/32 para `spacing/inset-lg` nos 4 lados e gap de 24 para `spacing/gap-xl` (32), como na referência; largura útil de 966 para 980.

## 5 · Comparação com a referência
- Bate: hierarquia, medidas, tokens, ícones, textos da casca.
- Não bate: foto do perfil (imagem do DS não passa entre arquivos: círculo `surface/brand-subtle`); text styles `_doc/*` da referência trocados por `control/sm`, `text/caption`, `control/xs`; "Pesquisar" usa `text/paragraph` (a referência usa variáveis soltas de body).
- Loja fictícia mantida "Cantina da Vila", com subtítulo "Meireles · Fortaleza" da referência.

## 6 · Pendências oferecidas e não feitas
- Aplicar a casca nas outras sections e páginas WIP (section 03, Financeiro): só com pedido.
- Componente local `app/PortalShell` para não repetir frames: precisa de OK do Jonathan.
- `Topo · mestre` padding-left 244 é valor solto (igual à referência): proposta de token ao DS.
- Fills dos ícones são os herdados do componente do DS (21 por tela, sem override).

## 7 · Erros desta sessão (não repetir)
- Ler a referência antes de chamar de bug: o brief tratou o "conteúdo sobrepõe a topbar" como defeito; era o padrão.
- `textStyleId =` não funciona no Bridge (dynamic-page): usar `setTextStyleIdAsync`.
- `_doc/*` não importam por chave.
- Logo do DS nasce em 340×40: `rescale(20/height)`.

## 8 · Commits e versões
- Versões nomeadas: "Casca do DS nas telas de Múltiplos caixas · antes · 08/12/2026" e "· depois ·".
