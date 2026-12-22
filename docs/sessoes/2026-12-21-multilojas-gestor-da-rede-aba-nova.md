# Sessão · Multilojas · Gestor da rede em aba nova, happy path no Portal (21/12/2026)

Passagem de contexto da sessão "Discovery Multilojas" (transcrito `905d8709-698a-43ae-94be-784c5ee681cb`).
Quem continuar: carregar a skill `pdcw`, ler este arquivo inteiro, ler `2026-12-09-multilojas-fluxo-mvp-portal.md` (seções 10 a 17: como a ML-04 chegou ao modelo atual) e conferir no Figma se os nós abaixo ainda existem. O Figma é a verdade; este arquivo é o mapa.

## 1 · Onde
- Portal CW · FY2026.2 (`W81jTjB5rlvo9CmQ7H4Akz`).
- **Destino:** página `↳ 🚧 WIP - Múltiplas lojas` (`40008553:223744`), hoje **vazia** (o Jonathan moveu o fluxo anterior para outra página).
- **Base (só leitura):** página `↳ ❌ DEPRECATED - Múltiplas lojas` (`40008626:10218`), section `🟡 01 · [TO BE] Fluxo MVP · painel do franqueador` (`40008626:54519`). Telas que interessam:
  - `40008626:56900` ML-04 · Pedidos da rede · Em preparação e Esperando retirada, sem pedido aberto
  - `40008626:57264` ML-04b · pedido de Esperando retirada aberto (as colunas viram lista e o drawer entra à direita)
  - `40008626:56011` ML-07 · Visão da loja · loja selecionada
  - `40008626:55024` ML-05 · Desempenho da rede (referência para a dashboard do Início)
  - notas `40008626:56468` a `56538`.
- Superfície: Portal web (lojista), modo `web`, proposta no DS Chef (Regras 1, 2, 3, 5 da `pdcw`).

## 2 · Pedido do Jonathan (21/12/2026, texto quase literal)
"Esse fluxo ficou massa (40008626:54519), mas vamos fazer algumas melhorias:
- Quando um usuário tiver acesso a mais de um estabelecimento, o gestor de pedidos dele vai abrir numa **aba nova** (que nem é no iFood). Nessa aba nova, vai exibir as telas:
  - **Início**: dashboard sobre a operação dele num intervalo D0 e D-1;
  - **Pedidos da rede**: o kanban com as categorias nos status dos pedidos: Em preparo, Pronto, Aguardando retirada, Entregue;
  - **Cardápio** (configurações do cardápio);
  - **Gestão de entregas** (o módulo Gestão de Entregas da CW).
- Pedidos da rede ainda vai funcionar dessa forma (página 40008626:10218): os cards informam a **marca** do pedido em vez da localização da loja (trocar "Aldeota" por nome de marca, considerando que quem vê e opera é uma dark kitchen e/ou franquia).
- Todas as outras funcionalidades (drawer etc.) continuam como foram prototipadas.
- Faz o happy path dentro da página 40008553:223744."

## 3 · Regras e contexto decididos antes (valem aqui)
1. Partir do as-is: Gestor de Pedidos = colunas por status configuráveis (Ajustar layout) + drawer do pedido à direita; status só muda pelo CTA do drawer. Nada de redesenhar a jornada (memória `partir-do-as-is`).
2. Do iFood vem a lógica, nunca as peças. Só citar o que a CW oferece hoje: Portal 100% web (sem app desktop), sem tempo de preparo configurável, o card já mostra status e há quanto tempo o pedido está na coluna.
3. A ideia da aba nova vem do "Portal de Redes" do iFood (botão que abre um painel próprio da rede). No board de discovery isso virou "Painel do grupo" (blueprint 07, FigJam `G7gikZKEyr9aEz1VRen5P1`, section `57:1449`); ação no pedido vale na loja do pedido.
4. Dark kitchen: uma cozinha opera várias marcas (Rayra 15/12; Menu Brands e Delivery Menu no benchmark 03c). Por isso o card mostra a marca.
5. Benchmark do Gestor do iFood: FigJam section 09 (`107:475`). Happy path e blueprint do operador com a lógica do iFood: section 10 (`108:864`). Servem de referência de jornada, não de tela.
6. Só o Comercial da CW adiciona ou remove lojas; o dono vê tudo da própria conta.
7. Dados fictícios: marcas e lojas inventadas, nunca dados reais de lojistas.

## 4 · Pontos a resolver na execução
- Status do kanban: o Jonathan listou Em preparo, Pronto, Aguardando retirada e Entregue, mas a ML-04 atual mostra só Em preparação e Esperando retirada. Nomes do as-is da CW (Central): Em preparação, Pronto, Esperando retirada, Entregue. Leitura provável: mesmo modelo da ML-04 (colunas configuráveis + drawer), agora com essas quatro colunas. Se não der para inferir, uma pergunta curta.
- "Happy path" num arquivo de design = sequência de telas do caminho feliz (handoff §5 da `pdcw`), com notas abaixo de cada tela. Começa no Portal da loja (botão que abre a aba nova) e passa por Início, Pedidos da rede (com o drawer aberto e o avanço de status), Cardápio e Gestão de entregas, até onde fizer sentido.
- Cardápio e Gestão de entregas: partir das telas que já existem no Portal (procurar no arquivo e na Central de Ajuda) e acrescentar só o seletor de marca e loja, se precisar.
- Nome da aba nova e do botão: no board ficou "Painel do grupo" como nome provisório (P6 da matriz do blueprint 07). Usar e marcar como a validar com UX writing.

## 5 · Commits e versões
- Este doc: commit "Multilojas: passagem de sessão do Gestor da rede em aba nova (happy path no Portal)".

## 6 · Happy path montado (21/12/2026, sessão filha)
Respostas do Jonathan antes de montar:
- Cardápio e Gestão de entregas: **só a entrada**. O happy path termina em Pedidos da rede; os dois ficam como itens do menu da aba nova, com nota de que abrem o que já existe.
- O botão que abre a aba nova **fica no lugar de "Gestão de pedidos"** no menu da loja, quando o usuário tem acesso a mais de um estabelecimento (2 já conta).

Section `🟡 01 · [TO BE] Happy path · Gestor da rede em aba nova (21/12/2026)` · `40009005:139951` · x 0, y 120, 10080 × 1520. Telas de 1920 (template web 1920, grid web-lg) com 80 de vão; notas 40 abaixo de cada tela. Modo `web` explícito herdado da casca.

| Código | Tela | id | Notas | Base clonada |
|---|---|---|---|---|
| HP-01 | Portal da loja · Gestão de pedidos abre o Painel do grupo em aba nova | `40009005:139952` | `40009005:149872` | ML-07 (sem breadcrumb e sem o alerta de visão da loja) |
| HP-02 | Painel do grupo · Início · operação de hoje e ontem | `40009005:140198` | `40009005:149882` | ML-05 |
| HP-03 | Pedidos da rede · quatro colunas, sem pedido aberto | `40009005:148691` | `40009005:149892` | ML-04 |
| HP-04 | Pedidos da rede · pedido de Em preparação aberto no drawer | `40009005:146519` | `40009005:149902` | HP-03 + drawer da ML-04b |
| HP-05 | Pedidos da rede · Pedido pronto: o pedido vai para Pronto | `40009005:147605` | `40009005:149912` | HP-03 + drawer da HP-04 |

O que mudou em relação à ML-04/ML-04b:
- Menu da aba nova: Início (House), Pedidos da rede, Cardápio (BookOpen), Gestão de entregas (Motorcycle). Cartão "Grupo Sabor da Serra · Painel do grupo · 4 marcas".
- HP-01: item `Item · Gestão de pedidos · abre o Painel do grupo em aba nova` com ícone ArrowSquareOut à direita.
- HP-02: cartões Vendas, Pedidos e Ticket médio de hoje com a linha "Ontem" (frame `valor e ontem` no ⇄ Body, porque o slot é horizontal); tabela "Hoje e ontem por marca (4)" com Marca, Pedidos hoje, Vendas hoje, Vendas ontem, Cancelamentos hoje; filtros Marca e Loja.
- HP-03 a HP-05: quatro blocos `Card/Base` Flush (Em preparação Warning, Pronto Success, Esperando retirada Info, Entregue Neutral), card com a MARCA no lugar do bairro (frame `marca`), filtro Marca antes de Loja, busca "cliente, pedido, marca ou loja", resumo com os 4 status (linha com wrap). Drawer do #4821 (delivery, Sabor da Serra · Aldeota, R$ 86,90): HP-04 Em preparação com Finalizar + Pedido pronto; HP-05 Pronto há 0 min só com Finalizar.
- Marcas fictícias: Sabor da Serra, Forno da Serra, Poke do Mar, Açaí Serrano.

Auditoria da section: 0 texto sem style, 0 cor sem token, 0 espaçamento solto fora o `paddingLeft 244` do `Topo · mestre` (pendência da casca), 5 de 5 telas com modo explícito.
Versões: `Multilojas · happy path do Gestor da rede em aba nova · antes · 21/12/2026` e `· depois ·`.

Decisão tomada na execução (dizer ao Jonathan): quatro colunas + drawer de 380 em 1440 deixavam colunas de ~170, ilegíveis; as telas foram para 1920.

Pendências (nas notas): nome do item e da aba (UX writing); se o usuário ainda acessa o gestor só da loja; D-1 até o mesmo horário ou o dia todo; outros números no Início; Gestão de entregas só com o módulo; o card mostra a loja quando a marca está em mais de uma loja; critério de atraso no grupo; CTA de Pronto no delivery (Finalizar ou Saiu para entrega); permissão para mudar status pelo Painel do grupo.

Erros desta etapa (não repetir):
- Clonar um card que está dentro do slot de outra instância e colocar em outro slot gera nós com proxies quebrados (`node does not exist` ou edição que não pega). Montar o card solto (fora de instância), ajustar e só depois `appendChild` no slot; ou clonar a tela inteira (a cópia nasce limpa).
- `layoutMode` de SLOT não muda: para empilhar itens num ⇄ Body horizontal, pôr um frame vertical dentro.
- `Card/Base` tem `maxWidth 1200` e `minWidth 240`: zerar na instância ao passar a tela para 1920 ou ao estreitar colunas.
- Busca ampla com `findAll` em várias páginas travou o plugin por minutos: buscar numa página de cada vez.

## 7 · Telas em 1280 e drawer por cima (22/12/2026)
Pedido do Jonathan: "A largura dos frames é 1280". As telas e as notas voltaram para 1280 com passo de 1360 (a seção 6 dizia 1920: superado).
- Em 1280, quatro colunas + drawer de 380 deixavam colunas de ~140. Pergunta com 3 opções; o Jonathan escolheu **drawer por cima** (a opção 3 da ML-04d).
- HP-04 e HP-05: drawer `layoutPositioning ABSOLUTE` à direita da `área · pedidos e detalhe`, por cima de Esperando retirada e Entregue, sombra DROP_SHADOW ligada a `elevation/level-3/color`, `/y` e `/blur` (coleção `effect`, importadas por chave). As 4 colunas ficam com 239, iguais às da HP-03. `minHeight` da área = altura do drawer.
- Cards (HP-03 a HP-05): `valor e loja` em FILL com wrap (a marca desce para a linha de baixo quando não cabe), vão de linha ligado ao mesmo token do vão.
- Notas da HP-03 e da HP-04 reescritas (sai a frase do 1920; HP-04 descreve o drawer por cima).
- **HP-01 (`40009005:139952`) e `notas · HP-01` (`40009005:149872`) foram apagadas no arquivo durante a sessão**, fora dos meus scripts. Confirmado pelo Jonathan (22/12): saída intencional, não recriar, e as outras telas não foram movidas (sobra um vão de 1360 à esquerda da section).
- Section `40009005:139951`: 6880 × 1580. Auditoria: 0 texto sem style, 0 cor sem token, 0 espaçamento solto fora o `paddingLeft 244` do topo, 4 de 4 telas com modo explícito.
- Versões `Multilojas · happy path em 1280 · antes · 22/12/2026` e `· depois ·`.

## 8 · Card de pedido com o número em destaque (22/12/2026)
Pedido do Jonathan (com print do gestor do iFood): num card de KDS, cozinha ou delivery, o número do pedido importa mais que o nome do cliente; olhar a hierarquia do iFood.
- Só a lógica do iFood, com as peças do card que já existia (`Card/Base` Padded). Nova ordem dentro de `linha`: `tipo e tempo` (ícone do tipo à esquerda, tempo na coluna à direita, vermelho com Warning quando atrasa) · `número e cliente` (número `#4821` em `heading/Page Title` 24, o mesmo estilo dos valores dos cartões do Início; cliente em `text/Compact Label` 14 com `text/secondary`) · `valor, loja e status` (valor, marca, status).
- Telas novas (clones que substituem as anteriores, mesmo x/y): HP-03 `40009017:153059`, HP-04 `40009017:153981`, HP-05 `40009017:155077`. Os ids `40009005:148691`, `146519` e `147605` não existem mais. Nota da HP-03 (`40009005:149892`) reescrita com a hierarquia.
- Auditoria: 0 texto sem style, 0 cor sem token, 54 textos de card com style e cor ligada, 0 espaçamento solto fora o `paddingLeft 244` do topo, 4 de 4 telas com modo explícito. Versões `Multilojas · card de pedido com número em destaque · antes · 22/12/2026` e `· depois ·`.
- Pegadinha (de novo): depois de mexer na estrutura de um card aninhado no slot de outra instância, os textos dele ficam inacessíveis nas chamadas seguintes (`get_characters` falha). Solução que funcionou: clonar a tela inteira e terminar o trabalho na cópia, no mesmo execute; depois apagar a original. Texto novo dentro desses cards: `figma.createText()`, não `clone()`.

## 9 · Prioridade do card definida pelo Jonathan (22/12/2026)
Pedido: "número do pedido · tempo / nome do cliente · moto ou pessoa (entrega ou retirada) / preço / cozinha".
- `linha` do card: `número e tempo` (número em `heading/Page Title` à esquerda, tempo à direita) · `cliente e tipo` (cliente secundário à esquerda, Motorcycle ou PersonSimpleWalk à direita) · `valor, loja e status` com `preço e cozinha` empilhados (preço, depois a cozinha = a marca do pedido com Storefront) e o status embaixo (mantido: não foi pedido para sair).
- Leitura assumida: "cozinha" é a linha da marca do pedido (dark kitchen), sem texto novo.
- Telas novas (clones, mesmo x/y): HP-03 `40009017:159280`, HP-04 `40009017:160217`, HP-05 `40009017:161328`. Os ids da seção 8 não existem mais. Nota da HP-03 reescrita.
- Pegadinha: clonar a tela depois de mudar a estrutura do card perdeu as instâncias `Table 2/Status` dos cards. Recriadas por `createInstance()` do main do status da barra de resumo, com Type e label por coluna.
- Auditoria: 0 texto sem style, 0 cor sem token, 0 vão solto nos cards, 0 espaçamento solto fora o `paddingLeft 244` do topo, 4 de 4 telas com modo. Versões `Multilojas · card de pedido · número e tempo, cliente e tipo · antes · 22/12/2026` e `· depois ·`.

## 10 · Card sem tag de status (22/12/2026)
Pedido do Jonathan: a tag de status no card não precisa existir, porque a coluna já diz o status.
- As 27 instâncias `Table 2/Status` dos cards (HP-03 `40009017:159280`, HP-04 `40009017:160217`, HP-05 `40009017:161328`) foram removidas; o frame ficou `preço e cozinha · bloco`. Mantidos: o resumo por status na barra e a faixa de status do drawer. Ids das telas não mudaram.
- Nota da HP-03 atualizada. Versões `Multilojas · card sem tag de status · antes · 22/12/2026` e `· depois ·`.

## 11 · Drawer em altura total com o scrim do dialog (22/12/2026)
Pedido do Jonathan: o drawer abre ocupando a lateral toda, com o efeito blur do dialog do DS Chef.
- HP-04 `40009017:160217` e HP-05 `40009017:161328`: instância de `Modal/Scrim` do DS Chef (key `f21b47bdb960633f0be3ea11db1749f51e85f26f`; fill `scrim/default`, BACKGROUND_BLUR `scrim/blur`) ABSOLUTE cobrindo a tela inteira; o drawer saiu da `área · pedidos e detalhe` e virou filho ABSOLUTE da tela, 380 × altura da tela, encostado na direita (constraints MAX e STRETCH), ⇄ Body com grow para o rodapé ficar embaixo, cantos da direita em 0, sombra `elevation/level-3` mantida. `minHeight` da área zerado.
- HP-04 renomeada "... aberto no drawer em altura total, sobre o scrim"; notas da HP-04 e da HP-05 atualizadas (fechar o drawer ou clicar no scrim volta para a HP-03).
- Auditoria: 0 texto sem style, 0 cor sem token, 0 espaçamento solto fora o `paddingLeft 244` do topo, 4 de 4 telas com modo. Versões `Multilojas · drawer em altura total com scrim · antes · 22/12/2026` e `· depois ·`.
- A section estava com 5520 de largura na hora (mexida no arquivo); mantida.

## 12 · Itens do pedido em pai e filhos no drawer (22/12/2026)
Pedido do Jonathan: os itens do pedido indentados em estrutura de pai e filhos. Pergunta curta; resposta: item e complementos.
- `seção · itens` dos drawers: um frame `item · <produto>` (vertical) por produto com a linha do produto (pai) e, embaixo, `complemento · ...` (filhos) com `paddingLeft` em `spacing/inset-md`, texto no style e cor da linha "Feito às" (secundário).
- Conteúdo fictício que mantém subtotal R$ 73,90 e total R$ 86,90: Hambúrguer artesanal R$ 34,00 (1x Bacon extra R$ 4,00; Obs.: sem cebola) · Batata frita média R$ 13,00 (1x Cheddar R$ 3,00) · Milkshake de chocolate R$ 19,90 (Obs.: sem chantilly).
- Telas novas (clones, mesmo x/y): HP-04 `40009017:162983`, HP-05 `40009017:163896`. Os ids da seção 11 não existem mais. Nota da HP-04 com a regra dos itens.
- A `linha · Total` tem borda superior e padding 8 que não vieram desta sessão: mantidos.
- Checagem: 12 textos novos com style e cor ligada, 8 complementos com padding ligado. Versões `Multilojas · itens do pedido em pai e filhos · antes · 22/12/2026` e `· depois ·`.
- Pegadinha: dentro do slot do drawer, mover nós e depois ler texto também quebra os proxies. Funcionou: clonar a tela, setar os textos antes de mover e criar os filhos com `createFrame`/`createText`.

## 13 · Cartão do grupo no menu lateral (22/12/2026)
Pedido do Jonathan: ajeitar o `Cartão da loja` (texto estourando e seta para fora do cartão) e replicar em todas as telas.
- HP-02 `40009005:140198`, HP-03 `40009017:159280`, HP-04 `40009017:162983`, HP-05 `40009017:163896`: `Identificação` e `Nome` em FILL, centro vertical, textos com 1 linha e reticências (`textTruncation ENDING`, `maxLines 1`), seta de volta dentro do cartão, padding vertical ligado a `spacing/inset-sm-plus` (era 0). Cartão 216 × 66.
- Texto encurtado para caber: "Sabor da Serra" / "Grupo · 4 marcas" (antes "Grupo Sabor da Serra" / "Painel do grupo · 4 marcas").
- Versão `Multilojas · cartão do grupo no menu ajustado · depois · 22/12/2026` (sem versão "antes": passe pequeno).

## 14 · Início com indicadores de operação (22/12/2026)
Pedido do Jonathan: o gestor de dark kitchen ou franqueador quer, além do faturamento, ver a operação: tempo de preparo, tempo de entrega, se está no tempo ou atrasando.
- HP-02 agora é `40009017:181561` (clone, mesmo x/y; `40009005:140198` não existe mais), renomeada "... Início · vendas e operação de hoje e ontem".
- Nova fileira `operação · tempos e prazo` (4 cards Card/Base, FILL): Preparo médio hoje 18 min (Meta 20 min · ontem 19 min) · Entrega média hoje 33 min (Meta 40 min · ontem 35 min) · Pedidos no prazo 92% (160 de 174 · ontem 94%) · Atrasados agora 3 pedidos em vermelho com ícone Warning (Mais antigo há 31 min).
- Nova tabela `tabela · tempos por marca` (clone da de vendas, só textos): Marca, Preparo, Entrega, No prazo, Atrasados agora. Dados fictícios coerentes com os 174 pedidos.
- Nota da HP-02 com a regra e o aberto: metas de 20 e 40 min são exemplo; a validar com Produto se a meta é por loja ou por grupo e de onde conta o tempo de entrega.
- Auditoria: 0 texto sem style, 0 cor sem token (147 textos do conteúdo), só o `paddingLeft 244` do topo, modo ok. Versões `Multilojas · Início com indicadores de operação · antes · 22/12/2026` e `· depois ·`.

## 15 · Atrasados agora leva ao gestor (22/12/2026)
Pedido do Jonathan: poder clicar e ir para o gestor de pedidos onde estão os atrasados.
- HP-02 agora é `40009017:196105` (clone; ids `40009017:181561` e `40009017:195145` não existem mais). A ordem que o Jonathan arrumou à mão (vendas, tabela de vendas, operação, tempos por marca) foi mantida.
- `card · Atrasados agora`: `❖ Show Action` do Card/Header ligado, Button Link XS "Ver no gestor" com seta. Cards da fileira em STRETCH (170) para ficarem com a mesma altura.
- Nota da HP-02: o link abre Pedidos da rede com filtro de atrasados, todas as marcas e lojas. Estado filtrado não desenhado (pendência).
- Versão `Multilojas · Atrasados agora com link para o gestor · depois · 22/12/2026`.

## 16 · Atrasados agora com ícone em vez de link (22/12/2026)
Pedido do Jonathan: o link "Ver no gestor" deixou o card feio; usar o ícone de ir para outra tela ao lado de "3 pedidos".
- HP-02 agora é `40009017:198403` (card `40009017:198581`). `❖ Show Action` do Card/Header desligado de novo; `ArrowSquareOut` (Phosphor Outline Bold, 20) no frame `valor com alerta`, depois do valor, com a mesma cor do texto. Valor em `WIDTH_AND_HEIGHT` para o ícone não ser cortado. Cards voltaram a 134.
- Jonathan dispensou a tela de Pedidos da rede filtrada por atrasados: não desenhar.
- Nota da HP-02 atualizada. Versão `Multilojas · Atrasados agora com ícone para o gestor · depois · 22/12/2026`.
