# Sessão · Multicaixas · conferência final antes do handoff (11/12/2026)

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
- **Happy path** de agora: CX-00 → CX-02 → CX-01 → CX-04 → CX-06 → CX-05 → **CX-08** → CX-09 → CX-10 → CX-12. As colunas ficam a cada 1480, de x 100 a x 13420.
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

## 5 · Diverge do blueprint (não mexido; os blueprints ficaram intocados)
1. **Entrada G2** ("Define o caixa padrão no tipo") e **I4** ("o caixa padrão passa a ser definido no tipo de pedido, não no cadastro do caixa") contradizem a call com a Fernanda (09/12). Pela call, o padrão é só de pagamento online e se marca no cadastro do caixa (CX-02).
   - Também ficaram desatualizados: o subtítulo da Entrada ("conclusões automáticas vão ao caixa padrão do tipo"), P2, D1 e o conector 2 "CAIXA PADRÃO DO TIPO".
2. **Ciclo P3** diz "Sangria vira transferência para o cofre". As telas dizem "conta do tipo Dinheiro".
3. **Ciclo P2** ("pendências colapsadas e com paginação") × **O3** e a CX-08b (lista aberta com paginação). Continua aberto.
4. **Ciclo P1**:
   - "Um caixa aberto: entra direto" não tem tela;
   - a CX-06c trata de um caixa atrelado, não de um caixa aberto.
5. **Matriz do Ciclo**:
   - R2 ("o destino aparece desabilitado com o caixa padrão") ficou velho: a coluna Destino da fila virou "Autoria e motivo";
   - o subtítulo da Matriz ainda está na v1.0, e o blueprint já está na v1.3.
6. **G5 × CX-00**: a CX-01a mostra "O controle de caixa ainda não está ativo", e a CX-00 (passo anterior, loja nova) não mostra. Pela ordem do happy path, a loja nova já estaria ativa.
7. A **CX-01a** (ativar o controle, G5, passo V1 do blueprint) está como variação da CX-01. Se a ativação por botão for confirmada (Aberto do card), ela vira passo da horizontal.

## 6 · Falta (não desenhado, só listado)
1. **CX-05 do operador** ("Meus caixas", sem Ver e operar todos), pelo G2 "Todos veem os próprios caixas". Hoje só existe a visão do gestor (Todos os caixas).
2. **Fechamento com o esperado visível** (quem tem "Ver valores em caixa"). A CX-10 só mostra o fechamento às cegas. O O7 pede campos abertos e pré-preenchidos, e a regra às cegas é a exceção.
3. **CX-04 da loja nova**, sem nenhum caixa fechado. O happy path conta a história de um restaurante novo, mas a CX-04 já tem 128 sessões fechadas.
4. **Estorno ou cancelamento de pagamento** já lançado no caixa (Entrada R2). Desenho depende da regra.
5. **Pendência que ninguém puxa** (Entrada R3). Depende da regra.
6. A validar: **suprimento com Gestão Financeira** (transferência da conta do tipo Dinheiro para o Caixa). O blueprint P3 não cita, e as CX-09a e 09b cobrem só pagamento e sangria.

## 7 · Continuidade de dados que sobrou (lista, não corrigido)
- **"Balcão Delivery" não existe na CX-01** (Principal, Balcão, Salão), e é o caixa de toda a sessão 0009 (CX-08 a CX-14a).
  - A CX-05 mostra o Caixa Principal aberto às 18:02 por Marina Costa, com parcial R$ 154,80, que são os números da sessão 0009. Pelos dados, a sessão 0009 é do Caixa Principal.
  - Renomear exige rever a numeração por caixa: a tabela tem a 0128 do Caixa Principal em 06/12 e a 0009 em 05/12. Decidir o nome antes do handoff.
- **CX-05 e CX-05d** têm 5 caixas abertos: Salão, Principal, Retirada, Terraço e Bar. A CX-01 cadastra só 3.
- O fundo da CX-02 já mostra o Caixa Salão na lista, que é o caixa sendo criado no dialog. O fundo deveria ter 2 caixas.
- A CX-06c diz "É o único caixa a que você está atrelado(a)". Isso não fecha com o Caixa Principal aberto a qualquer atendente.
- A CX-10 diz "Nenhum pedido ou mesa/comanda esperando conclusão". O resto do fluxo diz "Mesas e comandas".

## 8 · A validar com Produto (Rayra ou Fernanda)
Os itens que já estão nos cards continuam:
- padrão online duplicado;
- ativação por botão ou em lote;
- onde se habilita o aviso de 24 h;
- textos dos motivos;
- pendente online com o padrão fechado;
- lista aberta ou colapsada;
- Categoria × Categoria financeira;
- nome da permissão Alterar sessão fechada;
- esperado visível na correção.

Novos desta conferência:
- nome do caixa da sessão do fluxo (§7);
- se o operador sem "Ver e operar todos" tem a tela da CX-05 (§6.1);
- se "qualquer atendente" conta como "atrelado" para o seletor da CX-06 e para a CX-06c.

## 9 · Não mexido
- Os blueprints e as Matrizes.
- Componentes do DS.
- Sections READY_FOR_DEV (não há nesta página).
- Os cards de comportamento, a não ser pelos códigos, chips e citações da §3.
