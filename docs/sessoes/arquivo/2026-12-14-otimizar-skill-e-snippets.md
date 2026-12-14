# 14/12/2026 · Enxugar a skill pdcw e criar snippets reutilizáveis

Pedido do Jonathan: "Enxugue e otimize!!!". Objetivo: deixar as requisições mais rápidas, com menos tokens e menos idas e voltas.

## Diagnóstico (sessão Multicaixas, 11 a 14/12)

- `skill/pdcw/SKILL.md` tem 76 KB, cerca de 20 mil tokens. Ela entra inteira em toda tarefa e de novo depois de cada compactação. É o maior custo fixo.
- Em toda sessão eu reescrevo os mesmos trechos de `figma_execute`:
  - reempilhar as colunas de uma section de telas (colunas por x, primeiro item fixo, 40 entre a tela e o card `notas`, 160 do card até a próxima tela);
  - conferir sobreposição por bounding box entre os filhos visíveis;
  - ajustar a section à altura do conteúdo mais o respiro e a mãe à section mais 80;
  - salvar versão nomeada antes e depois;
  - inventariar réplicas, instâncias desanexadas (`detachedInfo`) e componentes locais;
  - trocar o texto preservando o estilo (`insertCharacters` antes, `deleteCharacters` depois);
  - trocar uma réplica por instância do DS: inserir no mesmo índice, copiar as props, ocultar a antiga e renomeá-la `❌ DEPRECATED - ...`.
- Scripts de inventário devolvem listas longas. Screenshots de tela inteira em escala 1 pesam.

## O que fazer

1. **Skill em camadas**: o `SKILL.md` fica com o núcleo, mirando no máximo 15 KB:
   - Regras 00, 00.1, 0.1, 0.5, 1, 2 e 5 em forma curta;
   - regras de ouro;
   - fluxo com o Jonathan;
   - um índice dizendo quando ler cada referência.
2. **O resto vai para `skill/pdcw/references/`**, lido só quando a tarefa pede:
   - `contexto-cw.md`: empresa, superfícies, pessoas, autocontexto;
   - `tabela.md`: Regra 6 e as chaves;
   - `superficies-e-modos.md`: Regras 3 e 3b, templates;
   - `operacao-real.md`: Regra 4;
   - `ds-chef.md`: arquivos de referência, coleções, componentes, glossário;
   - `api-figma.md`: padrões técnicos e pegadinhas;
   - `prototipo.md`: §4;
   - `handoff.md`: §5;
   - `jornada.md`: §5b;
   - `metricas-e-task.md`: §6 e §8.
3. **Nenhuma regra se perde.** Antes de commitar, conferir por diff que todo parágrafo do original está no núcleo ou numa referência. Texto duplicado entre seções pode ser cortado.
4. **Snippets novos em `snippets/`**, no padrão dos atuais (`00-conexao.js` …), como funções coladas no início do `figma_execute`:
   - `09-reempilhar-section.js`;
   - `10-checar-sobreposicao.js`;
   - `11-versao-nomeada.js`;
   - `12-inventario-replicas.js`, que devolve só contagens e ids;
   - `13-trocar-texto-preservando-estilo.js`;
   - `14-trocar-replica-por-instancia.js`.
   - A skill passa a citar esses snippets e a recomendar retorno enxuto (contagens e ids) e screenshot de recorte em escala 0,5 a 1.
5. Regerar `skill/pdcw.zip`, conforme o CLAUDE.md, e commitar sem push.

## Não fazer

- Não mudar o sentido de nenhuma regra.
- Não mexer em CLAUDE.md, settings nem permissões.
- Não tocar no Figma.

## Resultado (14/12/2026)

- `SKILL.md`: 75.984 → 15.342 bytes. Núcleo com as Regras 00, 00.1, 0.1, 0.5 e 2 na íntegra, formas curtas das Regras 1 e 5, regras de ouro, fluxo, execução enxuta e índice.
- 12 referências em `skill/pdcw/references/` (as 10 do plano mais `tokens.md`, com a Regra 5 completa, e `regras-de-ouro-e-fluxo.md`, com §0, §1 e §7 completos). §3 foi para `operacao-real.md` e §9 para `contexto-cw.md`.
- Conferência: as 309 linhas não vazias do original estão, idênticas, no núcleo ou numa referência; nenhuma ausente.
- Snippets 09 a 14 criados (sintaxe conferida com `node --check`; ainda não rodados no Figma).
- Pendência: o `references/cardapio-web-contexto.md` citado na skill nunca esteve no pacote.
