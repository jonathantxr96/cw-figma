# Tokens, tipografia, cor, ícones e auditoria (Regra 5 completa)

Referência da skill `pdcw`. Ler antes de ligar tokens, text styles, temas ou ícones e antes da auditoria. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## ⚠ Regra número 5 · Tokens e regras inviáveis do DS Chef

Nenhum valor digitado sobrevive no arquivo ("hex e px soltos não passam na revisão").

**Arquitetura em 3 camadas**: componente → semântico → primitivo. Aplicar sempre no **semântico** (`semantic`, `semantic-color`, `theme-restaurant`, `effect`, `motion`). A coleção `primitives` é oculta da publicação e ninguém aplica direto. Nunca pular camada.

**Regras inviáveis (DS Chef)**:
1. Use token, nunca valor solto. Todo valor repetido vira token antes de ser aplicado.
2. Malha de 8 pt; 4 pt só como meio-passo.
3. Nenhum font-size abaixo de 12, em nenhum modo, sempre múltiplo de 2.
4. Contraste texto/fundo ≥ 4,5:1; alvo 7:1 nos modos de tablet.
5. Alvo de toque mínimo 48 dp (`interaction/touch-target`); ações críticas 56 a 64 dp.
6. Peso mínimo Regular; a hierarquia salta de Regular para SemiBold.
7. Cor de interface é 100% opaca; transparência só em `effect`. **Estado (hover, selected, pressed) nunca por alpha, sempre um tom sólido da escala.**
8. Nunca comunicar erro só por cor: borda + ícone + mensagem; todo alerta tem ícone e título.
9. `highlight/*` é merchandising (promo, destaque); status de pedido, pagamento ou sistema usa sempre `feedback/*`. Não usar o amarelo de destaque como alerta.
10. Texto sobre foto só com scrim (`effect/scrim/default`).
11. Foco soma ao estado, não substitui; sobre ação primária, anel duplo (2 px de `surface/background` por dentro, 2 px de `focus/ring` por fora).
12. Sem sombra hardcoded: elevação só pelos tokens de `effect`.
13. Skeleton preserva a forma do conteúdo real.

**Tipografia**: **Inter** em todo design novo. Escolher o texto pelo **papel**, nunca pelo tamanho que parece bom: `display`, `page-title`, `title`, `item-name`, `price`, `body`, `paragraph`, `body-compact`, `caption`, `micro`, `expressive` (e `control/*` para rótulos de Button e InlineSelect, que não mudam com o aparelho: muda a variante). Text styles publicados: `display/sm|md|lg`, `expressive/xs..2xl`, `page-title/default|tight`, `title/default|tight`, `item-name/default|tight`, `paragraph/default|tight`, `body`, `body-compact`, `caption`, `micro`, `price`. Os styles `text-styles/*` são de documentação do DS, não de produto. Styles locais `V2 - text/...` de arquivos de trabalho são legado: em tela nova, usar os do DS. Se nenhum papel serve, o papel novo nasce no semantic (proposta ao DS); a tela não liga primitiva.

**Cor e tema white-label (CRÍTICO)**: `semantic-color` tem modos `light`, `dark` e `on-immersive`; `theme-restaurant` tem `cw-light`, `custom-light`, `cw-dark`, `custom-dark`. No cardápio, cada restaurante aplica a própria cor por `theme/*` (4 são contrato de runtime: `--primary`, `--primary-contrast`, `--header`, `--background`; 8 são derivados gerados no onboarding). Componentes usam `theme/*` (ou os semânticos que apontam para ele: `brand/*`, `action/primary*`, `border/brand`, `icon/brand`, `text/on-brand`) **só nas áreas tematizáveis**. Feedback, neutros, foco e dataviz **nunca** são tematizáveis. Nunca usar o roxo fixo da CW; nunca assumir que texto branco funciona sobre qualquer cor. Toda tela de consumidor é validada no `custom-light` (cor de restaurante) e, quando houver, no escuro.

**Medidas**: padding, gap, radius e stroke vinculados a `spacing/*`, `radius/*`, `stroke/*`; alturas de controle por `button/height-*`, `field/height-*`; estrutura por `layout/*` (header, action-bar, nav-bottom, nav-lateral, list-row, page-margin, gutter, section-gap). Referência rápida: gap 2, 4, 6, 8, 12, 16; inset 2 a 20; radius inset 4, control 8, surface 8, media 16, pill 999; botões xs a 2xl; stroke 1 e 2.

**Ícones**: **Phosphor**. Interface nova e componentes do DS usam **Format=Outline, Weight=Bold** (ADR 108); Stroke Light fica só em telas antigas; nunca dois pesos na mesma tela. Tamanho por `icon/size-*`, igual em todo aparelho (ADR 131). A cor vem do texto que o ícone acompanha; sobre marca `icon/on-brand`, sobre vermelho `icon/on-inverse`. Ícone sozinho como botão só dentro de IconButton com rótulo acessível.

**Como aplicar via API**: text styles com `importStyleByKeyAsync` + `setTextStyleIdAsync`; cores com `setBoundVariableForPaint` (retorna paint novo); medidas com `setBoundVariable`; modos com `setExplicitVariableModeForCollection`. Descobrir chaves de variable com `figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync()` + `getVariablesInLibraryCollectionAsync(key)` e importar com `figma.variables.importVariableByKeyAsync(key)` (ex.: `spacing/gap-sm` = `635e643d00953d5ce40af4954186a77771a184a5`). Importar uma chave por vez; no figma-console, guardar o mapa nome → id em `figma.root.setPluginData` para reaproveitar. Se algum import travar o plugin, parar, pedir para reabrir o Desktop Bridge e registrar aqui qual coleção causou.

**Auditoria obrigatória antes de mostrar**: zero TEXT sem `textStyleId` fora de instância; zero paint SOLID sem `boundVariables.color` (inclusive overrides em instância e conteúdo posto em slot); zero padding, gap, radius ou stroke sem `boundVariables`; todo frame de tela com modo de aparelho explícito. Relatar os números.
