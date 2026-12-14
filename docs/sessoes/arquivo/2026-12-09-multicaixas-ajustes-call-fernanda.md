# Sessão · Multicaixas, ajustes da call de refinamento com a Fernanda (09/12/2026)

Continua `2026-12-08-multicaixas-07-12.md`. Arquivo `W81jTjB5rlvo9CmQ7H4Akz`, página "↳ 🚧 WIP - Múltiplos caixas" (`40007847:16`), section de telas `40008459:23372`. Conexão pelo Desktop Bridge.

## Fonte

Wispr Flow, reunião "Multicaixas" de 08/12/2026, 16:58 às 17:09 (id `1dbac836-400d-4b37-83c2-b112513188b8`), resumo e transcrição lidos. Print da "Nova Sangria" do Portal enviado pelo Jonathan (09/12).

## Decisões da call

1. CX-09a: categoria financeira com a copy do Portal.
2. "Tela 05B": separar data de abertura e de fechamento. Jonathan (09/12): é o cabeçalho das telas de sessão, "Aberto em" e "Fechado em" em blocos, como no card de produção.
3. Caixa padrão serve só para pagamento online. Todo caixa recebe pedido de qualquer tipo; o pagamento vai para o caixa aberto de quem marcou o pedido como pago; fora do online, quem tem caixa aberto lança no próprio caixa.
4. Sem aba separada de tipos de pedido: o caixa padrão de pagamentos online é definido no cadastro do caixa, todos os tipos marcados por padrão, o gestor desmarca para restringir.
5. Configuração em Configurações › Caixa (ao lado de Impressão e Integrações). Permissão macro de quem abre e fecha fica em Usuários. Jonathan (09/12) indicou o exemplo `40008306:7840` (G-04b, página DEPRECATED) como ideia a adaptar.

## O que mudou no Figma

Versões nomeadas "Multicaixas · ajustes da call com a Fernanda (08/12) · antes/depois · 09/12/2026".

- **Navegação**: CX-00 `40008490:197807`, CX-01 `40008459:23376`, CX-01a `40008490:198367` e CX-02 `40008459:23983` com `Item · Configurações` ativo (fill e radius do ativo trocados com `Item · Operação`).
- **Subtítulo da tabela de caixas** (CX-00, 01, 01a, 02): "Defina quem pode abrir cada caixa e de quais tipos de pedido ele recebe os pagamentos online. Quem abre também opera e fecha." (antes citava "Tipos de pedido").
- **Alerta da CX-00** (`40008490:198158`): "Ele recebe os pagamentos online de todos os tipos de pedido. ... cadastre outro caixa e desmarque os tipos no cadastro de cada um."
- **CX-02, modal `40008459:24044`**: subtítulo "Todo caixa recebe pedidos de qualquer tipo: o pagamento vai para o caixa aberto de quem marcou o pedido como pago."; grupo novo `grupo · caixa padrão de pagamentos online` `40008531:89581` no fim da coluna do body: rótulo, helper "Pagamentos online destes tipos de pedido caem neste caixa. Todos vêm marcados: desmarque para restringir." e 4 linhas (clone do padrão `checkbox · Só com diferença` da CX-05, Checkbox do DS MD Checked): Delivery, Retirada, Consumo no local, Mesas e comandas. Modal recentralizado.
- **CX-03** `40008459:24687` e título `40008459:24684` ocultos no lugar como `❌ DEPRECATED - ...` (09/12/2026).
- **Cabeçalho das telas de sessão** (14 telas: CX-05b, 05c, 07, 09, 09a, 09b, 10, 11, 11a, 12, 12a, 13, 14, 14a): a linha virou "Sessão 0009 · Marina Costa" (CX-10: "Sessão 0041 · Ana Souza") e, embaixo, frame `datas` (HORIZONTAL, gap do PageHeader) com `bloco · Aberto em` e `bloco · Fechado em` (rótulo `text/caption`, valor `body/default` em `text/primary`, gap 2). Aberta: só Aberto em. CX-14a ganhou também o Aberto em. `sessão e status` passou a gap `spacing/gap-sm`; os frames `g` (e o `Cabeçalho` da CX-12, que estava FIXED) viraram HUG.
- **CX-09a**: Select "Categoria financeira" com "Embalagens" e helper "Grupo 4.02 Custos com produtos e serviços. A despesa vai para Contas a pagar com esta categoria." (lista do Portal: subcategorias agrupadas por grupo numerado).
- **Section**: títulos das colunas reposicionados com 92 abaixo do frame anterior (CX-05c +9, CX-05d +163 com o frame, CX-09b +9); section `40008459:23372` foi para 8152 de altura e a section mãe `40008459:18874` para 10128.

Auditoria dos nós novos: 54 textos, 0 sem style, 0 paint sem variable; 1 vão sem variable (o `Frame 14` da CX-12a, já conhecido, não mexido).

## Pendências

Com Produto (Rayra ou Fernanda):
1. Dois caixas marcados como padrão online do mesmo tipo: qual vence (ou o sistema impede)? Hoje todos vêm marcados por padrão, então com 2 caixas o conflito é o estado inicial.
2. Pagamento online com o caixa padrão fechado: vai para o pendente do dia seguinte (fala da call) ou para a fila de pendências da loja (RF05)?
3. Motivos da CX-07 ("Sem caixa padrão para Delivery", "Caixa padrão fechado") agora só valem para pagamento online; "Sem caixa aberto" cobre o resto. Confirmar textos.
4. Configurações gerais: a call começou com as abas "Caixas" e "Configurações gerais" e terminou em "só precisa de uma aba". As telas ficaram sem abas.

Fora do escopo, não mexido:
- CX-01 sem coluna que mostre de quais tipos cada caixa é padrão online.
- Blueprint "Entrada do pedido" (`40008459:18876`) e "Ciclo do caixa" ainda falam em caixa padrão por tipo para conclusões em geral, não só online; não atualizados.
- Helper do Select "Categoria" da CX-09a ainda diz "transferência para o cofre" (a CX-09b já diz conta do tipo Dinheiro).
- Título da CX-05b (`40008459:28232`, y 1518) encosta 7 px na CX-05 (já era assim).
- A transcrição diz que o Jonathan criou uma tela nova durante a call; ela não está na página (não procurada em outros arquivos).

## Padrão de espaçamento do body dos dialogs (09/12, pedido do Jonathan)

Referência: body da CX-02 (`I40008459:24044;3367:117817`): padding 16 em cima (`spacing/inset-md`), 24 nas laterais e embaixo (`spacing/inset-lg`), vão 16 (`spacing/gap-md`). Conferidos os 11 dialogs vivos da section (CX-02, 06, 06a, 06b, 06c, 09, 09a, 09b, 11, 11a, 14): todos já tinham o mesmo padding com as mesmas variables. Única divergência: CX-09a (`I40008489:44331;3367:117783`) com vão 24 ligado a `spacing/inset-lg`, trocado para `spacing/gap-md` (16) e o modal recentralizado. Sem versão nomeada (passe pequeno).

**Atualização (09/12, Jonathan: "o inset do body dos modais tem que ser o inset-lg")**: o padrão passa a ser `spacing/inset-lg` (24) nos quatro lados do body, inclusive em cima (antes 16 com `spacing/inset-md`). Aplicado nos 11 dialogs vivos da section (CX-02, 06, 06a, 06b, 06c, 09, 09a, 09b, 11, 11a, 14) e cada modal recentralizado no frame. Vão entre campos continua `spacing/gap-md`. A CX-02 tinha edições à mão do Jonathan no modal (sem subtítulo, grupo com título e textos novos), mantidas.

**Atualização 2 (09/12, Jonathan: "inset-md só no body de todos os modais")**: body dos 11 dialogs com `spacing/inset-md` (16) nos quatro lados, modais recentralizados. Substitui as duas versões acima. Header e footer do Modal não mudaram (continuam com o recuo lateral do componente), então o conteúdo do body fica mais à esquerda que o título e os botões.

## Atualização 3 · limpeza dos DEPRECATED (09/12/2026)

A pedido do Jonathan, os nós ocultos `❌ DEPRECATED` da section `40008459:23372` foram apagados, deixando o arquivo mais leve. Isso abre uma exceção pontual à regra de "não apagar".

- **Removidos (56)**:
  - `App · Header` e `Sidebar` antigos das 25 telas (casca trocada pela do DS `3398:126571` em 08/12);
  - as telas CX-01b (`40008490:198732`), CX-03 (`40008459:24687`) e CX-03a (`40008460:93865`), com os títulos delas.
- **Ficaram**:
  - as camadas `❌ DEPRECATED · Chip` e `❌ DEPRECATED (substituída por 1060:14891)` que são internas de instâncias do DS, portanto não removíveis na tela;
- **Blueprint da jornada**: os 7 DEPRECATED ocultos (steps G3, P4, X1, G6, conector 9 P→X, gaps P1 e P3) também foram removidos depois, a pedido do Jonathan. A página não tem mais nenhum nó DEPRECATED próprio.
- **Versões nomeadas**: "Multicaixas · limpeza dos DEPRECATED da section 40008459:23372 · antes/depois · 09/12/2026". O rollback é a versão "antes".
- **Vão na coluna da CX-03**: o lugar ficou vazio entre CX-01/CX-01a e CX-04. As telas não foram movidas.

## Atualização 4 · componentes e tokens no DS Chef atual (09/12/2026)

Pedido do Jonathan: garantir que a section `40008459:23372` usa os componentes e os tokens mais recentes do DS Chef.

### Checagem dos componentes
- 110 componentes remotos usados na section foram importados de novo por chave. Nenhum tinha versão mais nova que a do arquivo.
- Dois não estão publicados: `_PageHeader/Tab` Rest e Selected. São peças privadas do PageHeader e já chegam com ele.
- Todas as variables vêm do DS: `semantic`, `semantic-color`, `effect` e `theme-restaurant`. Zero variable local e zero text style local.

### Trocas
- **Card/Base**:
  - 52 instâncias do set antigo `❌ DEPRECATED · Card/Base` (`d7850763…`) passaram para o `Card/Base` atual (`5270c6c0…`), na variante ☰ Padding=Padded, ◇ State=Default.
  - O `swapComponent` esvazia os encaixes. Por isso os filhos de Header, Body e Footer foram clonados antes e repostos depois, junto com os booleanos de Show Header e Show Footer. Todos os textos foram conferidos iguais.
  - No card de teste da CX-14 (`40008475:146166`) o conteúdo se perdeu. Ele foi refeito a partir do card irmão da CX-12, que é idêntico.
  - Efeito visível: o padding passa de 20/16 com vão 12 para 20/20 com vão 16, o padrão do DS.
- **Alert**:
  - 7 frames locais `Alert · …` eram cópias desanexadas do `Alert` do DS. Viraram instâncias do `Alert` (`346d5ec4…`), com ◇ Position=Top e o ☰ Tone pelo ícone original (6 Info e 1 Warning na CX-05d). O texto entra pelas props.
  - O Alert do DS é uma barra de sistema de uma linha e cortava a descrição. Na casca, o `Leading` ficou em wrap com FILL e a `description` com FILL e altura automática.
  - O ícone Warning do DS é de conexão (WifiSlash) e foi trocado pelo `Warning`.
  - O fundo foi ligado a `feedback/info-bg` ou `feedback/warning-bg`.
- **Vãos**: 5 vãos soltos foram ligados a `spacing/gap-sm` (8) ou `spacing/gap-lg` (24).

### Auditoria final da section
- 0 texto sem estilo.
- 0 cor solta.
- 0 instância de set DEPRECATED.
- Sobra só o `Topo · mestre` paddingLeft=244 nas 25 telas. Ele é da casca do app e ficou com a sessão da sidebar.

### Versões nomeadas
- "Multicaixas · componentes e tokens no DS Chef atual · antes/depois · 09/12/2026".
- "Multicaixas · fundo dos Alerts com feedback/*-bg · 09/12/2026".

### Pendências para o DS (Mailton)
1. O `Alert` publicado tem o fundo sem token.
2. Falta uma variante inline do `Alert` que aceite várias linhas na descrição. Hoje ele é só a barra fixa de sistema.
3. O tom Warning do `Alert` usa ícone de conexão. Para aviso de regra, o ícone esperado é o `Warning`.
