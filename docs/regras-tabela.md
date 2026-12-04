# Regras de implementação · Table (DS Chef)

Fonte: DS Chef, section `🚧 WIP · 06 · Table — documentação (01/12/2026)`, quadros 1 a 7 (node `3398:137634` em diante).
Lido em 04/12/2026. O que é "leitura da gestão, a confirmar com o Mailton" está marcado.

## Qual tabela usar

| Contexto | Peças | Cabeçalho de colunas | Linha | Fecho |
|---|---|---|---|---|
| **Em card** (tabela é apoio; card de 400 a 724+) | `Card/Base` Flush + linhas genéricas | `Table 2/DataHeaderRow` **White**, 36 | `Table 2/DataRow` **44** | `Table 2/DataTotalRow` 44 (total), sem paginação |
| **Tela cheia** (tabela é protagonista, ex. Lançamentos) | `Table 2/Table` | **Gray** (surface/background) | 52 | `Table 2/Footer` (total ou paginação) |
| **Celular 375** | vira cartões empilhados (proposta) | sem cabeçalho | | |

Cinza dentro de card não; branco em tela cheia não (gestão, a confirmar com o Mailton).

## Regras de montagem

1. **Coluna alinhada ao cabeçalho** (Mailton, 01/12): cabeçalho e linha com a mesma largura total; cada coluna começa no mesmo x e tem a mesma largura no cabeçalho, nas linhas e no total.
2. **Número à direita nos dois**: célula `Currency` / `Currency In` / `Currency Out` / `Number` / `Percent` com `HeaderCell` ou `HeaderCellSort` **☰ Type=Number**. Texto à esquerda com Type=Text.
3. **Vão entre colunas 8**: `itemSpacing` do encaixe `⇄ Cells` ligado a `spacing/gap-sm` no cabeçalho e em todas as linhas (0/8/16 ainda é decisão do Mailton; 8 é o padrão aplicado).
4. **Uma coluna elástica** (FILL); as demais com largura fixa definida pela tela.
5. **Célula = componente base**: Button XS, IconButton SM, Checkbox XS, Switch SM, etiqueta. Não redesenhar. Ações: `Cell Actions` (1 a 3 IconButton SM); mais que 3 vai para `Cell More`.
6. **Coluna de ações** reserva a mesma largura no cabeçalho, na linha e no total.
7. **Divisória**: ligada entre linhas, **desligada na última** antes do total, do rodapé ou do fim do card.
8. **Seleção**: `❖ Show Selection` ligado junto no cabeçalho, em todas as linhas e no total, ou as colunas desalinham 32.
9. **Dado em 1 linha com reticências** (Jonathan, 04/12/2026; a doc do DS diz "0 truncado", conflito registrado): `maxLines 1` + `textTruncation ENDING` em todo texto de dado; texto completo no `Tooltip` (DS) ao passar o mouse e no foco. Célula FIXED 44 (Text 2 Lines 52).
10. **Tamanho de texto** (Mailton): web 14 padrão; 12 só em caption, selo de situação, segunda linha, contagem e total do rodapé.
11. **Larguras de referência das células**: Text 120 · Text 2 Lines 184×52 · Date 104 · Currency 116 · Percent 116 · Status 112 · Action 100 · Paid 100 · More 32 · Selection 32 · Switch 48 · Number 80 (mínimo 72) · Actions 112 · Icon Text 171.
12. **Estados em card**: carregando = 3 `DataRow` 44 com barras skeleton/base (3ª sem divisória); vazio e erro = `Card/State/Empty` e `Card/State/Error` MD. Cabeçalho de colunas visível em vazio, erro e carregando.
13. **Trocar propriedade da instância não troca as linhas**: para um estado novo, comece de instância nova da variante.

## Cabeçalho do card

- Doc: `Card/Header` com até 1 ação (Button Link XS); `Table 2/CardHeader` com 2 botões (card 712). Leitura da gestão, a confirmar com o Mailton.
- **Decisão do Jonathan (04/12/2026): o CTA da tabela é sempre Button Primary**, à direita, alinhado ao título. Por isso usamos `Table 2/CardHeader` com a ação na **Action 2** (Primary MD) e Action 1 oculta quando há 1 CTA.

## Pendências declaradas pelo DS

Estado misto do "selecionar todos"; loading na linha genérica; tabular-nums no Number; peça de celular; contraste do cinza e do desabilitado não medidos; vão 0/8/16; card 712 vs Card/Header.
