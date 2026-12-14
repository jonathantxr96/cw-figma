# Sessão · Sidebar das telas de Múltiplos caixas no padrão do Portal de produção (09/12/2026)

Sessão filha da de Múltiplos caixas (ajustes da call com a Fernanda).
Quem continuar: carregar a skill `pdcw`, ler este arquivo inteiro e conferir no Figma se os nós abaixo ainda existem. O Figma é a verdade; este arquivo é o mapa.

## 1 · Onde
- Portal CW · FY2026.2 (`W81jTjB5rlvo9CmQ7H4Akz`), página `↳ 🚧 WIP - Múltiplos caixas` (`40007847:16`).
- As 25 telas CX da section `40008459:23372` (todas as `Menu · mestre` da página). Superfície Portal, modo `web`.
- Referência: print do Portal de produção enviado pelo Jonathan (ordem, nomes e hierarquia; o visual Material não foi copiado).

## 2 · O que mudou
Cada `Menu · mestre` (frame solto, não componente) ficou, de cima para baixo:
1. `Cartão da loja` (intocado: "Cantina da Vila", "Meireles · Fortaleza", fictício).
2. `Status da loja` (novo): ícone X + "Abre às 17h00", fill `surface/background`, radius `radius/control`, padding `spacing/inset-sm` em cima e embaixo.
3. `Navegação` (nova, FILL na altura, `clipsContent`, imita a rolagem do Portal): Gestão de pedidos, Mesas/Comandas, KDS, **Caixa (ativo nas 25 telas)**, Desempenho, Histórico de pedidos, Minha empresa, Catálogo, CW App Store (selo Novo), Financeiro, Estoque, Delivery, Cupons e descontos, Fidelidade, Clientes, Avaliações, Food marketing, Gerenciar WhatsApp (selo Novo, 1 linha com reticências como no print: "Gerenciar What..."), Fiado, Administrativo, Configurações. Lista plana, sem grupos nem CaretRight.
4. `Rodapé` (novo, fixo embaixo): divisória `border/default` + `stroke/width-default` no topo, Dúvidas? (texto e ícone em `action/link`), Falar com o suporte, Ver meus links.
5. `❌ DEPRECATED - Navegação antiga (...)` oculto, com a navegação agrupada, o espaçador e o item Configurações antigos.

Ids da tela montada primeiro (CX-04 `40008459:25294`): menu `40008503:157295`, status `40008548:193989`, navegação `40008548:193842`, rodapé `40008548:193994`, deprecated `40008548:193988`. As outras 24 são clones desses três frames.

## 3 · Decisões do Jonathan (09/12)
1. Caixa ativo em todas as 25 telas, inclusive CX-00, 01, 01a e 02 (o Configurações ativo de antes saiu).
2. Itens depois de Financeiro (o print cortava): Estoque, Delivery, Cupons e descontos, Fidelidade, Clientes, Avaliações, Food marketing, Gerenciar WhatsApp, Fiado, Administrativo, Configurações; rodapé Dúvidas?, Falar com o suporte, Ver meus links.
3. O `NavItem` do DS Chef é o item do trilho de categorias do Tablet de Mesa (96 px, seleção por borda inferior) e não serve para a sidebar web. Jonathan escolheu manter os frames da casca atual (ícone + texto com tokens). Pendência para o Mailton: peça de navegação lateral web no DS.
4. Montar uma vez e clonar (sem componente local).

5. Segundo print do Jonathan ("tudo que a navbar pode conter"), repassado pela sessão mãe: confirmou os 21 itens e acrescentou o selo Novo no Gerenciar WhatsApp. Aplicado nas 25 telas.

## 4 · Padrões aplicados
- Item: clone do item da casca (HORIZONTAL, 216×32, gap `spacing/gap-sm`, padding `spacing/inset-sm-plus` / `spacing/inset-sm`, texto `control/sm` em `text/secondary`). Ativo: fill `surface/brand-subtle`, `radius/control`, texto `action/link`, ícone Weight=Fill em `icon/brand` (ajuste pedido pelo Jonathan em 09/12, a partir da CX-05c; antes o ícone ativo ficava em `icon/default`).
- Ícones Phosphor Outline Bold do DS Chef (sets importados por chave): ForkKnife `9867c910…`, ChefHat (KDS) `b251d4bf…`, CurrencyCircleDollar `110e193f…`, ClockCounterClockwise `10fca229…`, Motorcycle `4f0f45a0…`, Ticket `aea6b430…`, Medal `49ba3c4c…`, Users `6735f5b3…`, Star `341fa005…`, Megaphone `9dfc9e5d…`, WhatsappLogo `f89953b9…`, Notebook (Fiado) `8940cb46…`, Briefcase (Administrativo) `5c2db4bf…`, Question `3cf34086…`, ChatText `5518b387…`, Link `d1c56fa4…`, X `2e649a82…`. Reaproveitados: Receipt, Storefront, BookOpen, SquaresFour, ChartLine, Wallet (agora Bold), Package, Gear. Mapa nome → id dos mains em `figma.root.getPluginData('sidebarIcons')`.
- Auditoria nos 1975 nós novos: 0 texto sem style, 0 paint SOLID sem variable, 0 padding/gap sem variable.

## 5 · Comparação com o print
- Bate: ordem, nomes, hierarquia (loja, status, lista, rodapé fixo com divisória, Dúvidas? destacado, selo Novo).
- Não bate (de propósito, proposta no DS): Inter, Phosphor e tokens no lugar de Material; nome da loja em sentence case (print em caixa alta); ícone do seletor de loja continua CaretDown (print usa seta dupla); Dúvidas? em `action/link` (print usa laranja; laranja seria `highlight`, que é merchandising).
- Logo continua no `Topo · mestre`, como na casca do DS.

## 6 · Pendências oferecidas e não feitas
- O cinza do `Status da loja` (`surface/background` sobre `surface/elevated`) quase não aparece: avaliar um tom mais escuro com o Mailton.
- Peça de navegação lateral web no DS Chef (Mailton).
- Ícones escolhidos para KDS (ChefHat), Fiado (Notebook) e Administrativo (Briefcase) são inferidos.
- Nas telas baixas (965 de altura) a lista corta em Avaliações, como a rolagem do Portal.

## 7 · Erros desta sessão (não repetir)
- Texto com reticências: definir `textAutoResize` antes de `textTruncation`/`maxLines`, senão o truncamento é desfeito.
- Lembrete: DS Chef não estava aberto no Bridge; as chaves dos ícones saíram do MCP oficial (`search_design_system`, só leitura).

## 8 · Commits e versões
- Versões nomeadas: "Multicaixas · sidebar no padrão do Portal de produção · antes · 09/12/2026" e "· depois ·"; depois "Multicaixas · sidebar · selo Novo no Gerenciar WhatsApp · 09/12/2026" e "Multicaixas · sidebar · ícone do item ativo em icon/brand · 09/12/2026".
