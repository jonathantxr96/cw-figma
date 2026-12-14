# CW Figma · workspace de Product Design da Cardápio Web

Workspace para trabalhar os arquivos Figma do time Cardápio Web (CW) pelo **figma-console MCP (Desktop Bridge)**.
**Sempre carregar a skill `pdcw` antes de ler ou mexer em qualquer protótipo, tela, tabela ou componente Figma da CW**, inclusive em follow-ups curtos. Boas práticas mais atuais: antes de mexer numa família de componente, reler a documentação dela no DS Chef (está em WIP); `docs/` guarda resumos datados, não a fonte da verdade. Versão atualizada da skill para subir no claude.ai: `skill/pdcw/`.

## Commit automático (autorizado)

Autorização permanente do Jonathan (04/12/2026): toda melhoria neste workspace (docs, snippets, skill `pdcw`, CLAUDE.md) é commitada na hora, sem perguntar, com mensagem em pt-BR que diga o que mudou. Se a skill mudar, regerar `skill/pdcw.zip` antes do commit. Push e remoto continuam só com pedido explícito.

## Orçamento de contexto (antes de executar)

Antes de iniciar qualquer comando ou atividade, estimar o contexto já usado mais o custo da execução. Se for passar de 80% ou chegar perto, não começar: documentar o que faltar em `docs/sessoes/`, commitar e pedir ao Jonathan para rodar `/compact` (só ele dispara), ou fazer a passagem de sessão se a conversa já compactou. Detalhes na Regra 00.1 da skill `pdcw`.

## Conexão (sempre primeiro)

1. Figma Desktop aberto no arquivo de trabalho, com o plugin **Desktop Bridge** rodando (Plugins > Development > Figma Desktop Bridge; manifest em `~/.figma-console-mcp/plugin/manifest.json`).
2. Primeiro passo de toda tarefa: um `figma_execute` curto que devolve arquivo e página (ver `snippets/00-conexao.js`). `figma_get_status` / `figma_list_open_files` só se ele falhar.
3. Vários arquivos abertos: conferir o `fileKey` antes de escrever; usar `fileKey` no `figma_execute` para ler outro arquivo sem trocar a tela.
4. MCP oficial do Figma só se o Bridge não estiver disponível, e dizer isso na resposta.

## Preferências de execução

- Trabalhar com `figma_execute` + `figma_capture_screenshot`; evitar ferramentas auxiliares quando o execute resolve.
- Executes pequenos (timeout ~30 s); API async sempre; sem `??` no sandbox.
- Screenshot depois de compor e de corrigir. Não confiar só no retorno do execute.
- Passe grande (mais de 1 set, mais de 10 nós ou variables): `figma.saveVersionHistoryAsync` com versão nomeada antes e depois.

## Passagem de sessão (antes de compactar)

Conversa longa (perto de compactar ou já compactada) + pedido novo de trabalho: documentar a sessão em `docs/sessoes/AAAA-MM-DD-<tema>.md` (modelo em `docs/sessoes/_modelo.md`), commitar e abrir uma sessão filha com contexto limpo (`start_session`, context "fresh") cujo brief manda carregar a `pdcw`, ler esse doc e conferir os nós no Figma antes de escrever. Ao começar trabalho que continua outra sessão, procurar primeiro em `docs/sessoes/` (doc vigente de cada tema); docs superados vão para `docs/sessoes/arquivo/`.

## Limites (conteúdo, não permissão)

- Sections `READY_FOR_DEV` e páginas `📬 DEV` estão congeladas.
- Biblioteca DS Chef é só leitura: componente entra por instância (`importComponentByKeyAsync` / `importComponentSetByKeyAsync`), nunca réplica manual.
- Escopo estrito: criar só o que foi pedido; não mexer em vizinhos nem em entregas de outros designers.
- Versão substituída vira `❌ DEPRECATED - ...`, nunca é apagada.
- Tudo em auto-layout, tudo com token (nada de hex/px solto), modo de aparelho explícito na coleção `semantic`.
- Nunca dados reais de lojistas ou consumidores em mockups. pt-BR, sem travessão.

## Arquivos

Catálogo dos arquivos, páginas e bibliotecas: `docs/arquivos-cw.md`. Atualize quando descobrir página ou chave nova.
Regras de implementação de tabela (DS Chef): `docs/regras-tabela.md`. Ler antes de mexer em qualquer tabela.
Snippets reutilizáveis para `figma_execute`: `snippets/`.
