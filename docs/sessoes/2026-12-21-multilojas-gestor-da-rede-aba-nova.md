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
