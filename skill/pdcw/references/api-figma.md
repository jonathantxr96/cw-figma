# Padrões técnicos e pegadinhas da API do Figma

Referência da skill `pdcw`. Ler antes de escrever um `figma_execute` que cria, redimensiona, importa ou liga variável, e ao usar o MCP oficial. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## 2 · Padrões técnicos no Figma

- **MCP oficial**: `create_session` primeiro; carregar a skill `figma-use` antes de `use_figma` (se o recurso não estiver disponível, usar `use_figma` só com script de leitura); `use_figma` não suporta `loadAllPagesAsync`, `setPluginData` nem `createImageAsync`; troca de página só uma vez por chamada (para várias páginas, chamadas em paralelo). Logins de outras empresas não acessam os arquivos da CW.
- **figma-console**: API async sempre (`getNodeByIdAsync`, `setReactionsAsync`); para ler outra página sem mudar a tela do Jonathan, `page.loadAsync()`; nodes não aceitam propriedades custom; o sandbox não aceita `??` (usar ternário); `figma_execute` cai por tempo (~30 s) ou desconexão: dividir passes grandes (lotes de 6 a 12 tabelas por execute funcionam com timeout de 240 s).
- `resize()` em frame auto-layout trava o sizing em FIXED: repor `counterAxisSizingMode='AUTO'` depois. Frame vazio com counter AUTO fica com altura fantasma 100.
- Overlay ou hotspot em tela auto-layout: `layoutPositioning='ABSOLUTE'` ANTES de posicionar.
- Célula que precisa esticar na altura da linha: `layoutAlign='STRETCH'` não estica quando o eixo primário coincide; ler `row.height` e fixar as células menores.
- Children de instância são read-only; texto em nested text é override permitido; troca de ícone por INSTANCE_SWAP com o id do main. Filho FILL dentro de pai HUG: ajustar a largura do pai primeiro, depois pôr o filho em FILL.
- Valores de Variables remotas: ler pelos nós já vinculados (`boundVariables` → `getVariableByIdAsync`, seguindo aliases) antes de importar qualquer coisa.
- Pegadinhas específicas do DS Chef: (1) no figma-console, `importComponentByKeyAsync` e `importComponentSetByKeyAsync` da biblioteca podem passar de 60 s e terminar depois do timeout (inclusive gravando pluginData): importar uma chave por vez e conferir o estado antes de repetir; ícone já usado no arquivo sai de `getMainComponentAsync()` sem importar. (2) Variável importada e não vinculada some na chamada seguinte: importar e vincular no mesmo execute. (3) Paint vinculado a variável remota pode renderizar com a cor de fallback (preto): criar o paint já com a cor de `resolveForConsumer` antes do bind. (4) Section cresce sozinha quando um filho cresce, inclusive para cima: conferir os absolutos dos vizinhos e ajustar a section no fim.
