# cw-figma

Workspace do Claude Code para trabalhar os arquivos Figma do time Cardápio Web pelo figma-console MCP (Desktop Bridge).

## Setup

1. Exporte o token no shell (o `.mcp.json` lê da variável, nada de segredo no repositório):
   ```bash
   echo 'export FIGMA_ACCESS_TOKEN=figd_...' >> ~/.zshrc && source ~/.zshrc
   ```
2. No Figma Desktop, abra o arquivo de trabalho e rode o plugin **Figma Desktop Bridge** (Plugins > Development).
3. Abra esta pasta no Claude Code e aprove o servidor `figma-console` do `.mcp.json` quando pedido.
4. Peça: "confere a conexão" (roda `snippets/00-conexao.js`).

## Estrutura

- `CLAUDE.md` · regras de trabalho e conexão
- `docs/arquivos-cw.md` · catálogo de arquivos, páginas e chaves do DS Chef
- `snippets/` · códigos prontos para `figma_execute` (conexão, inventário, auditoria de tokens, instanciar DS)
