# Sessão · Multilojas · fluxo MVP do painel do franqueador no Portal (09/12/2026)

Sessão filha aberta pela sessão do blueprint de Multilojas. Pedido: levar o blueprint da V1 (versão 1.1) para telas de produto no Portal.
Quem continuar: carregar a skill `pdcw`, ler este arquivo inteiro e conferir no Figma se os nós abaixo ainda existem. O Figma é a verdade; este arquivo é o mapa.

## 1 · Onde
- Portal CW · FY2026.2 (`W81jTjB5rlvo9CmQ7H4Akz`), página `↳ 🚧 WIP - Múltiplas lojas` (`40008553:223744`). A página estava vazia (só o texto `label` e um `Text` vazio, intocados).
- Section nova `🟡 01 · [TO BE] Fluxo MVP · painel do franqueador (blueprint V1.1, 09/12/2026)` · `40008553:239165` · x 0, y 120, 10960 × 1568.
- Superfície Portal, modo `web` explícito na coleção `semantic` em todas as telas (herdado da casca clonada), 1280 de largura.
- Fonte: board Discovery - Multilojas (`G7gikZKEyr9aEz1VRen5P1`), blueprint `26:622` versão 1.1 e Matriz `26:1066`. Lidos pelo MCP oficial, só leitura, porque o board não estava aberto no Bridge no começo.

## 2 · Telas e notas (da esquerda para a direita, 1360 de passo, notas 40 abaixo)
| Código | Tela | id | Notas | Blueprint |
|---|---|---|---|---|
| ML-01 | Estabelecimentos · lojas e licenças da rede | `40008553:239166` | `40008554:246711` | F1 · F2 · S1 |
| ML-02 | Estabelecimentos · atribuir licença ao dono da franquia (modal) | `40008553:241689` | `40008554:246721` | S1 · I4 (lacuna 1) |
| ML-03 | Estabelecimentos · plano e módulos da loja (modal) | `40008553:241992` | `40008554:246731` | F3 · B1 |
| ML-04 | Pedidos da rede · Em preparação e Esperando retirada, sem pedido aberto (tabela `40008553:239900` e kanban `40008554:246791` DEPRECATED ocultos) | `40008573:122328` |
| ML-04a | Pedidos da rede · pedido aberto: o drawer toma o lugar de Esperando retirada (logo abaixo da ML-04; a nota da ML-04 vale para as duas) | `40008573:123917` | `40008554:246741` | F4 · F5 · S2 · L1 |
| ML-05 | Desempenho da rede · relatório atual com as lojas somadas | `40008553:240233` | `40008554:246751` | F6 · S3 |
| ML-06 | Faturas da rede · cobrança de cada franqueado | `40008554:244011` | `40008554:246761` | F7 · B2 · B3 |
| ML-07 | Visão da loja · Sabor da Serra · Aldeota selecionada | `40008554:244695` | `40008554:246771` | F8 · L2 |
| ML-08 | Portal do franqueado · cobrança da matriz recebida | `40008554:245133` | `40008554:246781` | B3 · S4 (lacuna 2) |

As duas lacunas do blueprint entraram no fluxo: franqueador distribuindo licenças (ML-02) e franqueado recebendo a cobrança (ML-08). Precisam voltar ao board como passos novos se o Jonathan aprovar.

## 3 · Regras aplicadas (decididas nas calls de 08/12 e 09/12)
1. Painel do franqueador com 4 itens na sidebar: Estabelecimentos, Pedidos da rede, Desempenho, Faturas. Cartão da loja vira "Rede Sabor da Serra · Painel da rede · 8 lojas". Status da loja, Guia de configuração e Recebendo pedidos ocultos no modo rede (são da loja).
2. Uma licença por loja, comprada pelo franqueador e atribuída ao dono da franquia (I4, R3).
3. Franqueador muda plano e módulos sem parcerias (P1, B1).
4. Alerta de novo pedido vale para todas as lojas na tela única (D1). Ação no pedido pelo perfil da loja (F5, P2): a seta da linha abre a loja.
5. Desempenho reaproveita o relatório atual (I1).
6. Financeiro da matriz cobra o franqueado; o pagamento aparece no sistema dele (B3, R2).
7. V1 sem permissão por módulo; o franqueado vê tudo, menos faturamento (S4).

## 4 · Padrões aplicados
- Casca clonada da CX-05d (`40008490:199098`, Múltiplos caixas, intocada): `Topo · mestre`, `Corpo` > `Menu · mestre` + `Conteúdo`, `Cabeçalho` > `g` > PageHeader + subtítulo. Telas de loja (ML-07, ML-08) com a sidebar completa de produção.
- Item ativo da sidebar: fill e texto do `Item · Caixa` (oculto no modo rede, usado como referência de estilo), ícone Weight=Fill.
- DS Chef por instância: PageHeader, Card/Base + Card/Header (resumo), Table 2 (CardHeader, DataHeaderRow Fill=White, DataRow 44, Cell, HeaderCell, Status, Footer), InlineSelect, Checkbox, Select, Input, Modal 2 + Modal 2/Scrim, ícones Phosphor (Bell, Info, CaretRight). Breadcrumb é o local `Breadcrumb · proposta` já usado no arquivo (DS não tem).
- Alerta: frame local da CX-05d recolorido de `feedback/warning-*` para `feedback/info-*` (variáveis importadas do DS), textos com os styles do CardHeader, contador vazio removido.
- Notas: clone do `notas · CX-04` (anatomia da sessão de notas de Multicaixas): código, chip do blueprint, selo novo ou melhoria, fluxo e texto Quando aparece · O que faz · Regras · Aberto.
- Auditoria da section: 0 texto sem style, 0 paint SOLID sem variável, 0 padding ou vão sem variável fora o `paddingLeft 244` do `Topo · mestre` (pendência já registrada da casca). 0 sobreposição entre filhos da section. Todas as telas com modo explícito.
- Lojas, donos e números fictícios ("Rede Sabor da Serra", lojas por bairro de Fortaleza, Sobral e Eusébio).

## 5 · Comparação com o blueprint
- Bate: as 6 fases, os passos F1 a F8, L1, L2, S1 a S4, B1 a B3 e os conectores 2, 5, 7, 10, 12 e 14.
- Não desenhado: login (é o atual do Portal; muda só o destino, nota da ML-01) e o seletor de loja aberto (é o atual; Painel da rede como primeira opção, nota da ML-07).
- Valores: nenhum preço inventado. Valor de fatura e cobrança aparece como "A definir" (P4).

## 6 · Pendências (a validar com Produto, registradas nas notas)
1. P4 tamanho e preço dos pacotes; os números de licenças da ML-01 (7, 1, 2) são ilustrativos.
2. Login com acesso de rede e de loja ao mesmo tempo: qual painel abre primeiro.
3. Estabelecimentos substitui a Visão geral estabelecimentos que já existe (I2)?
4. ML-02: quem cria a loja na rede antes da licença; sem licença livre (compra); trocar dono ou retirar licença; e-mail que já tem conta.
5. ML-03: quando a mudança de plano ou módulo vale e entra na fatura; aviso ao franqueado; confirmação extra ao tirar módulo em uso.
6. ML-04: som e repetição do alerta com várias lojas; alerta some sozinho; critério de atraso na rede.
7. ML-05: quais blocos do relatório entram somados; cancelamento em número ou valor.
8. ML-06: a tela mostra a fatura da CW para a matriz, a cobrança da matriz para o franqueado ou as duas; quem emite a nota fiscal; confirmação manual de pagamento.
9. ML-07: aviso de visão da loja em todas as telas ou só na entrada; o franqueador vê o Financeiro da loja?
10. ML-08: onde a tela mora (Administrativo é hipótese); se "menos faturamento" esconde esta tela; meio de pagamento (Pix, boleto) e quem confirma.
11. Fora do escopo, para o DS (Mailton): breadcrumb segue local; alerta é frame local (não há instância do `Alert` do DS em uso no arquivo).

## 7 · Erros desta sessão (não repetir)
- O Bridge trocou o arquivo ativo para o board no meio da sessão: passar `fileKey` em todo `figma_execute`. O `figma_capture_screenshot` só fotografa o arquivo ativo; usei o `get_screenshot` do MCP oficial (só leitura) para conferir.
- Prop de texto do `Table 2/Status` dentro da célula não pegou por `setProperties`: escrever direto no texto `label`.
- Card de resumo "Diferença do dia" da CX-05d tem ícone e texto num frame: esvaziar o ⇄ Body e pôr o texto `valor` do primeiro card.
- Tela com altura fixa: `Corpo` e `Conteúdo` precisam ficar FILL na vertical.

## 8 · Commits e versões
- Versões nomeadas: `Multilojas · fluxo MVP do painel do franqueador · antes · 09/12/2026` e `· depois ·`.
- Commit: o desta sessão (sem push).

## 9 · Próximo passo pedido pelo Jonathan (09/12/2026): ML-04 em kanban
Feedback sobre a ML-04 (`40008553:239900`): "não curti. Essa visualização em lista é péssima visto que estamos EM UMA COZINHA E EXISTEM UMA PRODUÇÃO E/OU LOGÍSTICA ACONTECENDO. FAÇA UM BENCH NOS CONCORRENTES E OPTE PELO MODELO KANBAN".
- Referência enviada: print do iFood Pedidos (gestor de pedidos). Cópia fora do repo, na pasta de notas da sessão: `side-session-notes/local_e56473e8-c676-428d-81a7-cb160e822063/print-ifood-pedidos-kanban.webp`. O que se vê: barra com Buscar e Filtros à esquerda; Configurações, tempo (25 min), modo Expedição, menu e tela cheia à direita. Coluna larga "Em preparo (0)" à esquerda e, à direita, empilhadas, "Pronto (0)", "Em rota (0)" e "Finalizados (0)", cada uma com contagem, recolher e estado vazio com ícone e frase.
- A fazer: (1) bench do gestor de pedidos de concorrentes (iFood, Anota AI, Goomer, Saipos, Consumer, Delivery Much, Aiqfome; o que couber, só material público) focado em multilojas e kanban por status; (2) refazer a ML-04 como kanban por status, com a loja em cada card de pedido, o alerta que vale para todas as lojas e a ação pelo perfil da loja (F5); (3) a tabela atual sai: a versão em lista vira `❌ DEPRECATED - ...`, oculta, sem apagar; (4) atualizar a nota `40008554:246741` e este doc.
- Colunas do Portal de hoje para alinhar: em produção, pronto, saiu para entrega, aguardando retirada, concluído, cancelado (configuráveis). Card de pedido segue o padrão de domínio da skill (§3: número, origem, tipo, cliente, itens, total, pagamento, tempo vs estimado com atraso, ação do próximo status), aqui somando a loja.

## 10 · ML-04 refeita em kanban (09/12/2026, sessão filha)

### Bench (só material público; nota completa com fontes em `side-session-notes/local_bd0fe9e5-9843-4e54-8f2d-278fd7295396/bench-gestor-pedidos-kanban.md`)
| Concorrente | Layout | Card | Pedido novo | Atraso | Várias lojas |
|---|---|---|---|---|---|
| iFood Gestor de Pedidos | Quadros: Novos, Em preparo, Prontos, Entregando; modo Expedição | Itens, endereço, pagamento, tempo estimado; aceitar, despachar, cancelar | Som próprio (novo, atrasado, entregador); 5 min para aceitar; aceite automático opcional | Sinaliza contra o tempo estimado | Várias lojas num login (via suporte); aceite automático por loja |
| Saipos | Kanban por status, colunas personalizáveis | Entrada, tempo em cada etapa, previsão; filtro por tipo | não encontrado | Prazos visíveis | Central de Pedidos com todas as unidades numa tela |
| Goomer | Pendente, Aceito, Em preparo, Em entrega, Concluído (configuráveis) | Status trocado no próprio status | Som configurável para Pendente | não encontrado | não encontrado |
| Toast Orders Hub | Abas com contagem: aprovação, agendados, ativos, prontos, concluídos | Nº, cliente, hora, modalidade, previsão, pagamento; total só no detalhe | Som, contador azul, sino | Cinza, verde, vermelho por horário | não encontrado |
| Square Order Manager / KDS | Abas New, In Progress, Ready, Completed; KDS em colunas | Canal, tipo, pagamento; ações em massa | Alerta em tela cheia, som até dispensar | Timer amarelo e vermelho | não encontrado |
| Anota AI, Consumer, Aiqfome, Delivery Much | Sem documentação pública de tela | | | | Anota AI: "todas as unidades num gestor" (fonte de terceiro) |

Padrões que entraram: 4 a 5 colunas curtas com contagem visível; Concluído fora do foco (recolhido); tempo contra o previsto em 3 tons (neutro, perto do limite, atrasado); card enxuto com uma ação; filtros por loja e tipo; a loja em todo card (nenhum concorrente documenta isso em público: diferencial).

### O que foi feito
- Nova ML-04 `40008554:246791` (clone da casca da tabela, mesmo x/y, modo `web` explícito): cabeçalho com subtítulo novo, alerta D1 mantido, `barra · busca e filtros` (SearchField + InlineSelect Loja e Tipo) e `quadro · pedidos por status`.
- Colunas = `Card/Base` Flush com cabeçalho local no ⇄ Header (título heading/item + `CountBadge` MD Brand + `IconButton` Ghost XS CaretUp/CaretDown) e `lista · <status>` (surface/background, inset-sm, gap-sm) no ⇄ Body. Em produção à esquerda (FILL, grade de 2 cards com wrap); à direita (440) Pronto, Saiu para entrega, Aguardando retirada (vazio com `Card/State/Empty` MD) e Concluído (38, recolhido).
- Card de pedido = `Card/Base` Padded sem header, conteúdo no ⇄ Body (número, `Table 2/Status` Brand/Error/Warning/Neutral com o tempo, loja com Storefront Bold, tipo · itens · cliente, total · pagamento) e `Button` Secondary XS "Abrir na loja" (ArrowSquareOut) no ⇄ Footer (F5).
- Tabela antiga `40008553:239900` renomeada `❌ DEPRECATED - ML-04 · Pedidos da rede · tabela (substituída por 40008554:246791, 09/12/2026)` e oculta. Nota `40008554:246741` reescrita e movida para y 1608; section com altura 1936.
- Auditoria da tela: 0 texto sem style; 0 padding ou vão sem variável fora o `paddingLeft 244` do `Topo · mestre` (pendência da casca); 10 vetores sem token, todos da arte do `Logo da loja` herdada da casca (iguais à tela antiga).
- Versões: `Multilojas · ML-04 Pedidos da rede em kanban · antes · 09/12/2026` e `· depois ·`.

### Pendências (a validar com Produto, na nota)
1. Pedido novo entra direto em produção ou a rede precisa de coluna Novo (aguardando aceite)?
2. Critério do tempo (limite de alerta e de atraso, também em "Pronto há") por loja ou da rede.
3. Onde ficam os cancelados (coluna, filtro ou aba).
4. Concluído mostra só hoje e começa recolhido?
5. Som e repetição do alerta com várias lojas ao mesmo tempo; se o alerta some sozinho.
6. Para o DS (Mailton): `Card/State/Empty` MD não esconde o botão pela prop `❖ Show Action` (botão ocultado por override); não há peça de coluna de kanban no DS (cabeçalho da coluna é composição local com átomos do DS); o `Card/Base` recolhido (Concluído) mantém altura mínima com o body oculto.

### Erros desta etapa (não repetir)
- Componente importado e não usado no mesmo execute some (ArrowSquareOut): importar e instanciar juntos.
- `CountBadge` Tone=Inverse fica sem fundo sobre card branco; usar Brand.
- `Card/State/Empty` SM é o vazio de KPI (mostra um traço); para lista, MD.
- Script de "vetor sem token" pegou a arte do logo da loja: filtrar por ancestral antes de religar cor (corrigido copiando os fills da tela antiga).

## 11 · ML-04 de volta ao modelo do Gestor de Pedidos atual (10/12/2026)
Feedback do Jonathan sobre o kanban: "ficou bem ruim". O Gestor de Pedidos de hoje (prints dele: vazio, Em preparação, Esperando retirada, Concluído) são colunas de lista configuráveis em Ajustar layout e um drawer do pedido à direita; o status só muda pelo CTA do drawer (Pedido pronto e Finalizar, depois Concluído, depois Reabrir pedido). "Sempre temos que trabalhar levando em conta o que temos hoje e pensando no que podemos melhorar." Regra registrada na skill (regras de ouro) e na memória.

### O que foi feito
- Nova ML-04 `40008573:122328` (clone da casca, mesmo x/y, modo `web`). Kanban `40008554:246791` renomeado `❌ DEPRECATED - ML-04 · Pedidos da rede · kanban (substituída por 40008573:122328, 10/12/2026)` e oculto. A tabela segue DEPRECATED oculta.
- Estrutura igual à de hoje, em DS Chef: `barra · busca, filtros e resumo` (`Card/Base` Padded com SearchField, InlineSelect Loja, Button Secondary "Ajustar layout" com Columns e resumo de status em `Table 2/Status`: Warning em preparação, Info esperando retirada, Brand saiu para entrega, Success concluído); `área · pedidos e detalhe` com `lista · pedidos em colunas` (`Card/Base` Flush, 2 colunas com divisória `border/subtle`) e `drawer · pedido #4821 · Aldeota` (`Card/Base` Flush 380).
- Pedido na lista = `Card/Base` Padded (selecionado = State Selected): ícone do tipo (Motorcycle, PersonSimpleWalk), "cliente · #número", tempo, valor, loja com Storefront e status. Atraso: ícone Warning e tempo em `feedback/error-text`.
- Drawer: cabeçalho com número, hora, código e loja + IconButtons compartilhar e imprimir; faixa de status `feedback/warning-bg`; tipo e canal; seções Cliente e Entrega (com editar), Itens com subtotal, taxa e total, Pagamento; rodapé com IconButton Secondary CaretUp, Button Secondary "Finalizar" e Primary "Pedido pronto".
- Alerta D1 mantido. Nota `40008554:246741` reescrita, em y 1252; section com 1580.
- Auditoria: 0 texto sem style, 0 cor sem token fora os 10 vetores da arte do `Logo da loja` (casca), 0 espaçamento solto fora o `paddingLeft 244` do `Topo · mestre`.
- Versões: `Multilojas · ML-04 Pedidos da rede no modelo do gestor atual · antes · 10/12/2026` e `· depois ·`.

### Pendências (na nota, a validar com Produto)
1. Com o CTA no drawer, o franqueador muda o status do pedido da loja nesta tela: isso substitui o F5 (ação só pelo perfil da loja)?
2. Novo pedido, Gestão de entregas e os tempos de preparo e entrega são de cada loja: entram na visão da rede?
3. Critério de atraso na rede.
4. Som e repetição do alerta com várias lojas ao mesmo tempo.
5. Colunas sem título, como hoje; as cores dos status seguem os tons de `Table 2/Status` do DS (a validar com o Mailton se Esperando retirada é Info).

## 12 · ML-04 em dois estados (10/12/2026)
Pedido do Jonathan: "separe em duas colunas: em preparação e esperando retirada. Sem drawer aberto. Quando clicar em um card, o drawer do pedido aparece e a segunda coluna dá lugar ao drawer".
- ML-04 `40008573:122328`: sem drawer e sem pedido selecionado; colunas com cabeçalho (título heading/item + `CountBadge` MD Brand, padding inset-sm) Em preparação (4) e Esperando retirada (4, pedidos de retirada com PersonSimpleWalk e `Table 2/Status` Info). Resumo de status com só os dois status.
- ML-04a `40008573:123917`: clone abaixo (y 1152) com o #4821 selecionado e o drawer `40008573:124091` no lugar da coluna 2 (coluna removida, sem divisória).
- Nota `40008554:246741` abaixo das duas, reescrita. Section voltou a crescer (altura ajustada aos filhos visíveis).
- Auditoria nas duas: 0 texto sem style, 0 cor sem token fora os 10 vetores do `Logo da loja`, 0 espaçamento solto fora o `paddingLeft 244` do `Topo · mestre`. Versões `Multilojas · ML-04 duas colunas e drawer só ao abrir pedido · antes · 10/12/2026` e `· depois ·`.
- Pendência nova: com só duas colunas, onde ficam Saiu para entrega e Concluído (Ajustar layout)?

## 13 · ML-04a ao lado da ML-04 (10/12/2026)
Jonathan aprovou a ML-04 em duas colunas ("gosto assim") e pediu a ML-04a ao lado. ML-04a `40008573:123917` foi para x 5520, y 80; ML-05 a ML-08 e as notas delas andaram 1360 para a direita (só posição, nada mais mudou); nota da ML-04 em y 1112, embaixo da ML-04. Section com 12320 × 1568, 0 sobreposição entre filhos visíveis. Versão `Multilojas · ML-04a ao lado da ML-04 · 10/12/2026`.

## 14 · Em preparação e Esperando retirada em dois blocos (10/12/2026)
Pedido: separar os dois status em dois blocos de cards, com mais espaço entre eles, porque a linha divisória não ficava clara.
- ML-04: `bloco · em preparação` (`40008573:123171`, o `Card/Base` Flush que já existia, agora fixo em 588) e `bloco · esperando retirada` (`40008575:125474`, `Card/Base` Flush novo com a coluna 2 dentro, FILL). Divisória removida; vão entre os blocos e o drawer em `spacing/gap-lg` nas duas telas (ML-04 e ML-04a).
- O Jonathan editou a ML-04 à mão antes deste passe: Em preparação virou grade de 2 cards por linha (3 linhas, 6 cards, todos ainda com o #4821) e o resumo foi para "6 em preparação". A edição dele foi mantida; só renomeei as linhas (`linha de pedidos 1` a `3`) e liguei o vão delas a `spacing/gap-sm`. Os 6 cards repetidos ficam como ele deixou.
- Auditoria das duas telas: 0 texto sem style, 0 cor sem token (fora o logo da casca), 0 espaçamento solto fora o `paddingLeft 244` do topo. Um sublayer órfão numa instância duplicada à mão é ignorado pelo `findAll` (pegadinha conhecida). Versões `Multilojas · ML-04 colunas em dois blocos · antes · 10/12/2026` e `· depois ·`.
- (10/12, pedido do Jonathan) Os 5 cards repetidos de Em preparação viraram pedidos distintos: #3177 Rafael M. · Centro (31 min, atrasado: ícone Warning e tempo em `feedback/error-text`), #2209 Juliana S. · Meireles, #5102 Pedro A. · Sobral, #6013 Gabriel N. · Eusébio, #2214 Larissa V. · Benfica. Conferido por screenshot.
- (10/12, pedido do Jonathan) Espaçamento interno dos blocos em 16: colunas com padding `spacing/inset-md` e vão `spacing/gap-md` (entre cabeçalho e cards, entre cards e entre os cards de cada linha da grade); o cabeçalho das colunas ficou sem padding próprio, para o título alinhar com os cards. Vale para a ML-04 e para o bloco da ML-04a. O bloco Em preparação da ML-04 foi para 612 para caber a grade de 2 cards de 282. Versão `Multilojas · ML-04 pedidos distintos e espaçamento 16 nos blocos · 10/12/2026`.

## 15 · Opções para abrir um pedido de Esperando retirada (10/12/2026)
Pergunta do Jonathan: com o drawer no lugar da segunda coluna, o que acontece ao clicar num card de Esperando retirada? A regra da ML-04a só cobre clique em Em preparação. Pediu as opções em frames à parte, incluindo a coluna colapsada. Os 3 frames ficam abaixo da ML-04 e da ML-04a (y 1400 na section, que foi para 2612 de altura), todos com o #4820 Carla T. · Cocó selecionado e o drawer do pedido de retirada (faixa `feedback/info-bg` "Esperando retirada há 3 min", Tipo · Retirada, seção Retirada "No balcão da loja", sem taxa de entrega, só o CTA Primary "Concluído", como no gestor atual).
- ML-04b `40008578:158322` · opção 1: as duas colunas viram lista (FILL, 275 cada) e o drawer entra à direita. Nos cards de 243, nome e número quebram em duas linhas (o tempo não cabe na mesma linha); `cliente e tempo` com vão `spacing/gap-sm`.
- ML-04c `40008578:159283` · opção 2: Em preparação colapsa numa faixa de 60 (IconButton com CaretDoubleRight Outline Bold `e906d086c835e96606317b1395f3d06c872deec8` para expandir, CountBadge e título na vertical); Esperando retirada fica com 490 e o drawer à direita. `minWidth` do Card/Base zerado na instância.
- ML-04d `40008578:160244` · opção 3: layout da ML-04a com o drawer ABSOLUTE por cima de Esperando retirada (sombra `effect/elevation/level-3`); o card selecionado fica escondido embaixo do drawer.
- Auditoria nas 3: 0 texto sem style fora de instância do DS (os 9 que aparecem são internos de PageHeader e campos), 0 cor sem token fora o logo da casca, 0 espaçamento solto fora o `paddingLeft 244` do topo. Versões `Multilojas · ML-04 opções de drawer para card de Esperando retirada · antes · 10/12/2026` e `· depois ·`.
- Decisão pendente com o Jonathan: qual opção segue (recomendação: 1 ou 2).

## 16 · Escolha da opção 1 e filtros que batem com as listas (10/12/2026)
- Estado encontrado: o Jonathan removeu a ML-04a, a ML-04c e a ML-04d e deixou a ML-04b (opção 1, as duas colunas em lista com o drawer) em x 5520, y 80, agora com o id `40008580:162325`. A opção 1 é a escolhida.
- Pedido: "colocar os filtros que condizam com as listas". Os cards e o drawer mostram tipo (Delivery, Retirada), loja e canal, então a barra ganhou `filtro · tipo` (Tipo · Todos) e `filtro · canal` (Canal · Todos), clones do InlineSelect `filtro · loja`, na ML-04 e na ML-04b.
- Barra reorganizada em duas linhas: `busca` (SearchField em FILL) com "Ajustar layout" à direita, vão `spacing/gap-sm`; abaixo, `filtros e resumo` com `filtros` (Loja, Tipo, Canal, vão `spacing/gap-sm`) à esquerda e o resumo por status à direita.
- Nota da ML-04 em y 1160 (40 abaixo da tela). Versões `Multilojas · filtros Tipo e Canal na ML-04 e ML-04b · antes · 10/12/2026` e `· depois ·`.
- A validar com Produto: quais opções entram em Tipo (Delivery, Retirada, Consumo no local) e em Canal (Cardápio digital, WhatsApp, marketplaces, App do Garçom, Totem).

## 17 · Filtros e colunas num card só (11/12/2026)
Pedido do Jonathan: "esses blocos poderiam ser unificados: os de filtros c/ os cards do kanban. E aí só os kanbans serem separados, não?". Feito em sessão irmã (a da variante dark kitchen), pelo Desktop Bridge.
- Prática da página seguida: clone no mesmo lugar, a original oculta como `❌ DEPRECATED - ... (substituída por <id>, 11/12/2026)`.
- ML-04 nova `40008584:13242` (substitui `40008573:122328`): a barra e os dois blocos viraram um `Card/Base` Flush só, `painel · busca, filtros e pedidos` `40008584:13986`. No ⇄ Body: `filtros · busca, filtros e resumo` (padding `spacing/inset-md-plus`, borda de baixo `border/default` em `stroke/width-default`) e `kanban · colunas` (Em preparação FILL, Esperando retirada 358, separadas por borda esquerda `border/default` em `stroke/width-default`, mesma altura). A tela foi de 1048 para 980.
- ML-04b nova `40008584:14738` (substitui `40008580:162325`): o mesmo card (`40008584:15568`, 590) com as duas colunas em FILL, e o drawer de 380 continua fora, à direita, agora com a altura do card (`área · painel e detalhe`). Na largura de 550, a linha de filtros quebra: Loja e Tipo, depois Canal, e o resumo por status embaixo (`layoutWrap`, vãos em `spacing/gap-sm`).
- Vãos 0 dos frames novos (`conteúdo`, `kanban · colunas`) ficaram sem variable (valor zero). Versões `ML-04 · filtros e kanban num card só · antes · 11/12/2026` e `· depois ·`.
