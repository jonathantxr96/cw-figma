# Superfície, modo do DS, templates e casca do Portal

Referência da skill `pdcw`. Ler antes de criar ou dimensionar uma tela, ao escolher modo de aparelho, e em toda tela web do Portal. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## ⚠ Regra número 3 · Chave de decisão: superfície, modo e as-is vs proposta

**(a) Superfície e modo do DS.** A coleção `semantic` tem **4 modos de aparelho**: `web` (1440+), `mobile` (360x800), `tablet-sm` (1024x600) e `tablet-md` (1280x800); `totem` (1080x1920) é o 5º modo planejado. **Todo frame de tela recebe o modo explícito** (`setExplicitVariableModeForCollection` na coleção `semantic`): o modo troca tamanho de texto, entrelinhas, alturas de layout e de lista. Ex.: body 14 no web e 16 no toque; title 20 no web e 28 no tablet-md. Breakpoints em código: mobile < sm · tablet-sm = lg (1024) · tablet-md = xl (1280) · web = 2xl; o Portal usa Material v1 (600, 960, 1280, 1920) no contexto dele. Se o pedido não deixar clara a superfície, perguntar antes de construir.

**Tamanho de texto (Mailton, 01/12/2026)**: no web, 14 é o padrão de leitura; 12 só em caption e informação secundária; títulos até 20. No mobile, 14 é o menor tamanho e 16 o padrão.

**Templates responsivos oficiais** (arquivo de DesignOps Portal CW · página "Índice & Guidelines" · section "📐 Templates responsivos"). Partir sempre deles:
- `template/mobile/360x800` (base) e `390x844` (variante de altura) · grid/mobile 4 colunas · header 56 · sem nav lateral: barra inferior fixa de 56.
- `template/tablet/1024x600` (**base de projeto**, grid/tablet-sm) e `1280x800` (grid/tablet-md) · Header / Body (nav de categorias lateral + Conteúdo) / Barra de ação. Pode preencher o Conteúdo; NÃO pode alterar alturas de Header e Barra (são variables) nem a estrutura.
- `template/web/1440x900` (grid/web-md, header fixo 64, conteúdo max-width 1200) e `1920x1080` (grid/web-lg, max-width 1440).
- Telas as-is do Portal aparecem capturadas em 1280x626 (backoffice em 1512x771): referência de estado atual, não template.

Restrições por superfície:
- **Consumidor (cardápio, QR, checkout)**: modo `mobile`; CTA principal fixo no rodapé; carregamento progressivo; poucas etapas até o pedido; Pix e cartão como protagonistas; validar no tema `custom` (Regra 5).
- **Tablet de mesa**: modo `tablet-sm` (ou `tablet-md`); contraste alvo 7:1; sempre prever offline com fila de reenvio, inatividade, não vinculado, admin.
- **App do Garçom**: modo `mobile`; uma mão, pressa, ajuste rápido de quantidade na linha.
- **Totem**: 1080x1920 vertical, preço como argumento de venda, sem login, alcance acessível, reset por inatividade.
- **Lojista (Portal)**: modo `web`; Desktop e Mobile lado a lado quando houver as duas versões; uso no pico: leitura em relance, densidade alta mas legível, ação do próximo status à mão, alerta claro de pedido novo ou atrasado, zero confirmação desnecessária, confirmação sempre em ação destrutiva ou financeira.
- **KDS**: alto contraste, fonte grande, leitura a 2 m, toque com mão ocupada, temporizador com mudança de estado.
- **Entregador**: celular, uma mão, sol, rota e próximo passo em destaque.

**(b) As-is vs proposta.** Jonathan sinaliza pela palavra:
- **"atual", "como é hoje", "produção", "as-is", "print do sistema"** → replicar fielmente a tela em produção, medida no print ou no sistema real, sem "melhorar" em silêncio. O Portal que não migrou usa **Mulish** e **Material Icons**: no as-is do Portal, manter isso.
- **Silêncio, "proposta", "novo", "redesign"** → proposta no DS Chef (Inter, Phosphor, tokens), Regras 1, 2, 5 e 6 integralmente. **Este é o default.**

Card que mistura os dois: rotular explicitamente o que é `[AS IS]` e o que é `[TO BE]`.

## ⚠ Regra número 3b · Estrutura de página do Portal (casca do DS Chef)

Decisão do Jonathan (08/12/2026): toda tela web do Portal segue a casca do frame E1 do DS Chef (node `3398:125202` em 1440, `3398:126571` em 1280; página "🚧 WIP ▸ Table", section 05 · Lançamentos). O painel cinza de conteúdo **sobe para a linha da topbar**: a busca e os seletores ficam dentro dele. Isso é o padrão, não um defeito.
- Frame vertical com fill `surface/elevated`: `Topo · mestre` (64; pad `spacing/inset-sm` em cima e à direita; 244 à esquerda; traço de baixo 1 `surface/brand-subtle`; `Logo` Wordmark Inline Purple ABSOLUTE em 32,30 com 170×20) com a `Cabeça do painel` (fill `surface/background`, cantos de cima `radius/media`, pad lateral `spacing/inset-lg`: Busca 400×32 + Guia de configuração, Recebendo pedidos, sino e conta) e `Corpo` (fill `surface/chrome`, pad direita `spacing/inset-sm`, gap `spacing/gap-xs`) com `Menu · mestre` (240; pad `inset-lg`/`inset-sm-plus`/`inset-sm`; gap `gap-lg`; cartão da loja, Principal, Grupos, Configurações) e o painel de conteúdo (fill `surface/background`, cantos de baixo `radius/media`, traço 1 nos lados e embaixo, pad `spacing/inset-lg`, gap `spacing/gap-xl`).
- Item ativo do menu: fill `surface/brand-subtle`, `radius/control`, texto `action/link`, ícone Weight=Fill. Telas de Caixa ativam "Operação".
- Não há componente de casca no DS (TopBar e NavBar são do Tablet de Mesa). Na página Múltiplos caixas a casca é frame montado com instâncias do DS; ao criar tela nova, clonar `Topo · mestre` e `Menu · mestre` de uma tela pronta. Os componentes locais antigos `App · Header` e `Sidebar` (main em página DEPRECATED, centenas de instâncias) não se editam.
- Text styles da casca: `control/sm` (itens e loja), `text/paragraph`, `text/caption`, `control/xs` (selo). Os `_doc/*` da referência são de documentação e não se importam.
