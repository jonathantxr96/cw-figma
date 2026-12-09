# Sessão · Multicaixas · notas de comportamento abaixo de cada tela (09/12/2026)

Sessão filha da de ajustes da call com a Fernanda. Pedido do Jonathan: "quero que abaixo de cada frame tenha um card desse comentando o funcionamento/comportamento daquele frame. Quando aparece etc".
Quem continuar: carregar a skill `pdcw`, ler este arquivo e conferir os nós no Figma. O Figma é a verdade.

## 1 · Onde
- Portal CW · FY2026.2 (`W81jTjB5rlvo9CmQ7H4Akz`), página "↳ 🚧 WIP - Múltiplos caixas" (`40007847:16`), section `40008459:23372` (CX-00 a CX-14a, 25 telas).
- Modelo: `notas · D-01` (`40008209:65551`), na página "App do Garçom(Portal) 2", section `✅ 01 · Escopo da jornada · Dispositivos e Usuários`. É um frame solto, não componente. O Jonathan confirmou o alvo: as telas do Multicaixas.

## 2 · Anatomia do card (igual ao modelo, com token)
- `notas · CX-xx`: VERTICAL, largura 1280 (a da tela), altura HUG, 40 abaixo da tela e alinhado à esquerda.
  - Fill `surface/elevated`.
  - Padding `spacing/inset-md` (em cima e embaixo) e `spacing/inset-md-plus` (nas laterais).
  - Vão `spacing/gap-sm-plus` e radius `radius/surface`.
- `chips`, em HORIZONTAL com vão `spacing/gap-xs-plus`, contém:
  - o código, com `heading/item` em `text/primary`;
  - 3 chips com `text/caption`, radius `radius/pill` e padding `spacing/inset-xs` / `spacing/inset-sm`:
    - a referência ao blueprint e ao PRD, com fundo `surface/background` e texto `text/secondary`;
    - o status `novo` ou `melhoria`, com fundo `surface/brand-subtle` e texto `brand/strong`;
    - o fluxo ("Vem de" ou "Vai para"), em neutro.
- O texto usa `text/paragraph` em `text/secondary`, FILL e quebra de linha. As linhas são:
  - Quando aparece;
  - O que faz;
  - Regras;
  - Aberto, só quando há pendência com Produto.
- **Divergência do modelo**: o modelo usa Mulish e hex soltos. Nos cards, a anatomia e as medidas são as mesmas, mas com os text styles e os tokens do DS Chef (Inter), como pedem as regras do workspace.
- `melhoria` marca as telas que já existem hoje no Portal e mudam aqui: CX-05b, 09, 10, 12 e 13. As outras levam `novo`.

## 3 · O que mudou
- 25 cards criados, `40008551:223494` (CX-00) a `40008551:223734` (CX-14a), cada um logo abaixo da tela na ordem das camadas.
- **25 frames `titulo · CX-xx` apagados**, a pedido do Jonathan no meio da sessão ("esses frames de título pode apagar"). O conteúdo deles ficou coberto pelos cards.
- Telas descidas, com o card junto, para manter no mínimo 80 entre o card e o item seguinte da coluna:
  - CX-01a +158; CX-06b e CX-06c +81;
  - CX-05b +307; CX-05c +164 (acumulado); CX-07 +136; CX-05d +184;
  - CX-09a +89; CX-09b +144; CX-12a +22.
- Section `40008459:23372` passou de 8152 para 8733 de altura. A section mãe `40008459:18874` passou de 10128 para 10709.
- Telas, sidebar, header, cards, alertas e modais ficaram intocados por dentro.

## 4 · Conferência
- Sobreposição, por script, entre os filhos visíveis da section: 0.
- Todo card tem a mesma largura e o mesmo x da tela, com 40 abaixo dela. O menor vão entre um card e o próximo item da coluna é 168.
- Auditoria dos 250 nós dos cards:
  - 0 texto sem style;
  - 0 paint sem variable;
  - 0 padding ou vão sem variable.
- Screenshots conferidos: a section inteira e os cards da CX-00, CX-07, CX-10 e CX-14a.
- Versões nomeadas: "Multicaixas · notas de comportamento abaixo das telas · antes · 09/12/2026" e "... · depois · 09/12/2026".

## 5 · Pontos "Aberto" registrados nos cards (a validar com Produto)
1. CX-01 e CX-02: dois caixas marcados como padrão online do mesmo tipo. Qual vence, ou o sistema impede?
2. CX-01a: a ativação do controle é por botão ou em lote do nosso lado?
3. CX-05d: onde se habilita o aviso de 24 h para quem abriu?
4. CX-07, sobre o pagamento online com o caixa padrão fechado:
   - ele vai para o pendente do dia seguinte ou para a fila da loja?
   - os textos dos motivos agora valem só para online?
   - a lista fica aberta ou colapsada?
5. CX-09a: "Categoria" e "Categoria financeira" no mesmo dialog confundem?
6. CX-14: qual o nome da permissão "Alterar sessão fechada"?
7. CX-14a: quem altera a sessão vê o esperado (ou seja, não é fechamento às cegas)?

## 6 · Observações fora do escopo (não mexidas)
- Sem os títulos, as primeiras telas de cada coluna ficam em y 196, com um vão vazio no topo da section.
- Os subtítulos dos títulos apagados ainda citavam "Reabrir" (CX-12) e "cofre" (CX-09a). Os cards seguem as decisões atuais.
- O doc `2026-12-08-multicaixas-07-12.md` cita os títulos (por exemplo, "título 96 acima de cada frame"). Essa referência ficou histórica.
