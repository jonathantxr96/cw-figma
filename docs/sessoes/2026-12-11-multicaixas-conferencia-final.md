# Sessão · Multicaixas · conferência final antes do handoff (11/12/2026)

Docs anteriores de Multicaixas (07/12 a 09/12) em `docs/sessoes/arquivo/`.
Sessão filha. Pedido do Jonathan: última conferência entre o blueprint, o happy path (horizontal) e as variações (abaixo de cada tela), sem redundâncias, antes de formalizar o handoff da primeira entrega.
Quem continuar: carregar a skill `pdcw`, ler este arquivo e conferir os nós no Figma. O Figma é a verdade.

## 1 · Onde
- Portal CW · FY2026.2 (`W81jTjB5rlvo9CmQ7H4Akz`), página "↳ 🚧 WIP - Múltiplos caixas" (`40007847:16`).
- Section mãe `40008459:18874`: blueprints "Entrada do pedido" (`40008459:18875`, v1.1) e "Ciclo do caixa" (`40008459:20043`, v1.3), com as Matrizes.
- Section de telas `40008459:23372` (25 telas + 25 cards de comportamento).
- Versões nomeadas: "Multicaixas · conferência final antes do handoff · antes · 11/12/2026" e "· depois ·".

## 2 · Eliminado
Nada foi apagado.
- **Decisão do Jonathan (11/12): manter a CX-14.** A proposta abaixo fica só como registro; não aplicar.
- **Proposta: apagar a CX-14** (`40008475:146149`, dialog "Alterar a sessão do Balcão Delivery?", e o card `40008551:223724`).
  - Motivo: é uma confirmação antes de entrar na edição, e não antes da ação financeira. A ação financeira é "Salvar correção", na CX-14a.
  - A mensagem do dialog ("a sessão continua fechada, a correção fica no histórico, Modificada após fechamento") já está no alerta do topo da CX-14a.
  - A skill pede "zero confirmação desnecessária".
- **Por que não foi feito**: o app bloqueou a exclusão (classificador de permissões). Não houve tentativa por outro caminho.
- **Se o Jonathan aprovar**, o passo a passo é este:
  1. apagar a CX-14 e o card dela;
  2. redirecionar o botão "Alterar sessão" da CX-12 (`I40008460:49639;3367:118501`) e o da CX-12a (`I40008496:77525;3367:118501`) para a CX-14a (`40008496:96805`);
  3. renomear a CX-14a para CX-14 e ajustar os cards: CX-12 ("abre a edição"), CX-12a ("Vem de CX-14") e a CX-14 nova. O "Quando aparece" passa a ser o clique em Alterar sessão na CX-12, e o "Aberto" junta o nome da permissão e o esperado visível.
- Nenhuma outra variação é redundante. Cada uma cobre um caso:
  - CX-06a e CX-06b: erro com mais de um caixa e erro com um caixa só;
  - CX-09a e CX-09b: pagamento e sangria com Gestão Financeira;
  - CX-11 e CX-11a: bloqueio por mesa e bloqueio por pendência.

## 3 · Movido ou renomeado
- **Coluna nova da sessão aberta** (x 8980). A CX-05b não era variação da CX-05: a CX-05 é a lista de Caixas do gestor, e a CX-05b é a tela filha da sessão. Ela é passo do happy path (CX-06 "Vai para", base da CX-09 e da CX-10). As variações dela também estavam na coluna da CX-05.
  - `CX-05b` → **CX-08** · Caixa aberto · movimentações com filtros (`40008459:28235`), agora na horizontal.
  - `CX-05c` → **CX-08a** · Caixa aberto · visto por outro usuário atrelado (`40008481:209727`), chip "Variação de CX-08".
  - `CX-07` → **CX-08b** · Caixa aberto · pendências na fila (`40008459:27318`), chip "Variação de CX-08".
  - Os cards foram renomeados (`notas · CX-08`, `08a`, `08b`). As 13 citações nos outros cards foram trocadas (CX-05, 06, 06b, 06c, 09, 11a).
  - A CX-08 é o código antigo dessa tela (antes de virar CX-05b em 08/12).
- **Coluna da CX-06** reordenada: CX-06a, CX-06c, CX-06b. A CX-06b é o erro do caso de caixa único, então o chip dela passou a "Variação de CX-06c".
- **Happy path** de agora: CX-00 → CX-02 → CX-01 → CX-01a (desde o 3º passe) → CX-04 → CX-06 → CX-05 → **CX-08** → CX-09 → CX-10 → CX-12. As colunas ficam a cada 1480, de x 100 a x 13420.
- **Camadas**: telas e cards reordenados para o painel ler CX-00 primeiro, cada tela seguida do card dela.
- **Medidas**:
  - card 40 abaixo da tela e 160 entre o card e a tela seguinte da coluna;
  - section de telas: 14800 × 7989 (era 16280 × 8733);
  - section mãe: 14960 × 9965 (era 16440 × 10709);
  - checagem por script: 50 nós visíveis, 0 sobreposição, 0 fora da section.

## 4 · Consistência corrigida (divergência óbvia)
1. **Selos de status**: os 53 `Table/Status` e `Status · …` da section mostravam o texto padrão "A vencer" (overrides perdidos).
   - Selos do cabeçalho: Aberto, Fechado e Modificada após fechamento, pelo nome da camada.
   - Coluna Tipo do histórico: Venda (24), Abertura (12) e Correção (1).
   - **Inferido**: "Venda" e "Abertura". Conferir com o filtro "Tipo de operação" do Portal.
2. **CX-10 na mesma sessão do fluxo**. Ela era a sessão 0041 · Ana Souza · Caixa Balcão, enquanto a CX-08, a CX-12 e a CX-13 são a 0009 · Marina Costa. Agora:
   - breadcrumb "Caixas › Balcão Delivery · Sessão 0009 › Fechar caixa" e título "Fechar caixa · Balcão Delivery";
   - "Sessão 0009 · Marina Costa", aberto em 05/12 às 18:02;
   - dinheiro em caixa R$ 164,90, cartões e Pix R$ 0,00, Online (iFood) R$ 89,90 ("Pago no iFood · travado");
   - retirado R$ 114,90 e ficando R$ 50,00, que batem com a CX-13.
3. **Breadcrumbs das telas de 3º nível** no mesmo formato "Caixas › Balcão Delivery · Sessão 0009 › <página>":
   - CX-13 (antes "sessão" minúsculo);
   - CX-14a (antes sem a sessão);
   - CX-10.
4. "Sobrou no caixa" → **"Ficou no caixa"** nos resumos (11 telas), como já estava na CX-13. "Sobrou no caixa" é o nome da receita de diferença no Financeiro.
5. CX-09a: o helper "a sangria vira transferência para o cofre" passou a dizer "… para a conta do tipo Dinheiro", como a CX-09b.
6. CX-02: o Caixa Salão criado no dialog tinha "Ana Souza, Carla Dias". Agora tem **Bruno Lima**, como na lista da CX-01.
7. CX-06 e CX-06a: "3 caixas: Balcão, Salão e Delivery" e "2 caixas: Balcão e Salão" viraram **"2 caixas: Principal e Balcão"**.
   - Motivo: não existe Caixa Delivery, e na CX-01 ninguém está no Balcão e no Salão ao mesmo tempo.
   - O Principal tem "Qualquer atendente".

Casca conferida por script nas 25 telas:
- mesmo `Topo · mestre`, `Corpo` e `Menu · mestre`, com Caixa ativo;
- uma única versão de cada set do DS: PageHeader, Modal, Card/Base, Table, Button, Input, Select e Breadcrumb · proposta (este nas 14 filhas);
- modo `web` explícito em todas;
- todas com 1280 de largura.

## 5 · Blueprint × telas (2º passe, 11/12: "a blueprint tem que bater com o fluxo e vice-versa")
Os blueprints foram alinhados às telas. Versões nomeadas: "Multicaixas · blueprints alinhados às telas · antes / depois · 11/12/2026".

**Entrada do pedido** (`40008459:18875`), agora na v1.2:
- G1: o Caixa Principal recebe os pagamentos online de todos os tipos, e o Novo caixa tem nome, quem pode abrir e os tipos de pagamento online (CX-00, CX-02).
- G2: "Marca o padrão de pagamentos online", no cadastro do caixa, com os tipos todos marcados (CX-02).
- P1: "É pagamento online?". Se não for, lança no caixa aberto de quem marcou como pago; sem caixa aberto, vira pendente. Se for, segue para o caixa padrão online.
- P2: "Tipo tem caixa padrão online?".
- Conector 2: virou "CAIXA PADRÃO ONLINE" (camada renomeada).
- Matriz: D1 trata o tipo sem padrão online; I4 virou "Padrão só para online, no cadastro do caixa" (Call 08/12).
- Subtítulos do blueprint e da Matriz atualizados.

**Ciclo do caixa** (`40008459:20043`), agora na v1.4:
- P1: "Quantos caixas atrelados?" (CX-04, CX-06, CX-06a, CX-06c).
- P2: fila no topo da sessão aberta, em tabela com paginação (CX-08b).
- P3: conta do tipo Dinheiro (CX-09b).
- Matriz: a R2 velha (destino desabilitado) virou "Pendente online com o padrão fechado". É a pergunta em aberto do card da CX-08b.
- Subtítulos do blueprint e da Matriz atualizados.

Visão do operador: é a CX-04 (Jonathan, 11/12). Não falta tela para ela.

**G5 × CX-01a, resolvido (Jonathan, 11/12: "CX-01a na horizontal")**:
- G5 ("Define as permissões e ativa") é passo V1 no blueprint; a CX-01a (`40008490:198367`) era variação da CX-01. Agora ela tem coluna própria no caminho feliz, em x 4540, com o card logo abaixo.
- As colunas da CX-04 em diante andaram 1480 para a direita (42 nós). Section de telas 16280 × 7989; section mãe 16440 × 9965. Checagem: 50 nós visíveis, 0 sobreposição, 0 fora da section.
- Versões: "Multicaixas · CX-01a no caminho feliz · antes/depois · 11/12/2026".
- Continua aberto: a CX-00 (loja nova) não mostra o aviso "controle ainda não está ativo", e a ativação por botão ou em lote segue a validar com Produto.

Nomenclatura exata não é prioridade (Jonathan, 11/12): nomes de caixa e rótulos ficam como estão.

## 6 · Falta (não desenhado, só listado)
1. **Fechamento com o esperado visível** (quem tem "Ver valores em caixa"). A CX-10 só mostra o fechamento às cegas.
2. **CX-04 da loja nova**, sem nenhum caixa fechado.
3. **Estorno ou cancelamento de pagamento** já lançado no caixa (Entrada R2). Desenho depende da regra.
4. **Pendência que ninguém puxa** (Entrada R3). Depende da regra.
5. A validar: **suprimento com Gestão Financeira**.

## 7 · A validar com Produto (Rayra ou Fernanda)
Os itens "Aberto" dos cards continuam:
- padrão online duplicado;
- ativação por botão ou em lote;
- aviso de 24 h quando quem abriu saiu da lista do caixa: vai para quem pode fechar?;
- textos dos motivos;
- pendente online com o padrão fechado;
- lista aberta ou colapsada;
- Categoria × Categoria financeira;
- nome da permissão Alterar sessão fechada;
- esperado visível na correção.

Novo: se "qualquer atendente" conta como "atrelado" para o seletor da CX-06 e para a CX-06c.

## 8 · Não mexido
- Componentes do DS.
- Sections READY_FOR_DEV (não há nesta página).
- Os cards de comportamento, a não ser pelos códigos, chips e citações da §3.

## 9 · Dúvidas do dev (11/12) e correções

O doc de "Regras" (09/12, com a RN30) citado pelo dev não está no Drive nem no workspace. As respostas se apoiam no PRD, na call de 08/12 e nas respostas escritas da Fernanda (08/12).

1. **Caixa padrão**: vale a Matriz (I4) e as telas. O padrão vale só para o online e é marcado no cadastro de cada caixa. Sem caixa aberto, o pagamento vai para a fila de pendências, não para o padrão (Fernanda, 08/12, resposta 9). Se as Regras dizem outra coisa, estão desatualizadas. Ainda em aberto: dois caixas no mesmo tipo. Como a CX-02 vem com os 4 tipos marcados, o 2º caixa já nasce em conflito com o Caixa Principal. Proposta a validar: um padrão por tipo (PRD RF01), o caixa novo vem sem os tipos já tomados e marcar um deles passa a marcação para ele, com aviso.
2. **CX-11, "transfira a conta"**: erro do protótipo, corrigido. O dialog agora diz "Finalize a conta da mesa para liberar o fechamento do caixa." e o card diz "para finalizar a conta".
3. **"Salvar e ativar" (fica na CX-01a, não na CX-00)**: com a ativação em lote do PRD e sem reativação depois de 7 dias, o botão não serve. Depende da Fernanda. Se o lote for confirmado, a CX-01a vira DEPRECATED e sai do caminho feliz, e o G5 vira passo do sistema (ativação em lote na migração).
4. **CX-05d, "se habilitado"**: veio do texto do PRD (RF06) e ninguém desenhou essa configuração. Corrigido para a RN30: o card diz "Avisa sempre quem abriu, sem opção de ligar ou desligar (RN30)", e o P7 do blueprint do ciclo (`40008490:198191`) diz "avisa sempre quem abriu, também por notificação". Novo ponto aberto no card: se quem abriu saiu da lista do caixa, o aviso vai para quem pode fechar?

Textos corrigidos com o estilo preservado: `I40008475:199043;3367:117783;40008475:199045`, o texto do card `40008551:223674`, `40008551:223593` e `40008490:198191`. Conferidos por screenshot; 0 sobreposição na section. Sem versão nomeada, porque o passe é pequeno (4 nós).

## 10 · Daily de multicaixas (11/12) no Figma

Fonte: Wispr Flow, "[Daily] Multicaixas", 11/12, com Caio, Fernanda, Lessa e Patrick. Também o resumo do "Handoff - Multicaixas" da manhã.

Decidido na daily e aplicado (versões "Multicaixas · decisões da daily 11/12 · antes/depois · 11/12/2026"):
- **Fila da loja = pendente do dia seguinte**: é a mesma lista, que aparece quando alguém abre um caixa.
  - Card da CX-08b: entrou nas Regras e saiu do Aberto.
  - Matriz do ciclo (v1.5): a R2 ficou oculta como `❌ DEPRECATED - gap · R2 (respondida ...)` e virou a I9 (`40008605:79702`). Contagens: REGRA QUE FALTA · 1, INSIGHT · 9.
- **iFood com entregador do iFood e pagamento na maquininha**: segue o online, ou seja, o caixa padrão do tipo ou a fila se ele estiver fechado. O aviso de "dinheiro teórico" fica fora das primeiras versões (Lessa).
  - Matriz da entrada (v1.3): I7 nova (`40008605:79712`), INSIGHT · 7.
- As sections dos blueprints cresceram para caber as Matrizes: Entrada com 1434 de altura e Ciclo com 1585. Checagem: 0 sobreposição na section mãe e na de telas.

Outros pontos da daily, sem mudança no Figma:
- O Patrick assume o front e vai passar a jornada e as telas com o Jonathan.
- O Lessa disse que vale o "DESK" (provavelmente o DS em código) quando um componente do Figma divergir.
- A migração vai ser gradual, com piloto e feature flag. Cada loja nova ou sem histórico ganha um caixa inicial padrão, o que bate com a CX-00.

Esperando a Fernanda:
1. O Lessa descreveu o fluxo do PRD: quem marca como pago sem caixa aberto cai no caixa padrão do tipo. Isso conflita com o "padrão só para online" da call de 08/12, que está no I4, no D1, no P1, na CX-02 e nos alertas da CX-00 e da CX-01.
2. A ativação parece ser por loja, do nosso lado (planejamento do Caio e feature flag). Se for, a CX-01a vira DEPRECATED e o G5 passa a ser passo do sistema.

## 11 · Peças fora do DS Chef nas telas (11/12)

Conferência por script nas 24 telas da section: as instâncias de topo vêm de 47 componentes do DS Chef. Fora o Alert, ficam fora do DS:
1. `Breadcrumb · proposta` (componente local, 14 telas): o DS não tem breadcrumb. É candidato ao DS.
2. Casca do Portal (topo e sidebar em frames com peças do DS dentro): o DS não publica a casca como componente, e o `NavItem` do DS é do tablet. A navegação lateral web é pendência do Mailton.
3. `Selo Novo` (72 frames, 3 por tela): réplica do `Badge-default`.
4. `estado · sem caixa aberto` (CX-04, CX-06, CX-06a, CX-06b, CX-06c): réplica do `Card/State/Empty`.

Decisão do Jonathan (11/12): deixar como está. A lista serve de referência para o Patrick, já que na daily ficou que vale o DS em código quando o Figma divergir.

## 12 · Cabeçalho da sessão em faixa de dados (11/12, só CX-08 e CX-12, para avaliação)

Pedido do Jonathan: reduzir o vazio entre o título e os botões. A linha "Sessão 0009 · Marina Costa" ficou oculta como `❌ DEPRECATED - subtitulo (...)` e virou dois blocos no frame `datas`: `bloco · Sessão` (0009) e `bloco · Operador` (Marina Costa). Eles foram clonados do `bloco · Aberto em`, com os mesmos estilos e tokens. A faixa agora fica numa linha só: Sessão, Operador, Aberto em, Fechado em (na CX-12) e o selo. O cabeçalho perdeu uma linha.

Os cards e as telas abaixo da CX-08 e da CX-12 subiram 32 para manter os 40 entre a tela e o card. Checagem: 0 sobreposição.

O selo ao lado do título ficou de fora: o título está dentro do `PageHeader` do DS, que não tem encaixe para isso.

Se aprovado, falta levar o mesmo cabeçalho às outras 12 telas de sessão (CX-08a, 08b, 09, 09a, 09b, 10, 11, 11a, 12a, 13, 14, 14a).

**Aprovado e levado às outras telas (11/12)**: o mesmo cabeçalho foi aplicado em CX-08a, 08b, 09, 09a, 09b, 10, 11, 11a, 12a, 13, 14 e 14a, com Sessão 0009 e Operador Marina Costa em todas. Versões "Multicaixas · cabeçalho da sessão em faixa de dados nas telas de sessão · antes/depois · 11/12/2026".
- CX-10, CX-13 e CX-14a tinham o frame `g` do cabeçalho em FILL dentro de um pai HUG, o que deixava 32 de sobra. O `g` passou para HUG, e agora as três têm o cabeçalho com 112, como as outras.
- Todas as colunas foram reempilhadas: card 40 abaixo da tela e 160 até a tela seguinte. Section de telas com 7861 de altura e mãe com 9837. Checagem: 0 sobreposição.
- **A CX-01a (`40008490:198367`) e o card dela não estão mais no arquivo**: a busca na página não acha nenhum nó com "CX-01a". Não foi esta sessão que apagou. A coluna x 4540 ficou vazia, entre a CX-01 e a CX-04, e não foi mexida.

## 13 · Selo de status ao lado do título (11/12, 14 telas de sessão)

Pedido do Jonathan: o selo (Aberto, Fechado, Modificada após fechamento) fica ao lado do nome do caixa, 8 de vão. Com muito selo, a linha de baixo ficava feia. Versões "Multicaixas · selo de status ao lado do título · antes/depois · 11/12/2026".
- O `PageHeader` do DS (WIP) não tem encaixe ao lado do título. Por isso o `g` de cada tela ganhou o frame `linha · título e ações` (HORIZONTAL, SPACE_BETWEEN), com:
  - `título e status` (HORIZONTAL, vão `spacing/gap-sm`): o título é clone do texto do PageHeader, com as mesmas variables, seguido do frame `tags`;
  - o `PageHeader`, com o `Título` interno oculto e a largura das ações (307 ou 360).
- CX-10, CX-13 e CX-14a não têm ações no PageHeader. Nelas o PageHeader ficou oculto.
- Para o DS (Mailton): o `PageHeader` precisa de um encaixe para selo ao lado do título.
- O selo "Modificada após fechamento" ainda corta o texto: o `Badge` do DS tem max-width 200, e esse limite não dá para mudar na instância. É pendência para o DS, ou um texto mais curto (UX writing).
- Checagem: 0 sobreposição. Section de telas com 7845 de altura e mãe com 9821.
- **Atualização (11/12, Jonathan: "tem que exibir o texto da flag inteiro")**: nos frames `tags` das 14 telas de sessão, os `Table/Status` deram lugar ao `Badge` do DS (mesma variante e mesmo rótulo), instanciado direto e com `maxWidth` removido. O limite de 200 do Badge aninhado dentro do Table/Status não dá para mudar na instância; no Badge de topo, dá. Agora "Modificada após fechamento" aparece inteiro (211). Os 15 Table/Status antigos ficaram ocultos como `❌ DEPRECATED - ...`. Continua para o DS (Mailton): rever o max-width 200 do Badge.

## 14 · Conferência de 14/12: componentes, inset do header e legendas

Pedido do Jonathan, repassado pela sessão Multicaixas. Versões "Multicaixas · inset do header e legendas curtas · antes/depois · 14/12/2026".

1. **Componentes**:
   - Desanexados: só os 6 Alerts (CX-00, 05d, 08a, 10, 13, 14a), que ficam como estão por decisão do Jonathan.
   - Componente local: só o `Breadcrumb · proposta`, porque o DS não tem breadcrumb.
   - Réplicas trocadas (aprovado pelo Jonathan, versões "Multicaixas · réplicas trocadas pelo DS · antes/depois · 14/12/2026"):
     - os 72 `Selo Novo` da sidebar viraram `Badge · Novo` (Badge Yellow Solid SM, 46×22; o selo antigo media 38×18);
     - os 5 `estado · sem caixa aberto` viraram `Card/State/Empty` MD Center, com o mesmo título, texto, ícone CashRegister e botão Primary "Abrir caixa": CX-06b `40008619:13127`, CX-06c `40008619:13172`, CX-06a `40008619:13209`, CX-06 `40008619:13246`, CX-04 `40008619:13283`.
     - Os antigos ficaram ocultos como `❌ DEPRECATED - ...`. Não há sobreposição, e os screenshots da CX-06a e do item CW App Store foram conferidos.
   - A casca (topo e sidebar) continua em frames: o DS não tem peça equivalente.
   - As linhas de checkbox da CX-02 são Checkbox do DS mais texto, porque o Checkbox não tem rótulo.
2. **Inset 12 do header**: a referência `40008475:145515` é o `g` do Cabeçalho, com vão de 12 ligado a `spacing/inset-sm-plus`. As 24 telas já estavam assim (e o Cabeçalho com `spacing/gap-sm-plus`). Nada foi mudado.
3. **Legendas**: a referência `40008460:48043` é o subtítulo do `Table/CardHeader` (CX-08b). No mesmo estilo foram reescritos os subtítulos de card, de modal e do PageHeader, pelas props quando em instância:
   - Mostrando as 4 movimentações desta sessão, com a correção feita depois do fechamento. → 4 movimentações, com a correção feita após o fechamento. (CX-12a)
   - Corrija o dinheiro e a retirada. Valores de cartão, Pix e online não mudam. → Corrija dinheiro e retirada. Cartão, Pix e online ficam travados. (CX-14a)
   - Mostrando as 3 movimentações desta sessão. → 3 movimentações nesta sessão. (11 telas)
   - Confira o dinheiro. O sistema preenche e bloqueia os valores de cartão, Pix e online. → Confira o dinheiro. Cartão, Pix e online vêm preenchidos e travados. (CX-10)
   - Defina quem abre, opera e fecha cada caixa e de quais tipos de pedido ele recebe pagamentos online. → Quem abre, opera e fecha cada caixa e de quais tipos recebe o online. (CX-00, 01, 02)
   - Todo caixa recebe pedidos de qualquer tipo: o pagamento vai para o caixa aberto de quem marcou o pedido como pago. → Recebe pedidos de qualquer tipo. O pagamento vai ao caixa aberto de quem marcou como pago. (modal da CX-02, hoje com o subtítulo oculto)
   - É o único caixa a que você está atrelado(a). → É o seu único caixa atrelado. (CX-06c)
   - Sessão 0009 · Balcão Delivery · Marina Costa · fechado em 05/12 às 23:40 → Balcão Delivery · sessão 0009 · fechada em 05/12 às 23:40 (modal da CX-14)
   - Você tem acesso a todos os caixas da loja. Selecione Meus caixas para ver só os seus. → Todos os caixas da loja. Em Meus caixas, só os seus. (CX-05, 05d)
   - Abra um caixa para começar ou consulte os caixas fechados. → Abra um caixa ou consulte os fechados. (CX-04, 06, 06a, 06b, 06c)
   - 22 ago – 20 set · comparado ao período anterior → 22 ago a 20 set · comparado ao período anterior (tirado o travessão; 6 cards na CX-05 e na CX-05d)
   - Mantidas por já serem curtas: os subtítulos de Card/Header (Entradas e saídas de dinheiro no caixa, Vendas desta sessão, sem os pendentes, Contado no fechamento, etc.), "Uma linha por sessão. Quem abre o caixa é quem fecha.", "Você está atrelado(a) a 2 caixas: Principal e Balcão.", "Aberto por Ana Souza às 10:02" e "Balcão Delivery · sessão 0009". As descrições dos Alerts e do estado vazio não entraram: têm outro papel.
   - Checagem: 0 sobreposição. Section de telas com 7895 de altura e mãe com 9871. Screenshots da CX-10 e da CX-02 conferidos.
