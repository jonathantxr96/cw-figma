# Protótipo navegável (§4)

Referência da skill `pdcw`. Ler só quando o Jonathan pedir protótipo ou mexer em reactions. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## 4 · Protótipo navegável

- Telas do protótipo são clones das telas de handoff; na CW ficam numa section `🎬 Protótipo navegável · <versão>` na mesma página; `page.flowStartingPoints` na primeira tela, com nome descritivo.
- Reactions: NAVIGATE + SMART_ANIMATE 0,25 a 0,3 s EASE_OUT entre telas; DISSOLVE 0,2 s para modais e fechar; `AFTER_TIMEOUT` para auto-dismiss (toast, confirmação). Durações e curvas preferencialmente dos tokens `motion`. Navegação para a própria tela é rejeitada pelo Figma.
- **Mudança de estado dentro da tela (accordion, seleção de complemento, carrinho, status do pedido) NUNCA por navegação entre frames** (o Present reseta o scroll): componente interativo com variantes e `CHANGE_TO` (DISSOLVE 0,15 s); a tela volta para `primaryAxisSizingMode='AUTO'`.
- Elementos dentro de instância não aceitam reaction: hotspot transparente ABSOLUTE por cima, nomeado `hotspot · <ação>`, posicionado pelo `absoluteBoundingBox` real.
- **Atualizar tela existente = swapChildren, nunca delete**: tirar overlays e hotspots temporariamente, esvaziar o frame, mover os novos children para dentro, repor overlays e re-wire só reactions internas. O ID do frame sobrevive com as reactions externas.
- Depois de mudar reactions, avisar Jonathan para fechar e reabrir a aba do Present. Listar as interações criadas (ex.: "32 interações ok").
