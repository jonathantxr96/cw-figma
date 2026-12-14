# Sessão · Multicaixas · localização nas telas (título e breadcrumb) (09/12/2026)

Sessão filha aberta pela sessão de ajustes da call com a Fernanda. Pedido do Jonathan: toda tela mostra onde o usuário está. Tela-mãe: título do header = módulo. Tela-filha: breadcrumb + header com o nome da sessão ou do módulo acessado.
Quem continuar: carregar a skill `pdcw`, ler este arquivo e conferir os nós no Figma. O Figma é a verdade.

## 1 · Onde
Portal CW · FY2026.2 (`W81jTjB5rlvo9CmQ7H4Akz`), page "↳ 🚧 WIP - Múltiplos caixas" (`40007847:16`), section `40008459:23372` (CX-00 a CX-14a). Portal, modo web.

## 2 · Classificação
| Tipo | Telas | Localização |
|---|---|---|
| Mãe · Configurações de caixa | CX-00, CX-01, CX-01a, CX-02 (modal herda) | PageHeader novo "Configurações de caixa" (não tinham header) |
| Mãe · Caixas (gestor) | CX-04, CX-05, CX-05d, CX-06, CX-06a, CX-06b, CX-06c (modais herdam) | Título do PageHeader "Caixas" (era "Resumo do dia"; CX-04 já estava certo) |
| Filha · sessão do caixa | CX-05b, CX-05c, CX-07, CX-09, CX-09a, CX-09b, CX-11, CX-11a, CX-12, CX-12a, CX-14 (modais herdam) | Breadcrumb "Caixas › Balcão Delivery › Sessão 0009" + título "Balcão Delivery" (mantido) |
| Filha · fechamento, conferência, alterar sessão | CX-10, CX-13, CX-14a | Já tinham breadcrumb e título: sem mudança |

## 3 · Decisões
1. DS Chef não tem breadcrumb (busca na biblioteca só acha o ícone "Bread"): reusado o componente local `Breadcrumb · proposta` (main da instância `40008459:30237`). Segue candidato ao DS.
2. O link "← Caixas" (Button Link XS) das filhas foi substituído pelo breadcrumb: o botão ficou oculto e renomeado `❌ DEPRECATED - link Caixas (substituído pelo Breadcrumb <id>, 09/12/2026)`, no mesmo frame `Cabeçalho`.
3. Configurações de caixa tratada como mãe (sem breadcrumb "Configurações ›"), como no brief. A validar com o Jonathan se ele quer o caminho a partir de Configurações.

## 4 · Ids criados ou alterados
- PageHeader (título "Caixas" por `setProperties`): `40008459:25301`, `40008460:34064`, `40008490:199105`, `40008460:47583`, `40008481:210434`, `40008481:211203`, `40008489:43183`.
- PageHeader novo "Configurações de caixa" (todos os ❖ Show desligados, FILL) no topo do `Conteúdo`: `40008548:192994` (CX-00), `40008548:193105` (CX-01), `40008548:193216` (CX-01a), `40008548:193327` (CX-02).
- Breadcrumb novo (props Nível 1 "Caixas", Nível 2 "Balcão Delivery", Atual "Sessão 0009"): `40008548:192928` (CX-05b), `:192934` (CX-05c), `:192940` (CX-07), `:192946` (CX-09), `:192952` (CX-09a), `:192958` (CX-09b), `:192964` (CX-11), `:192970` (CX-11a), `:192976` (CX-12), `:192982` (CX-12a), `:192988` (CX-14).
- Links ocultos (DEPRECATED): `40008459:28241`, `40008481:209733`, `40008459:27324`, `40008460:48422`, `40008489:44313`, `40008489:45089`, `40008475:198758`, `40008496:76052`, `40008460:49637`, `40008496:77523`, `40008475:146155`.

Sidebar, cards, alerts, modais e subtítulos intocados. Screenshots conferidos: CX-01, CX-05, CX-12, CX-09. Sem sobreposição: tudo dentro dos frames auto-layout.

## 5 · Pendências observadas (fora do escopo, não mexidas)
- CX-10 usa "Caixa Balcão", Sessão 0041 · Ana Souza; as outras filhas usam "Balcão Delivery", Sessão 0009 · Marina Costa. Breadcrumb e título da CX-10 seguem o conteúdo dela.
- CX-13 tem breadcrumb "Caixas › Balcão Delivery · sessão 0009 › Conferência" (sessão minúscula, formato diferente das outras).
- Nas mães de Configurações, o título do card "Caixas (3)" fica logo abaixo do PageHeader "Configurações de caixa".

## 6 · Versões
"Multicaixas · localização (título e breadcrumb) · antes · 09/12/2026" e "... · depois · 09/12/2026".

## 7 · Padrão do header do container (2º passe, 09/12)
Pedido do Jonathan: seguir em todos os frames o header da CX-05b, `g` `40008459:28242`. Estrutura: `Cabeçalho` (vertical, `spacing/gap-sm-plus` 12) > Breadcrumb (só filhas) > `g` (vertical, `spacing/gap-2xs` 2) > `PageHeader` + `sessão e status` (vertical, gap 8) > `subtitulo` + `datas e status` (horizontal, `spacing/gap-sm` 8, centralizado) > `datas` + `tags`.
- 13 filhas (CX-05c, 07, 09, 09a, 09b, 10, 11, 11a, 12, 12a, 13, 14, 14a): datas e selo passaram para a mesma linha no frame novo `datas e status` (`40008548:196688` a `:196700`). Na CX-12a o "Frame 14" virou `tags`. O "Frame 15" da CX-05b virou `datas e status`.
- CX-10, CX-13, CX-14a: `g` saiu do wrapper `título`, que ficou oculto como `❌ DEPRECATED - wrapper título (vazio...)`; "cabeçalho da página" virou `Cabeçalho`.
- CX-00, CX-01, CX-01a, CX-02: PageHeader embrulhado em `Cabeçalho > g` (`40008548:196701`/`702`, `703`/`704`, `705`/`706`, `707`/`708`). Sem subtítulo (não inventei texto).
- Mães da lista Caixas já estavam no padrão (sem datas e selo).
- Incidente: o 1º aplique deste passe sumiu do arquivo logo depois (nenhuma das outras sessões restaurou; o Jonathan pediu para refazer). Refeito e conferido após 8 s.
- Versões: "Multicaixas · header do container no padrão CX-05b · antes / depois · 09/12/2026".
