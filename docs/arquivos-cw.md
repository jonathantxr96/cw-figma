# Arquivos Figma do time CW

Inventário levantado pelo Desktop Bridge em 03/12/2026.

| Arquivo | fileKey | Uso |
|---|---|---|
| DS Chef · CW Design System | `9kpP0uFskxiEDYDX47I2wv` | Fonte da verdade de tokens e componentes. Só leitura (publish é do Mailton). |
| Portal CW · FY2026.2 | `W81jTjB5rlvo9CmQ7H4Akz` | DesignOps (guidelines, templates responsivos, Matriz CSD), iniciativas do Portal e CW Store. |
| Cardápio Digital · FY2026.2 | `QSWQtEeRH4uUNVayBMahWs` | Cardápio, App do Garçom, Tablet de mesa, alergênicos. Template de jornada: node `40008029:17957`. |
| Discovery - Multilojas (FigJam) | `G7gikZKEyr9aEz1VRen5P1` | Board de discovery de Multilojas: sections 01 síntese da pesquisa, 02 Matriz CSD, 02b affinity map, 03 roteiro, 03c benchmarking, 04 AS IS, 05 síntese da call com Fernanda (`25:464`), 06 blueprint da V1 (`26:620`, blueprint `26:622`). |

Links:
- https://www.figma.com/design/9kpP0uFskxiEDYDX47I2wv/DS-Chef---CW-Design-System
- https://www.figma.com/design/W81jTjB5rlvo9CmQ7H4Akz/Portal-CW---FY2026.2
- https://www.figma.com/design/QSWQtEeRH4uUNVayBMahWs/Cardápio-Digital---FY2026.2
- https://www.figma.com/board/G7gikZKEyr9aEz1VRen5P1/Discovery---Multilojas

## Bibliotecas de variables disponíveis (DS Chef)

`theme-restaurant`, `semantic`, `semantic-color`, `effect`, `identity`, `motion`. O arquivo Portal não tem variables nem styles locais: tudo vem da biblioteca.

## Portal CW · FY2026.2 · páginas

| id | Página | Frames no topo |
|---|---|---|
| `0:1` | 🏡 Cover | 2 |
| `40004027:51` | Templates | 3 |
| `40001003:153` | 📋 Índice & Guidelines | 2 |
| `40001003:161` | 📬 DEV (separador) | 0 |
| `40006129:1005` | ↳ [CW A.STORE] [Etiquetas] Redesign | 3 |
| `40006940:16181` | ↳ [CW A.STORE] Pagamentos | 4 |
| `40001003:158` | 📍 DESIGN (separador) | 0 |
| `40007847:16` | ↳ 🚧 WIP - Múltiplos caixas | 2 |
| `40008553:223744` | ↳ 🚧 WIP - Múltiplas lojas (fluxo MVP do franqueador, section `40008553:239165`, 09/12/2026) | 3 |
| `40008209:63618` | ↳ 🚧 WIP - App do Garçom (Portal) 2 | 2 |
| `40006893:29087` | ↳ 🚧 WIP 2.2 e 2.3 - CW STORE | 9 |
| `40001003:155` | 🔬 DISCOVERY (separador) | 0 |
| `40006156:12444` | ↳ [Flow] Jornada múltiplos caixas | 2 |
| `40008219:16` | ↳ [Flow] Jornada CW App Store 2 | 3 |
| `40007115:85634` | ↳ 🗄️ BACKUP - [CW A.STORE] Fluxo final Buyer e Seller · 24/09 | 6 |
| `40001003:166` | 🗄️ Playground | 37 |
| `40006670:59687` | ↳ ❌ DEPRECATED - CW STORE | 21 |
| `40008265:56337` | ↳ ❌ DEPRECATED - Múltiplos caixas | 6 |
| `40001003:162` | ↳ ❌ DEPRECATED - [CW.AP.Store] Redesign do fluxo completo até pagamento | 15 |

Sections READY_FOR_DEV (congeladas): `CW Store · 02 · App Etiquetas (ref.0)` na página `40001003:162`.

## Cardápio Digital · FY2026.2 · páginas

A levantar: abra o arquivo com o Desktop Bridge e rode `snippets/01-inventario.js`.

## Chaves de componentes do DS Chef

Registrar aqui cada chave de set/variante descoberta (nome · key · onde foi usada).

| Componente | Key do set | Observação |
|---|---|---|
| Card/Base | `5270c6c0030ffea08aa10604fbda09418fae7da4` | Variante `☰ Padding=Flush, ◇ State=Default` para tabela. Slots ⇄ Header, ⇄ Body, ⇄ Footer. Receita: DS node `3398:143854`. (Há um Card/Base antigo no Portal, key `d7850763…`, com variantes Interaction: não usar.) |
| Table 2/CardHeader | `48be9e3bbe7d62bbb22ad1464461955504398e59` | Title, Subtitle, Action 1/2 (Button aninhado) |
| Table 2/DataHeaderRow | `c39658fcbe079bfc16e8bfa3c87486e8f380c157` | Fill White/Gray; slot ⇄ Cells; desligar Show Selection |
| Table 2/HeaderCell | `d0a5dfafbacb19a8110c2082141efeda513c5709` | Type Text/Number |
| Table 2/HeaderCellSort | `fa5c147c8b9c905a22f8b28c6c1e69035b773cce` | Type × Mode (None/Asc/Desc) × State |
| Table 2/DataRow | `d321be9318edf49edb5587d8820203d16fec7f05` | Density 44/52 × State; slot ⇄ Cells; Show Divider (desligar na última) |
| Table 2/Cell | `d9f395e3fa6728294d687b0664ca4ef8dc54adc8` | Text, Text 2 Lines, Date, Currency (In/Out), Percent, Status, Action, Paid, More, Selection, Switch, Number. Padding horizontal `spacing/inset-sm` |
| Table 2/DataTotalRow | `141bddffa6b942c44b0e3d1407e6797a7ac14311` | Linha de total no fim do body |
| Table 2/Footer | `9c99b4405d90db3f757dcf391af967605f981993` | Total / Pagination |
| Table 2/Status | `b08be5c2035d92dc912c42d67fe5547a0c91d37b` | Neutral, Warning, Error, Brand |
| Table 2/Table | `4c7c0438c4bc789e4b22f4b40714df8528e3558a` | Tabela monolítica antiga; preferir a receita Card/Base + Table 2 |
| Button | `4534b81b50c4f20997de973b097aec990b3f672c` | |
| IconButton | `61dfbf66e24ef19752a6da3b5dd50a5b3c37c0a7` | |
| Switch | `7ee0fece2086e7607c31d9aee2ec3388be78c2ff` | |
