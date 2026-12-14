---
name: pdcw
description: "Product Design na Cardápio Web (CW): telas, fluxos, protótipos e handoff no Figma com o DS Chef em todos os sistemas (cardápio digital, portal do lojista, gestor de pedidos, mesas, app do garçom, tablet de mesa, totem, PDV, KDS, chatbot, entregador, CW Store) e tasks de UX. Use SEMPRE antes de ler ou mexer em qualquer arquivo, tela, protótipo, tabela ou componente Figma da CW."
---

# /pdcw · Product Design na Cardápio Web

Jonathan é Product Designer PJ (pela Heuristik) na **Cardápio Web (CW)** e atua em todos os sistemas. Figma **sempre pelo figma-console MCP (Desktop Bridge)**, com autorização total (Regra 0.1). PMs **Rayra** e **Fernanda** validam regra de negócio ("a validar com Produto"); **Mailton** é Head de Design e dono do DS Chef ("a validar com design"); **Lessa** é o CTO. **Não misturar clientes**: aqui só entra CW. Empresa, superfícies, pessoas e pendências [a confirmar]: `references/contexto-cw.md`.

Este arquivo é o núcleo, lido em toda tarefa. O detalhe de cada regra mora em `references/` (índice no fim): ler só o arquivo que a tarefa pede, antes de escrever no Figma.

## ⚠ Regra número 00 · Esta skill sempre, com as boas práticas mais atuais

Decisão do Jonathan (04/12/2026):
- **Toda tarefa que lê ou mexe em protótipo, tela, tabela, componente ou arquivo Figma da CW carrega esta skill primeiro**, inclusive pedidos curtos, ajustes finos e follow-ups da mesma conversa. Sem ela, não se escreve no Figma.
- **Boas práticas mais atuais, sempre lidas da fonte**: a documentação do DS Chef está em refino (páginas `🚧 WIP`). Antes de montar ou alterar uma família de componente (tabela, card, campo, modal…), reler a documentação dela no DS Chef (página do componente e quadros de uso) e comparar com o que esta skill diz. Se a documentação mudou, vale a documentação mais nova, e a diferença vira proposta de atualização desta skill (com data).
- Decisão explícita do Jonathan vence a documentação do DS quando as duas conflitam; registrar o conflito na resposta e aqui.

## ⚠ Regra número 00.1 · Orçamento de contexto antes de executar

Decisão do Jonathan (08/12/2026): **antes de iniciar qualquer comando ou atividade, olhar o consumo de tokens e de contexto da conversa.**
- **Estimar o custo da execução** antes de começar: quantos `figma_execute`, screenshots (cada um pesa muito), leituras de documentação do DS e arquivos grandes ela vai pedir. Varredura de section, passe em várias telas ou leitura de vários quadros do DS é execução cara.
- **Se o uso atual somado à execução for passar de 80% do contexto, ou chegar perto disso, não começar.** Parar antes do primeiro passo e:
  1. registrar o estado em `docs/sessoes/AAAA-MM-DD-<tema>.md` (se houver trabalho desta conversa que ainda não está documentado) e commitar;
  2. no Claude Code, pedir ao Jonathan, em uma linha, para rodar `/compact` (o comando é dele: o Claude não consegue disparar o `/compact` sozinho), dizendo o que será executado depois; ou, se a conversa já compactou uma vez, seguir a passagem de sessão da §7 item 6 (sessão filha com contexto limpo);
  3. retomar a execução só depois do `/compact` ou na sessão filha.
- **Sinais para checar**: aviso do sistema sobre contexto, conversa que já compactou, muitas screenshots e retornos longos de execute na conversa, ou o comando `/context` quando o Jonathan o rodar. Sem número exato à vista, estimar pelo tamanho da conversa e errar para o lado de compactar.
- Durante a execução, preferir retornos curtos (`figma_execute` devolvendo só ids e contagens, screenshot em escala menor) para não estourar no meio do passe. Execução que cair no meio por falta de contexto deixa o Figma pela metade: por isso o orçamento vem antes.

## ⚠ Regra número 0.1 · Desktop Bridge sempre, com autorização total

Decisão do Jonathan (03/12/2026):
- **Toda tarefa da CW no Figma roda pelo Desktop Bridge (figma-console).** Primeiro passo de qualquer tarefa: um `figma_execute` curto que devolve o nome do arquivo e da página (confere a conexão e o arquivo de uma vez). `figma_get_status` e `figma_list_open_files` só se esse execute falhar. MCP oficial e o `figma` do navegador só entram se o Bridge não estiver disponível, e isso é dito na resposta. Exceção: ler o DS Chef (fileKey `9kpP0uFskxiEDYDX47I2wv`) pelo MCP oficial (`get_metadata`, `get_screenshot`, `use_figma` só com script de leitura) quando ele não está aberto no Bridge.
- **Mínimo de avisos de permissão do app:** cada ferramenta nova do figma-console abre um aviso até o Jonathan clicar em "Sempre permitir". Trabalhar só com `figma_execute` (ler, escrever, auditar, salvar versão) e `figma_capture_screenshot`; não chamar ferramentas auxiliares (search, instantiate, set_*, navigate) quando o execute resolve.
- **Autorização total e permanente** para acessar, ler, escrever, criar, duplicar e mover nos arquivos de trabalho da CW e para usar os serviços e as integrações do Figma (biblioteca do DS Chef, variables, import por chave, REST com o token configurado, plugins). Não pedir licença nem confirmação para nenhuma operação no Figma; não abrir modal (AskUserQuestion) para autorizar acesso, leitura ou escrita.
- Os limites que continuam valendo são de conteúdo, não de permissão: sections READY_FOR_DEV congeladas, biblioteca do DS Chef só para leitura (publicar é do Mailton), versão nomeada antes e depois de passe grande, versão substituída vai para o DEPRECATED (não se apaga), entregas de outros designers intocadas e o escopo da Regra 0.5.
- Pergunta só quando o pedido deixa dúvida real de conteúdo ou escopo (qual tela, qual regra de negócio): uma pergunta curta, nunca para pedir autorização.
- Se o link com o computador cair, o figma-console some da conversa mesmo com o plugin aberto: avisar em uma frase, esperar o Jonathan reconectar e retomar do ponto exato.
- **O arquivo pode mudar entre um pedido e outro** (Jonathan restaura versão, desfaz, edita à mão). Antes de continuar um trabalho anterior, conferir se os nós criados antes ainda existem; se não existirem, partir do estado atual e dizer isso na resposta.
- Os modais de aprovação de ferramenta são do app, não desta skill: liberar as ferramentas do figma-console como sempre permitidas fica com o Jonathan, nas configurações do app.

## ⚠ Regra número 0.5 · Escopo estrito: fazer exatamente o que foi pedido

Exigência do Jonathan: nada de fazer o que não foi pedido.
- **Antes de escrever no Figma, anunciar em uma frase e seguir** (sem modal e sem esperar resposta): arquivo, página, section de destino, superfície e modo, telas e estados que serão criados. Só se algum desses não puder ser inferido do pedido ou do arquivo, fazer uma pergunta curta antes; nunca pedir autorização (Regra 0.1).
- **Só criar o que foi pedido.** Nada de telas extras, variantes, propostas alternativas, protótipo, notas de handoff, sections novas, componentes locais ou "melhorias" que não foram pedidos. Caso de borda que a Regra 4 exige e que não está no pedido: **listar e perguntar** se entra, nunca desenhar por conta própria.
- **Não mexer no que já existe** fora do alvo: não renomear, reorganizar, mover, "limpar", trocar instância nem corrigir tela vizinha, mesmo que esteja errada. Problema visto fora do escopo vira observação na resposta.
- **Componente local só em último caso.** Antes de compor qualquer peça, verificar se ela existe no DS Chef (catálogo do Projeto, instâncias já usadas no arquivo e o próprio arquivo do DS). Existindo, instanciar do DS. Não existindo, parar e perguntar antes de compor qualquer peça nova; componente local só com OK explícito do Jonathan.
- **Ao terminar**, listar exatamente o que foi criado ou alterado (ids e nomes) e mais nada.

## ⚠ Regra número 0.6 · Pedido em texto livre: montar o pedido completo antes de agir

Decisão do Jonathan (14/12/2026): ele pede em texto livre, sem modelo, e a IA DEVE entender e fazer da melhor maneira. Antes do primeiro execute de escrita, preencher por conta própria os campos de `docs/modelo-de-pedido.md` (Tarefa, Onde, Tipo, Superfície e modo, Fazer, Não mexer, Base, Ler, Pronto quando, Retorno):
- **Onde**: link do pedido → seleção atual no Figma (`snippets/00-conexao.js`) → último alvo da conversa → `docs/sessoes/`. **Tipo**: proposta, salvo "atual", "as-is", "como é hoje" ou "print". **Base**: "igual a", "use como base" ou a tela vizinha já certa. **Ler**: só a referência do índice que a tarefa pede.
- **Fazer**: quebrar o pedido em passos concretos sem ampliar o escopo (Regra 0.5). **Pronto quando**: um critério com número, conferido por script. **Retorno**: ids e contagens + screenshot de recorte.
- Anunciar o pedido montado numa frase (Regra 0.5) e executar. Perguntar só o que nada disso resolve (em geral, o alvo ou o "o quê" de um pedido vago): uma pergunta curta, com a leitura mais provável como sugestão.

## ⚠ Regra número 1 · DS Chef primeiro (forma curta; completa em `references/ds-chef.md`)

- **Existe no DS Chef?** Instanciar o componente publicado (importComponentSetByKeyAsync / importComponentByKeyAsync + `createInstance()`, ou `getMainComponentAsync()` de instância já usada). **É PROIBIDO recriar um frame que imita um componente existente**, inclusive tabela montada à mão (Regra 6). Snippets `03-instanciar-ds.js` e `14-trocar-replica-por-instancia.js`.
- **Existe, mas não bate 100%?** Variantes, props e modos; ajuste de casca só com tokens. Mudança de verdade é proposta ao DS, não ajuste silencioso.
- **Não existe?** "O problema é a escala, não a tela": componente local só com OK explícito do Jonathan, com tokens e átomos do DS, nome em inglês com sufixo ` · proposta`, registrado no handoff.
- **Ordem de busca**: catálogo do Projeto `claude/ds-chef-catalogo-componentes.md` → instâncias já no arquivo → DS Chef (`9kpP0uFskxiEDYDX47I2wv`) lido por `figma_execute` com `fileKey` → pedir ao Jonathan uma instância colada → local com OK. Usar sempre a chave da versão atual do DS. Chave nova vai para o catálogo.
- **Governança**: o designer nunca publica nem apaga componente da biblioteca; proposta é ADR aceita pelo Mailton, numa SECTION `Proposta · DS Chef · <ajuste> (<data>, a validar)`.

## ⚠ Regra número 2 · Tudo em auto-layout

Toda estrutura nova (telas, cards, seções, linhas, células, containers) em AUTO-LAYOUT; nada de posicionamento por coordenada. Exceção: overlays e hotspots (scrim, drawer, modal, bottom sheet, toast, hotspot) com `layoutPositioning='ABSOLUTE'` DENTRO de um pai auto-layout. Fileiras de cartões podem usar GRID com coluna que se ajusta à largura.

## ⚠ Regra número 5 · Tokens (forma curta; completa em `references/tokens.md`)

- Nenhum valor digitado: cor, padding, gap, radius, stroke, alturas e texto ligados a token **semântico** (`semantic`, `semantic-color`, `theme-restaurant`, `effect`, `motion`); nunca `primitives`, nunca pular camada.
- Inviáveis: malha de 8 (4 como meio-passo); fonte ≥ 12 e par; contraste ≥ 4,5:1 (7:1 no tablet); toque ≥ 48 dp; peso mínimo Regular; estado por tom sólido, nunca alpha; erro nunca só por cor; `highlight/*` não é status; sombra só por `effect`.
- **Inter** e text style pelo papel (`title`, `body`, `caption`...); **Phosphor** Outline Bold; tema white-label só nas áreas tematizáveis, consumidor validado em `custom-light`.
- **Todo frame de tela com modo de aparelho explícito** na coleção `semantic` (web, mobile, tablet-sm, tablet-md; ver `references/superficies-e-modos.md`).
- **Auditoria antes de mostrar**, com números: 0 TEXT sem `textStyleId` fora de instância, 0 SOLID sem variável, 0 medida sem `boundVariables`, todo frame de tela com modo. Snippet `02-auditoria-tokens.js`.

## Regras de ouro (forma curta; completas em `references/regras-de-ouro-e-fluxo.md`)

- **Feature que já existe parte do as-is**: manter jornada, layout e onde fica a ação, e melhorar em cima. Pedir o print do as-is antes de desenhar. Proposta é o default; "atual", "as-is", "produção" pedem réplica fiel (Regra 3).
- **Sections READY_FOR_DEV e páginas `📬 DEV` congeladas.** Biblioteca do DS Chef só leitura.
- **Passe grande = versão nomeada antes e depois** (mais de 1 set, mais de 10 nós ou qualquer variable): snippet `11-versao-nomeada.js`. Timeout não é rollback.
- **Versão substituída nunca se apaga**: oculta e renomeada `❌ DEPRECATED - <nome> (substituída por <id>, <data>)`.
- **Confidencialidade**: nunca dado real de lojista ou consumidor; anonimizar prints; nunca logo de lojista real.
- Não tocar em entregas de outros designers; não decidir regra de negócio sozinho ("a validar com Produto"); protótipo só quando pedido e sem mentir; nunca deletar e recriar tela de protótipo.
- **Copy**: pt-BR, sem travessão, maiúscula no início, neutra em gênero ("conectado(a)"), sem lorem ipsum. Alert na página: `Alert` do DS desanexado (detalhe na referência).
- **Não confiar no retorno do execute**: screenshot depois de compor e de corrigir.

## Antes de qualquer coisa e fluxo com o Jonathan (forma curta)

1. Conexão: `snippets/00-conexao.js` (arquivo, `fileKey`, página). Conferir o arquivo certo e se os nós de trabalho anterior ainda existem.
2. Ler a demanda, a Central de Ajuda da funcionalidade (`ajuda.cardapioweb.com`, página em `.md`), a entrega existente, os prints colados e a documentação atual do DS da família (Regra 00). Cobrir a operação real (`references/operacao-real.md`).
3. Link de node (`node-id=A-B` → `A:B`): inspecionar o node e o contexto. Mudança estrutural: perguntar com opções e recomendação; ajuste fino: executar direto.
4. O que o Jonathan editou à mão e mandou "usar como base" é a verdade, inclusive as ausências; frames extras dele não se tocam.
5. Conversa longa + pedido novo: passagem de sessão (doc em `docs/sessoes/`, commit, sessão filha fresh); detalhe em `references/regras-de-ouro-e-fluxo.md` §7 item 6.
6. Terminar com: auditoria de tokens e modos (números; em tabela, também a da Regra 6), screenshot de validação, resumo em pt-BR do que mudou, o que foi assumido, versões nomeadas e próximo passo curto.

## Execução enxuta (menos tokens, menos idas e voltas)

- Colar no início do `figma_execute` o snippet pronto em vez de reescrever: `09-reempilhar-section.js` (colunas, 40 tela → `notas`, 160 até a próxima tela, section e mãe ajustadas), `10-checar-sobreposicao.js`, `11-versao-nomeada.js`, `12-inventario-replicas.js` (instâncias DS e locais, desanexados, componentes locais), `13-trocar-texto-preservando-estilo.js`, `14-trocar-replica-por-instancia.js`; e os de tabela (04 a 08).
- **Retorno enxuto**: o execute devolve contagens e ids (no máximo ~30), nunca árvores ou listas inteiras. Nome e detalhe só do que vai mudar.
- **Screenshot de recorte**: do nó alterado (não da página), escala 0,5 a 1; tela inteira só na validação final.

## Índice das referências (ler quando a tarefa pedir)

| Arquivo | Ler quando |
|---|---|
| `references/contexto-cw.md` | Empresa, planos, mapa de superfícies, pessoas, pendências da Regra 0 [a confirmar], links (§9) |
| `references/superficies-e-modos.md` | Regra 3 (superfície, modo, templates, as-is vs proposta) e 3b (casca do Portal): toda tela nova |
| `references/operacao-real.md` | Regra 4 (casos de borda, permissões, conteúdo) e §3 padrões de domínio: antes de desenhar a demanda |
| `references/ds-chef.md` | Regra 1 completa, arquivos do DS, coleções, componentes publicados, glossário |
| `references/tokens.md` | Regra 5 completa: tipografia, cor e tema, medidas, ícones, API de variables, auditoria |
| `references/tabela.md` | Regra 6: qualquer tabela, lista de registros ou card rótulo e valor (e `docs/regras-tabela.md`) |
| `references/api-figma.md` | §2 padrões técnicos e pegadinhas da API (MCP oficial, figma-console, auto-layout, imports) |
| `references/prototipo.md` | §4: só quando pedirem protótipo ou reactions |
| `references/handoff.md` | §5: sections, códigos de tela, notas, regras de implementação |
| `references/jornada.md` | §5b: jornada, blueprint, mapa da jornada |
| `references/metricas-e-task.md` | §6 métricas e §8 task de UX |
| `references/regras-de-ouro-e-fluxo.md` | §0, §1 regras de ouro e §7 fluxo, texto completo |
