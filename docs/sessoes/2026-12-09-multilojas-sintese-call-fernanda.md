# Sessão · Multilojas · síntese da call de refinamento com Fernanda (09/12/2026)

Sessão filha aberta pela passagem de sessão da conversa de Multicaixas. Pedido do Jonathan: "faz a sintese dessa call de refinamento com a fernanda de ontem sobre multilojas dentro desse file".
Quem continuar: carregar a skill `pdcw`, ler este arquivo inteiro e conferir no Figma se os nós abaixo ainda existem. O Figma é a verdade; este arquivo é o mapa.

## 1 · Onde
- Board FigJam **Discovery - Multilojas** · fileKey `G7gikZKEyr9aEz1VRen5P1` · página `Page 1`.
- Nova section `🟡 05 · Síntese · Refinamento com Fernanda (08/12/2026)` · id `25:464` · x 12336, y 0, 2048 × 2252 (à direita da section 04 `1:889`).
- Artefato de discovery: não segue as Regras 1, 3 e 5 de tela (board sem tokens, igual à section 01 `1:84`).

## 2 · Lógica do arquivo
Sections que já existiam (intocadas): `1:84` 01 Síntese da pesquisa · `1:544` 02 Matriz CSD · `2:973` 02b Affinity map · `1:678` 03 Roteiro da pesquisa · `4:1547` 03c Benchmarking · `1:889` 04 AS IS no Portal.

Dentro de `25:464`, frame `sintese · refinamento com fernanda` (`25:465`, auto-layout vertical, padding 64, gap 40), na ordem:
| Bloco | Nó | id |
|---|---|---|
| Cabeçalho | `sintese-header` | filho de `25:465` |
| Contexto e decisão (destaque lilás) | `card · contexto e decisao` | `25:470` |
| Linha 1 | `linha · pesquisa e benchmark` | `25:474` |
| Pesquisa com clientes (User Pilot): dores principais, peso médio, poucas menções | `card · pesquisa com clientes` | `25:475` |
| Benchmark | `card · benchmark` | `25:515` |
| Linha 2 | `linha · estoque e permissionamento` | `25:527` |
| Estoque multilojas | `card · estoque multilojas` | `25:528` |
| Permissionamento e billing (duas colunas) | `card · permissionamento e billing` | `25:539` |
| Linha 3 | `linha · escopo e lacunas` | `25:565` |
| Escopo da V1 (dentro / provavelmente fora) | `card · escopo da v1` | `25:566` |
| Lacunas em aberto | `card · lacunas em aberto` | `25:595` |
| Linha 4 | `linha · proximos passos` | `25:609` |
| Próximos passos (lilás, numerado) | `card · proximos passos` | `25:610` |

153 nós no total dentro de `25:465`.

## 3 · Regras de negócio decididas (da call de 08/12/2026)
1. V1 do franqueador: estabelecimentos, faturas, performance e gestão de pedidos de todas as lojas; um seletor leva à visão atual de cada loja.
2. Gestão de pedidos unificada é o mínimo para existir multilojas.
3. Estabelecimentos: o franqueador gerencia planos e módulos de cada franqueado. Faturas entram em billing.
4. Performance reaproveita o relatório atual, trazido para o painel multilojas.
5. Visibilidade por marca (cozinha com várias marcas, controlada pelo manager) provavelmente fora da V1.
6. Lacunas a validar com Produto: permissionamento real (unidades, módulos e visão por usuário), billing (preço da matriz × preço ao franqueado) e prioridade do permissionamento com outra pessoa do time.

## 4 · Padrões aplicados
Mesmo padrão visual da section 01: section com fundo `#F8F7F9`; cards brancos, raio 16, borda `#E2DEE5`, padding 32, gap 24; destaque e próximos passos em lilás `#EFE6F9`; Inter (título 48 Bold, subtítulo 22, card 26 Bold, rótulo de bloco 18 Semi Bold roxo `#7A22C4`, texto 16 Regular com entrelinha 140%); marcador "•" ou "1." roxo. "Sabines" não aparece no board: escrito "um cliente".

## 5 · Estado da comparação com a fonte
Todos os tópicos das notas coladas pelo Jonathan estão na section. Nada inventado além do que está nas notas.

## 6 · Pendências oferecidas e não feitas
Nenhuma. Próximo passo é do Jonathan: fluxo da V1 em 09/12.

## 7 · Erros desta sessão (não repetir)
- `resize()` no frame raiz travou a altura em 128: repor `primaryAxisSizingMode='AUTO'` depois do resize (já corrigido).

## 8 · Commits e versões
- Versões nomeadas no board: `Síntese call Fernanda · antes · 09/12/2026` e `Síntese call Fernanda · depois · 09/12/2026`.
- Commit: este arquivo.
