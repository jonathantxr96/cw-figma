# Antes de qualquer coisa (§0), regras de ouro (§1) e fluxo com o Jonathan (§7), texto completo

Referência da skill `pdcw`. O `SKILL.md` traz a forma curta; ler aqui o detalhe quando a regra curta não bastar. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## 0 · Antes de qualquer coisa

1. Carregar esta skill (Regra 00). Conexão: sempre o Desktop Bridge (figma-console: um `figma_execute` que devolve o nome do arquivo; `figma_get_status` e `figma_list_open_files` só se ele falhar), com autorização total (Regra 0.1). Só se o Bridge não estiver disponível, o MCP oficial (`whoami` deve mostrar o e-mail da CW, não o de outra empresa; chamar `create_session` antes das ferramentas de arquivo e passar o `sessionId`). Se cair, avisar e NÃO dizer que executou; retomar do ponto exato, limpando parciais.
2. Confirmar o ARQUIVO certo antes de qualquer operação, e que os nós de um trabalho anterior ainda existem (Regra 0.1).
3. Inventariar as páginas. **Estrutura oficial dos arquivos de produto** (DesignOps, capa "Índice & Guidelines"): arquivos por plataforma e ciclo (`Cardápio Digital · FY2026.2`, `Portal CW · FY2026.2`); `🏡 Cover` (plataforma, squad, status Ativo, Em pausa, Concluído, Arquivado), `Templates` (Matriz CSD, sticky notes), `📋 Índice & Guidelines`, separadores `---`, `📬 DEV` (entregue), `📍 DESIGN` (WIP), `🔬 DISCOVERY`, `🗄️ Playground / Arquivo`. Páginas de feature: `↳ ✒️ [ÁREA] Nome` (entregue), `↳ 🚧 WIP - [ÁREA] Nome` (em andamento), `↳ 🔍 [ÁREA] Nome` (discovery), `↳ ❌ DEPRECATED - ...` ou `↳ ⛔ ...` (substituída). Fluxo: Discovery → Design → DEV → Arquivo, movendo a página conforme o status. Não confundir template vazio com conteúdo real.
4. **Sections com devStatus READY_FOR_DEV estão congeladas: não tocar.** Nada no `📬 DEV` se altera sem pedido.
5. Ler a demanda, a Central de Ajuda da funcionalidade, a entrega existente (screenshot + árvore), os prints que Jonathan colar no canvas e a documentação atual do DS da família envolvida (Regra 00).

## 1 · Regras de ouro (O QUE NÃO FAZER)

- **Feature que já existe parte do as-is** (decisão do Jonathan, 10/12/2026): manter jornada, layout e onde fica a ação, e melhorar em cima; nada de trocar o modelo da tela por referência de concorrente. Ex.: o Gestor de Pedidos são colunas de lista configuráveis (Ajustar layout) + drawer do pedido à direita, e o status só muda pelo CTA do drawer. Pedir o print do as-is antes de desenhar.
- **Sempre instanciar o DS Chef; nunca recriar componente existente** (Regra 1). **Tudo com token e modo** (Regra 5). **Tudo em auto-layout** (Regra 2). **Cobrir a operação real** (Regra 4). **Tabela segue a Regra 6.**
- **Nunca editar a biblioteca do DS Chef**, nunca publicar, nunca apagar componente; mudança no DS segue a governança (Regra 1). No arquivo do DS, só scripts de leitura.
- **Passe grande no Figma = versão nomeada antes e depois** (governança do DS, vale para arquivos de trabalho também). Passe grande é mais de 1 set, mais de 10 nós ou qualquer variable. `figma.saveVersionHistoryAsync('<o que muda> · antes · dd/mm/aaaa', '<ids, o que fica intocado, onde mora o rollback>')` no começo e o mesmo com ` · depois · ` no fim. Timeout não é rollback.
- **Versão substituída nunca se apaga**: renomear `❌ DEPRECATED - <nome> (substituída por <id>, <data>)` e ocultar no lugar, ou mover para a section ou página de arquivo.
- **Confidencialidade (sigilo e LGPD do contrato)**: nunca dados reais de lojistas, consumidores, pedidos, faturamento ou base de clientes em mockups, artefatos ou ferramentas externas. Prints do Portal real: anonimizar nome, telefone, endereço, CPF e CNPJ antes de reusar. Nunca logo de lojista real; a logo da CW pode. Material interno da CW nunca vai para artefato público nem para outros clientes do Jonathan.
- **Contato com lojistas e consumidores para pesquisa só pelos canais da CW**; nunca oferecer contato pessoal (vedação contratual).
- **Não tocar em entregas de outros designers**; trabalho novo em página nova ou na indicada.
- **Não decidir regra de negócio sozinho** (preço de meio a meio, taxa, cancelamento, cupom, cashback, permissão): marcar "a validar com Produto".
- **Protótipo não mente**: só ligar interação quando o destino existe de verdade, e dizer ao Jonathan o que ficou sem.
- **Sem travessão** em UI e documentos (usar "·", vírgula ou dois-pontos), mesmo onde nomes antigos da CW usam "—". pt-BR, UTF-8, maiúscula no início de frase.
- **Alert dentro da página** (decisão do Jonathan, 08/12/2026): aviso na tela parte do `Alert` do DS Chef (set `346d5ec4e8963e4482a303ff2584c4a549b0101d`, Top · Info) e é DESANEXADO para ficar com ícone e título numa linha e a descrição embaixo, na largura toda (a instância publicada trava a descrição em 403 e não aceita esse layout por override). Mantém os tokens; contador escondido. O Alert não tem CTA nem tom de sucesso: aviso com botão continua composição local. Candidato a proposta ao DS (variante empilhada).
- **Copy neutra em gênero ao falar com quem usa** (decisão do Jonathan, 08/12/2026): o usuário pode ser homem ou mulher, então adjetivo ou particípio que se refere a "você" vai sempre com as duas formas, como "atrelado(a)", "conectado(a)", "bem-vindo(a)". Quando der, prefira reescrever sem flexão ("Seus caixas: Balcão e Salão"). Nome de pessoa específica no mockup segue o gênero dela.
- **Sem lorem ipsum nem placeholder** em nada que produto ou dev vá ver, inclusive estados internos de componentes que aparecem no Present.
- **Não criar protótipo navegável por conta própria**: construir no handoff e replicar só quando ele mandar.
- **Nunca deletar e recriar frames de tela do protótipo** (reactions externas morrem); atualizar por swapChildren (§4).
- **Não confiar no retorno do execute**: screenshot após compor e após corrigir. Executes pequenos quando a conexão estiver instável.

## 7 · Fluxo de trabalho com o Jonathan

1. Link de node (`node-id=A-B` → id `A:B`): inspecionar o node E o contexto antes de responder. Link de documentação do DS: ler todos os quadros da família, não só o linkado.
2. Mudança estrutural (modelo de navegação, arquitetura, onde criar) → perguntar com opções e recomendação. Ajuste fino → executar direto.
3. Quando ele edita algo à mão e diz "use como base", o que ele editou é a VERDADE, inclusive as ausências. Replicar em todas as telas afetadas (handoff e protótipo). Quando ele restaura uma versão ou desfaz um trabalho, entender o motivo pelo pedido seguinte e refazer a partir do estado atual.
4. Frames extras que ele criou à mão são dele: não tocar sem perguntar.
5. Antes de considerar pronto: cobertura da Regra 4 conferida e pendências registradas.
6. **Passagem de sessão antes de compactar** (decisão do Jonathan, 08/12/2026): quando a conversa ficar longa (perto de compactar, ou já compactou uma vez) e vier um pedido novo de trabalho, NÃO seguir na mesma sessão. (a) Documentar a sessão inteira em `docs/sessoes/AAAA-MM-DD-<tema>.md` a partir do modelo `docs/sessoes/_modelo.md`: onde (arquivo, página, ids), lógica de organização, regras de negócio decididas, padrões aplicados, comparação com a fonte, pendências, erros a não repetir, commits e versões; (b) commitar; (c) abrir uma sessão filha com contexto limpo (fresh), cujo brief manda carregar a `pdcw`, ler o doc da sessão e conferir os nós no Figma antes de escrever, e traz o pedido novo com as palavras do Jonathan; (d) nesta sessão, só avisar onde o trabalho seguiu. Fora do Claude Code (claude.ai), o equivalente é escrever o mesmo resumo e sugerir abrir conversa nova com ele colado.
7. Terminar sempre com: auditoria de tokens e modos (números; em tabela, também a auditoria da Regra 6), screenshot de validação, resumo em pt-BR do que mudou, o que foi inferido ou assumido, versões nomeadas criadas e próximo passo curto. UTF-8, sem travessões.
