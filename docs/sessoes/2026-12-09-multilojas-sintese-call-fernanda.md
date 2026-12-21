# Sessão · Multilojas · síntese da call de refinamento com Fernanda (09/12/2026)

Sessão filha aberta pela passagem de sessão da conversa de Multicaixas. Pedido do Jonathan: "faz a sintese dessa call de refinamento com a fernanda de ontem sobre multilojas dentro desse file".
Quem continuar: carregar a skill `pdcw`, ler este arquivo inteiro e conferir no Figma se os nós abaixo ainda existem. O Figma é a verdade; este arquivo é o mapa.

## 1 · Onde
- Board FigJam **Discovery - Multilojas** · fileKey `G7gikZKEyr9aEz1VRen5P1` · página `Page 1`.
- Nova section `🟡 05 · Síntese · Refinamento com Fernanda (08/12/2026)` · id `25:464` · x 12336, y 0, 2048 × 1607 (era 2252 antes do ajuste enxuto) (à direita da section 04 `1:889`).
- Artefato de discovery: não segue as Regras 1, 3 e 5 de tela (board sem tokens, igual à section 01 `1:84`).

## 2 · Lógica do arquivo
Sections que já existiam (intocadas): `1:84` 01 Síntese da pesquisa · `1:544` 02 Matriz CSD · `2:973` 02b Affinity map · `1:678` 03 Roteiro da pesquisa · `4:1547` 03c Benchmarking · `1:889` 04 AS IS no Portal.

Dentro de `25:464`, frame `sintese · refinamento com fernanda` (`25:465`, auto-layout vertical, padding 64, gap 40), na ordem (versão enxuta, 09/12/2026):
| Bloco | Nó | id |
|---|---|---|
| Cabeçalho | `sintese-header` | `25:466` |
| Contexto e decisão (destaque lilás) | `card · contexto e decisao` | `25:470` |
| Linha 1 | `linha · escopo e lacunas` | `25:565` |
| Escopo da V1 (dentro / provavelmente fora) | `card · escopo da v1` | `25:566` |
| Lacunas em aberto | `card · lacunas em aberto` | `25:595` |
| Linha 2 | `linha · permissionamento e estoque` | `25:527` |
| Permissionamento e billing (duas colunas) | `card · permissionamento e billing` | `25:539` |
| Estoque multilojas (só o modelo levantado na call) | `card · estoque multilojas` | `25:528` |
| Linha 3 | `linha · proximos passos` | `25:609` |
| Próximos passos (lilás, numerado) | `card · proximos passos` | `25:610` |

101 nós dentro de `25:465`; section com 2048 × 1607.

### Ajuste "só o que é novo" (pedido do Jonathan, 09/12/2026)
"Muita coisa eu ja tinha documentado. Coloque só o que falta (que é o que defini na call com a Fernanda)."
Saiu, porque já estava nas sections 01 a 04 (removido; a versão completa está no histórico como `Síntese call Fernanda · depois · 09/12/2026`):
- `linha · pesquisa e benchmark` `25:474`, com `card · pesquisa com clientes` `25:475` (cardápio igual, juntar números e descoberta, planilha e IA, estoque por loja, campanhas, loja certa, domínio preso, preço por marca, suporte para redes: tudo em 01, 02 e 02b) e `card · benchmark` `25:515` (plataformas e conclusão "tela única é paridade" já em 03c).

Ficou: decisão da V1, escopo dentro e fora, permissionamento e billing, lacunas, próximos passos e o card de estoque, só com o modelo levantado na call (a matriz controla o CD e a saída vira entrada no estoque do franqueado), que não estava no board. O subtítulo do estoque e a linha `meta` do cabeçalho dizem isso.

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
- Versões do ajuste enxuto: `Síntese call Fernanda · enxuta · antes · 09/12/2026` e `· enxuta · depois ·`.
- Commits: af52ced (criação) e o do ajuste enxuto.

## 9 · Section 06 · Blueprint da V1 (pedido do Jonathan, 09/12/2026)
Pedido: "crie a section 6 com a jornada blueprint como que foi selecionado p/ v1".
Padrão: template oficial de jornada da skill `pdcw` (§5b, App do Garçom, `QSWQtEeRH4uUNVayBMahWs` node `40008029:17957`), lido pelo MCP oficial só para leitura porque o arquivo não estava aberto no Bridge. Anatomia, nomes de camada, cores de card, chips e conectores reproduzidos. Diferença: o board não tem Phosphor, então os ícones são glifos de texto (⌂ ▣ ⚙ $ ⚡ ☝).

Section `🟡 06 · Jornada · Blueprint da V1 de Multilojas (09/12/2026)` · id `26:620` · x 14624, y 0, 4478 × 1174 · frame `jornada · v1 multilojas` `26:621` (560 nós).
- `Blueprint · Painel do franqueador V1` `26:622`: `diagram-header` `26:623` (título, legenda Status e Parte, automático e ação humana, notas), `macro-stages` `26:648`, `flowchart-swimlanes` `26:668`.
- Raias: `swimlane · F · Franqueador` `26:669`, `swimlane · L · Loja (franqueado)` `26:793`, `swimlane · S · Sistema CW` `26:851`, `swimlane · B · Billing` `26:931`. 14 slots de 180.
- Fases: Entrada no painel (1-2) · Estabelecimentos (3-5) · Pedidos unificados (6-8) · Performance (9-10) · Faturas (11-12) · Visão da loja (13-14); `macro-divider` após os slots 2, 5, 8, 10 e 12.
- Passos: F1 `26:677`, F2 `26:692`, F3 `26:705`, F4 `26:722`, F5 `26:735` (DECISÃO), F6 `26:750`, F7 `26:765`, F8 `26:778`, L1 `26:811`, L2 `26:838`, S1 `26:861` (DECISÃO), S2 `26:880`, S3 `26:897`, S4 `26:918` (DECISÃO), B1 `26:947` (DECISÃO), B2 `26:970`, B3 `26:983` (DECISÃO).
- Conectores: `26:1010` 2 F→S ENTRADA NO PAINEL · `26:1018` 5 F→B PLANO OU MÓDULO ALTERADO · `26:1026` 6 L→S NOVO PEDIDO · `26:1034` 7 S→F PEDIDO NA TELA ÚNICA · `26:1042` 10 S→F RELATÓRIO DA REDE · `26:1050` 12 B→F FATURAS DA REDE · `26:1058` 14 F→L LOJA SELECIONADA.
- `Matriz · lacunas, regras e perguntas` `26:1066`: Regra que falta R1 a R3 (permissionamento real, valor exibido no billing, licença por loja), Pergunta P1 a P3 (plano ou módulo alterado, ações na tela única, prioridade do permissionamento), Dúvida D1 (alerta de loja fora da tela, Engenharia), Insight I1 a I3 (performance sem relatório novo, Visão geral estabelecimentos já existe, visibilidade por marca fora da V1).
- "Existe" só com fonte no board (section 04): L1, L2, B2. Tudo o que não foi definido na call está marcado "a validar com Produto".
- Versões: `Blueprint V1 Multilojas · antes · 09/12/2026` e `· depois ·`.

## 10 · Blueprint 1.1 · dúvidas respondidas na call com Fernanda (09/12/2026)
Pedido do Jonathan: "fiz uma call com a fernanda agora sobre os pontos em abertos da section 6 do figjam. tá no winspr flor. atualiza as duvidas e o fluxo que tinham. ja foram tiradas".
Fonte: Wispr Flow, "Licenças e Acessos por Franquia", 09/12/2026, 14h05 a 14h18 (única call do dia).

Respostas (vão para o `Arquivo · pendências respondidas` `30:485`, abaixo da Matriz, dentro de `coluna · matriz e arquivo` `30:484`; cada card ganhou o texto `resposta` e o selo cinza):
- R1 permissionamento real: V1 sem permissão por módulo; o franqueado vê tudo no Portal, menos faturamento.
- R2 valor exibido no billing: o franqueador tem um financeiro que gera e recebe pagamentos do franqueado, e o pagamento aparece no sistema do franqueado. No back-end, o franqueado é marcado como filho (proposta). O valor importa por causa da nota fiscal.
- R3 licença por loja: a licença é da unidade da franquia, não do funcionário; um registro por loja na lista de planos. Restringir funcionário a uma loja só com permissionamento.
- P1 plano ou módulo alterado: o franqueador escolhe o que mudar, sem o time de parcerias.
- P2 ações na tela única: age no pedido entrando no perfil da loja; não muda agora.
- P3 prioridade do permissionamento: precisa ser vista antes (combinado em 08/12).
- D1 alerta de loja fora da tela: vale para todas as lojas na tela única.

Entraram na Matriz (versão 1.1): P4 `30:499` preço e tamanho dos pacotes (20 ou 50 lojas, todas carregadas; valores citados 480 e 550; Comercial/Billing e Produto) e I4 `30:511` cenário de contratação adotado (franqueador compra uma licença por loja e atribui ao dono da franquia; o cenário só com contrato do franqueado fica de fora por ora). Contagens: Regra que falta 0 · Pergunta 1 · Dúvida 0 · Insight 4.

Blueprint (`26:622`, versão 1.1): os 5 cards DECISÃO viraram passos definidos, sem tracejado:
- S1 `26:861` Libera acesso pela licença.
- S4 `26:918` Franqueado vê tudo, menos faturamento.
- B1 `26:947` Aplica plano e módulos na loja (melhoria).
- B3 `26:983` Financeiro da matriz cobra o franqueado.
- F5 `26:735` Age no pedido pelo perfil da loja (existe).
Latência dos conectores 2 `26:1010`, 5 `26:1018`, 7 `26:1034` e 12 `26:1050` atualizada. Subtítulo e `nota-1` do cabeçalho dizem versão 1.1.
Pendência fora do board: na call, Jonathan ficou de mandar depois o item restante (o terceiro ponto) e um print para a Fernanda.
Versões: `Blueprint V1 Multilojas · call 09/12 · antes · 09/12/2026` e `· depois ·`.

## 11 · Variante dark kitchen (pedido do Jonathan, 10/12/2026)
Pedido: "cria a variante do blueprint para dark kitchen. ela mesmo me lembrou pra ver essa jornada também pra v1" (ela = Fernanda). Dark kitchen entra na V1, junto com franquia. Nada sobre dark kitchen nos docs nem nas calls de 08 e 09/12: tudo o que a variante afirmar além do blueprint 1.1 é hipótese e vai como "a validar com Produto".

Diferença de modelo: franquia = uma matriz e vários donos (franqueados). Dark kitchen = um operador, várias marcas (lojas) na mesma cozinha física, mesma equipe, mesmo estoque.

Análise (feita nesta sessão, a validar):
- Continua: pedidos unificados (F4, S2, L1), mais central ainda; performance (F6, S3) comparando marcas; estabelecimentos e plano e módulos (F1 a F3, B1) como gestão das marcas; visão da loja (F8, L2) para cardápio e horário de cada marca.
- Sai ou muda: S1 atribuir licença ao dono (não há franqueado; licença por loja pode seguir só como cobrança); B3 matriz cobra o franqueado (some); raia Loja deixa de ser outro ator (marca não é pessoa); S4 "vê tudo menos faturamento" vira permissão por função na mesma equipe (cozinha, atendimento, gerente); F5 agir pelo perfil da loja vira atrito (cozinha precisa aceitar e despachar direto na tela única).
- Falta: fila de produção por cozinha (itens iguais de marcas diferentes, KDS); estoque físico compartilhado (pausa por falta vale em todas as marcas); abrir, fechar e pausar marcas em lote; cardápio com itens compartilhados entre marcas (opcional).

## 12 · Section 07 · Variante dark kitchen no board (10/12/2026)
Pedido: criar a variante dark kitchen do blueprint V1 numa section 07 à direita da 06, com o mesmo template, para comparar lado a lado. A 06 (`26:620`, blueprint `26:622`) ficou intacta (conferido: x 14624, 4478 × 1381).
Execução: Desktop Bridge (`figma_execute` com `fileKey`). O `figma_capture_screenshot` do Bridge falhou ("Unable to establish connection"); as conferências por screenshot foram feitas pelo MCP oficial (`get_screenshot`, só leitura).

Section `🟡 07 · Jornada · Blueprint da V1 · variante dark kitchen (10/12/2026)` · id `41:464` · x 19342, y 0, 5018 × 1381 · frame `jornada · v1 dark kitchen` `41:465` (771 nós). Nasceu como clone da 06; o conteúdo foi refeito.
- `Blueprint · Painel do operador de dark kitchen V1` `41:466`: `diagram-header` `41:467` (título "variante", subtítulo pede comparar com a 06, notas dizem o que sai, muda e é novo), `macro-stages` `41:492`, `flowchart-swimlanes` `41:512`. 17 slots de 180 (a 06 tem 14).
- Raias: `O · Operador` `41:513`, `K · Cozinha e equipe` `41:637` (no lugar de Loja/franqueado: marca não é pessoa), `S · Sistema CW` `41:695`, `B · Billing` `41:775`. Cores e ícones das raias herdados da 06.
- Fases (as 6 da 06): Entrada no painel (1-2) · Marcas (estabelecimentos) (3-6) · Pedidos unificados (7-11) · Performance (12-13) · Faturas (14-15) · Visão da marca (16-17); `macro-divider` após 2, 6, 11, 13 e 15.
- Passos: O1 `41:1078` · O2 `41:1097` · O3 `41:1114` · O4 `41:1131` (DECISÃO, marcas em lote) · O5 `41:1150` (DECISÃO, itens compartilhados, opcional) · O6 `41:1171` · O7 `41:1196` · O8 `41:1215` · O9 `41:1232` · K1 `41:1278` (existe) · K2 `41:1299` (DECISÃO, age direto na tela única) · K3 `41:1318` (DECISÃO, item em falta) · K4 `41:1347` (existe) · S1 `41:1381` (DECISÃO, permissão por função) · S2 `41:1404` (DECISÃO) · S3 `41:1425` (pedidos unificados, alerta para todas as marcas) · S4 `41:1444` (DECISÃO, fila de produção e KDS) · S5 `41:1465` (DECISÃO, estoque compartilhado) · S6 `41:1484` · B1 `41:1532` · B2 `41:1567` (existe) · B3 `41:1584` (DECISÃO, licença por marca só como cobrança CW → operador).
- Card DECISÃO: tag amarela `tag · DECISÃO` ao lado do badge (o código fica para a Matriz citar), borda tracejada e chip "a validar com Produto". Chips com quebra de linha (largura 146).
- Conectores: `41:1621` 2 O→S ENTRADA NO PAINEL · `41:1628` 4 O→B PLANO OU MÓDULO ALTERADO · `41:1635` 5 O→S STATUS EM LOTE · `41:1642` 7 K→S NOVO PEDIDO · `41:1649` 8 S→O PEDIDO NA TELA ÚNICA · `41:1656` 10 S→K ITENS NA FILA · `41:1663` 11 K→S ITEM EM FALTA · `41:1670` 13 S→O RELATÓRIO POR MARCA · `41:1677` 15 B→O FATURAS DO OPERADOR · `41:1684` 17 O→K MARCA SELECIONADA (rótulo à esquerda da linha, para não sair da raia).
- `Matriz · lacunas, regras e perguntas` `41:904` (versão 1.0 da variante): Regra que falta R1 permissão por função `41:1705`, R2 estoque físico compartilhado `41:1719`, R3 ação direto na tela única `41:1735` · Pergunta P1 fila de produção na V1 `41:1749`, P2 marcas em lote `41:1765`, P3 licença por marca `41:1779`, P4 itens compartilhados `41:1795` · Dúvida D1 visibilidade por marca fora da V1 (08/12) × dark kitchen na V1 (10/12) `41:1809` · Insight I1 Fernanda pediu dark kitchen na V1 `41:1823`, I2 pedidos unificados mais centrais `41:1837`, I3 sai o franqueado `41:1851`, I4 marca não é pessoa `41:1865`.
- `Arquivo · comparação com a 06` `41:975`: nada respondido ainda; seis cards levam respostas da 06 e dizem como ficam aqui: saiu 06 S1 `41:1892` e 06 B3 `41:1905`; mudou 06 F5 `41:1918` e 06 S4 `41:1931`; vale igual 06 D1 `41:1944` e 06 P1 `41:1957`.
- Versões: `Blueprint dark kitchen · antes · 10/12/2026` e `· depois ·`.
- Hipóteses desta variante (nada sobre dark kitchen nas calls de 08 e 09/12): todos os cards DECISÃO e as pendências R, P e D acima. Validar com a Fernanda.

## 13 · Correção do Jonathan: estabelecimentos só pelo Comercial CW (14/12/2026)
Fala do Jonathan: "O operador não consegue adicionar nem remover estabelecimentos. Quem faz isso é o time Comercial CW. Então, eu como lojista, ao querer adicionar uma nova loja, tenho que ligar na CW, contratar um novo plano, o time comercial adiciona o estabelecimento e aí eu visualizo no meu login de lojista. Logo, a blueprint tem que ser atualizada pra essa nova linha. Toda a jornada de multilojas (visualizar todos os pedidos de todas as lojas e tal) tem que ser feita levando em conta que o lojista vai ver tudo na conta dele (já com o plano contratado e o sistema configurado pela CW)."

Regra nova (vale para a 06 franquia e a 07 dark kitchen):
1. Adicionar ou remover estabelecimento não é self-service: o lojista liga na CW, contrata o plano, o Comercial CW cadastra a loja e configura o sistema.
2. A loja aparece pronta na conta do lojista (o login que ele já tem). Toda a jornada multilojas (pedidos unificados, desempenho, faturas, visão da loja) parte desse estado: plano contratado e sistema configurado pela CW.
3. Ator novo na jornada: Comercial CW (raia própria ou dentro de Billing, a decidir pelo template).

Conflitos com o que estava decidido (registrar na Matriz, não resolver sozinho):
- 06 B1 / P1 (09/12): "franqueador muda plano e módulos sem o time de parcerias". A nova regra diz que plano é contratado com o Comercial. Dúvida: mudança de plano ou módulo de loja existente continua self-service?
- 06 S1 / I4 / ML-02: "franqueador compra licença por loja e atribui ao dono da franquia". Com a loja criada pelo Comercial, a compra da licença sai do painel; resta saber se a atribuição do acesso ao dono da franquia também é feita pela CW.
- 07 O3 a O5 (marcas, status em lote, itens compartilhados) e B3 (licença por marca): revisar com a mesma lógica.
- Portal (`W81jTjB5rlvo9CmQ7H4Akz`, section `40008553:239165`): ML-01, ML-02 e ML-03 assumem self-service. Fora desta correção; follow-up se o Jonathan pedir.

## 14 · Blueprints 06 (v1.2) e 07 (v1.1) com a regra do Comercial CW (14/12/2026)
Execução: Desktop Bridge (`figma_execute` com `fileKey`). No início o Bridge desta sessão ficou sem plugin (porta ocupada por outras sessões) e a leitura inicial foi pelo MCP oficial, só leitura; tudo o que foi escrito passou pelo Bridge, depois que o Jonathan reabriu o plugin. Screenshots pelo `figma_capture_screenshot` do Bridge.
Versões: `Blueprints Multilojas · Comercial CW · antes · 14/12/2026` e `· depois ·`.

Igual nas duas:
- Fase nova `fase · CONTRATAÇÃO COM A CW` (2 slots) antes de Entrada no painel. Todas as raias ganharam `slot-1` e `slot-2` no início; slots, `macro-divider · apos slot N` e `connect · N` renomeados com +2 e deslocados 360. Divisor novo após o slot 2; divisores com 994 de altura.
- Raia nova `swimlane · C · Comercial CW` (azul 77,163,230, ícone ☎), abaixo de Billing: raia própria em vez de entrar em Billing, porque Comercial é quem contrata e cadastra, e Billing segue sendo assinatura e faturas.
- Passos novos (status "existe", fonte: fala do Jonathan de 14/12): F0/O0 "Liga na CW e contrata o plano" · C1 "Contrata o plano da loja (marca) nova" · C2 "Cadastra a loja (marca) e configura".
- Conectores novos: `connect · 1 · →C · CONTRATAÇÃO DO PLANO` (ação humana, por telefone) e `connect · 2 · C→ · LOJA/MARCA PRONTA NA CONTA` (automático, aparece no login que o lojista já tem).
- F1/O1 e F2/O2: descrição diz que as lojas (marcas) já chegam prontas, cadastradas pelo Comercial CW.
- Card "a validar": borda tracejada e chip `a validar com Produto` no lugar de `V1`.

Section 06 (`26:620`, agora 4838 × 1433), versão 1.2:
- Fase `48:652` · raia C `48:671` · F0 `48:752` · C1 `48:765` · C2 `48:778` · conectores `48:791` (1 F→C) e `48:798` (2 C→F) · divisor `48:750`.
- A validar: F3 `26:705` "Vê plano e módulos das lojas" (D2) · B1 `26:947` (D2) · S1 `26:861` "Libera acesso do dono da loja" (D3) · latência do conector `26:1018` (agora 7).
- Matriz `26:1066`: D2 `48:811` (F3 · B1 · C1, mudar plano de loja existente continua pelo painel?) · D3 `48:823` (S1 · C2 · I4, quem atribui o acesso ao dono da franquia?) · I5 `48:835` (loja nova só pelo Comercial CW). Texto "vazio" da Dúvida `30:498` oculto. Contagens: Regra 0 · Pergunta 1 · Dúvida 2 · Insight 4.
- Arquivo `30:485`: I4 `30:511` saiu da Matriz como substituída (resposta `48:845`); P1 `26:1111` ganhou `revisao` `48:846` (em revisão, ver D2). Título e subtítulo atualizados.
- Cabeçalho `26:623`: subtítulo e `nota-1` com a versão 1.2.

Section 07 (`41:464`, movida para x 19702 para não encostar na 06, agora 5378 × 1524), versão 1.1:
- Fase `48:464` · raia C `48:483` · O0 `48:572` · C1 `48:585` · C2 `48:598` · conectores `48:611` (1 O→C) e `48:618` (2 C→O) · divisor `48:570`.
- A validar (D2): O3 `41:1114` "Vê plano e módulos das marcas" · B1 `41:1532` · latência do conector `41:1628` (agora 6).
- Revisados sem mudar o status: O4 `41:1131` e O5 `41:1150` (só marcas já cadastradas pela CW; não cria nem remove marca) · B3 `41:1584` (cada marca entra por plano contratado com o Comercial; cobrança CW → operador por marca; segue DECISÃO).
- Matriz `41:904`: D2 `48:629` (O3 · B1 · C1) · I5 `48:641`. Contagens: Regra 3 · Pergunta 4 · Dúvida 2 · Insight 5.
- Arquivo `41:975`: card 06 P1 `41:1957` ganhou `revisao` `48:651`; subtítulo atualizado.
- Cabeçalho `41:467`: subtítulo e `nota-1` com a versão 1.1.

Para validar com a Fernanda: D2 (06 e 07) e D3 (06). Nada decidido nesta sessão.
Pendência fora do escopo: telas do Portal ML-01, ML-02 e ML-03 (`W81jTjB5rlvo9CmQ7H4Akz`, section `40008553:239165`) ainda assumem que o lojista adiciona loja sozinho.

## 15 · Blueprints 06 e 07 apagados pelo Jonathan; jornada atual (14/12/2026)
Fala do Jonathan: "As blueprints estavam erradas, por isso eu apaguei." Conferido no board em 14/12: as sections 06 (`26:620`) e 07 (`41:464`) não existem mais; ficam só as sections 01 a 05. As seções 9 a 14 deste doc descrevem nós que não existem mais (histórico; a versão `Blueprints Multilojas · Comercial CW · depois · 14/12/2026` no histórico do board guarda o último estado).

Jornada atual (as-is), nas palavras do Jonathan:
1. O cliente liga e adquire as licenças: 1 ou N, com N = número de filiais que ele quer.
2. O time de **Implantação CW** (não "Comercial CW", como estava na seção 13) faz a configuração inicial de cada estabelecimento, atrelado ao e-mail do dono.
3. A partir daí, cada estabelecimento é uma instância dentro do login do dono. Para ver a operação de outra loja, ele precisa trocar de instância.

Ainda não confirmado: o que o Jonathan quer construir no lugar das sections 06 e 07 (só esse as-is, ou o as-is mais a V1 proposta a partir dele) e se franquia e dark kitchen continuam separados.

## 16 · Section 06 nova · blueprint as-is (14/12/2026)
Pedido do Jonathan: "Só o as-is" (no lugar dos blueprints apagados, sem proposta). Execução pelo Desktop Bridge, montado do zero com a anatomia do template §5b (o blueprint antigo, que servia de base, foi apagado). Versões: `Blueprint as-is Multilojas · antes · 14/12/2026` e `· depois ·`.

Section `🟡 06 · Jornada · Blueprint as-is de Multilojas (14/12/2026)` · id `55:847` · x 14624, y 0, 4116 × 1149 · frame `jornada · as-is multilojas` `55:848`.
- `Blueprint · Dono com várias lojas hoje (AS IS)` `55:849`: `diagram-header` (legenda com Status "existe" e Fonte: Jonathan 14/12, Central, sandbox, relato), `macro-stages`, `flowchart-swimlanes` `55:895`.
- Raias: `D · Dono da conta` `55:896` · `I · Implantação CW` `55:930` · `S · Sistema CW` `55:964` · `B · Billing` `55:998`. 12 slots de 180.
- Fases: Contratação (1) · Implantação CW (2-3) · Acesso à conta (4-5) · Operação do dia (6-8) · Gestão da rede (9-11) · Venda (12); divisores após 1, 3, 5, 8 e 11.
- Passos: D1 `55:904` compra 1 ou N licenças por telefone · B1 `55:1006` · I1 `55:940` configura cada loja com o e-mail do dono · I2 `55:942` (Alternativo: suporte ativa multiestabelecimentos) · S1 `55:976` uma instância por loja · D2 `55:910` · D3 `55:912` · S2 `55:982` · D4 `55:916` · D5 `55:918` troca de instância · S3 `55:986` (A confirmar: loja fora da tela não sinaliza, 2 relatos) · D6 `55:920` · D7 `55:922` · B2 `55:1024` · D8 `55:924` · D9 `55:926` (Alternativo: link multilojas).
- Conectores: `55:1214` 1 D→B LICENÇAS COMPRADAS · `55:1221` 2 D→I CONFIGURAÇÃO INICIAL · `55:1228` 3 I→S LOJA CONFIGURADA · `55:1235` 6 S→D NOVO PEDIDO · `55:1242` 8 D→S TROCA DE INSTÂNCIA · `55:1249` 10 B→D FATURAS DAS LOJAS.
- `Matriz · lacunas, regras e perguntas` `55:1266`: Regra 0 · Pergunta P1 `55:1278` (quem vende as licenças), P2 `55:1288` (quem ativa multiestabelecimentos), P3 `55:1300` (o que entra na configuração inicial e prazo) · Dúvida D1 `55:1313` (loja fora da tela para de receber?), D2 `55:1323` (pedidos de várias lojas na mesma tela) · Insight I1 `55:1336` (trocar de instância é a dor central), I2 `55:1346` (loja nova não é self-service), I3 `55:1356` (visão da rede já existe fora dos pedidos).
- Fontes: fala do Jonathan de 14/12 e section 04. Nada de proposta. "Implantação CW" é o nome usado pelo Jonathan; quem vende a licença ficou como P1.

## 17 · As-is 1.1 · usuários veem todas as lojas; restringir pede licença (14/12/2026)
Fala do Jonathan: "eu, como lojista e dono de multilojas, quando crio usuários, eles podem ver todos os meus estabelecimentos. Caso contrário, tem que ligar no comercial, solicitar outra licença só p/ o estabelecimento que eu quero que o fulano veja."
Versões: `Blueprint as-is Multilojas · usuários e licença · antes · 14/12/2026` e `· depois ·`.
- Slot novo 12 na fase Gestão da rede (agora 4 slots, 9 a 12); Venda passou para o slot 13; divisor `apos slot 12` (era 11). 13 slots.
- D10 `55:1374` (Alternativo) "Liga no Comercial para restringir um usuário" · B3 `55:1389` (Alternativo) "Cobra a licença extra" · conector `55:1404` 12 D→B LICENÇA PARA RESTRINGIR ACESSO.
- D8 `55:924`: usuário criado pelo dono vê todos os estabelecimentos (fonte Jonathan 14/12, no lugar de sandbox). D1 `55:904` e conector 1 `55:1214`: a compra é com o Comercial.
- Matriz `55:1266` (versão 1.1): P1 ganhou resposta parcial `55:1411` (quem vende é o Comercial; faltam o caminho até a Implantação e o preço) · D3 `55:1412` (sandbox de 30/11 diz "lojas marcadas no usuário"; Jonathan diz que vê todas: conferir no sandbox) · I4 `55:1426` (restringir acesso custa uma licença). Contagens: Regra 0 · Pergunta 3 · Dúvida 3 · Insight 4.
- Section `55:847` agora 4296 × 1164.

## 18 · As-is 1.2 · o dono escolhe as lojas de cada usuário (14/12/2026)
Fala do Jonathan: "Ah é vdd... Cada usuário cadastrado, eu como lojista consigo setar quais estabelecimentos a pessoa vai acessar." O sandbox de 30/11 estava certo; o caminho de licença extra para restringir (seção 17) não existe.
Versões: `Blueprint as-is Multilojas · lojas por usuário · antes · 14/12/2026` e `· depois ·`.
- D8 `55:924`: ao cadastrar cada usuário, o dono escolhe quais estabelecimentos ele acessa (fonte sandbox).
- Blueprint voltou a 12 slots: Gestão da rede 9 a 11, Venda 12 (D9), divisor `apos slot 11`.
- Frame novo `coluna · matriz e arquivo` `55:1440` com a Matriz e `Arquivo · respondidas e substituídas (não apagar)` `55:1441`:
  - D3 `55:1412` respondida (resposta `55:1446`) · I4 `55:1426` substituída (`55:1447`);
  - `passos substituídos · versão 1.1` `55:1448`: `❌ DEPRECATED - step-D10` `55:1374`, `❌ DEPRECATED - step-B3` `55:1389` e `❌ DEPRECATED - connect · 12` `55:1404` (oculto).
- Matriz (versão 1.2): Regra 0 · Pergunta 3 (P1 com resposta parcial: quem vende é o Comercial) · Dúvida 2 · Insight 3.
- Section `55:847` agora 4116 × 1412.

## 19 · Section 07 nova · blueprint da proposta V1, a partir do as-is (14/12/2026)
Pedido do Jonathan: "monta a blueprint 7, sendo esse fluxo proposto mas tendo base o que ja existe (como é a contrataçao...)". Base: conversa de 14/12 nesta sessão (tela única é a dor de 54%; benchmark 03c; um seletor só, o da barra lateral, com "Todas as lojas"; ação no pedido vale na loja do pedido; telas de uma loja pedem para escolher a loja). Versões: `Blueprint proposta V1 Multilojas · antes · 14/12/2026` e `· depois ·`. Observado antes de escrever: a section 06 mudou à mão (x 14576, 4212 de largura); não foi tocada.

Section `🟡 07 · Jornada · Blueprint da proposta V1 de Multilojas (14/12/2026)` · id `57:1449` · x 19028, y 0, 4656 × 1164 · frame `jornada · proposta v1 multilojas` `57:1450`.
- `Blueprint · Dono com várias lojas · proposta V1 (TO BE)` `57:1451`; raias `D · Dono ou usuário com várias lojas` `57:1501`, `I · Implantação CW` `57:1539`, `S · Sistema CW` `57:1577`, `B · Billing` `57:1615`; 15 slots.
- Fases: Contratação (1) · Implantação CW (2-3) · Acesso à conta (4-5) · Pedidos de todas as lojas (6-10) · Telas de uma loja (11) · Gestão da rede (12-14) · Venda (15).
- Passos (existe = as-is da 06): D1 `57:1509`, B1 `57:1623`, I1 `57:1549`, S1 `57:1589`, D2 `57:1515`, D8 `57:1529`, D10 `57:1533`, B2 `57:1647`, D11 `57:1535`, D12 `57:1537` (Alternativo) · novos: S2 `57:1591` "Todas as lojas" no seletor, D3 `57:1517`, S3 `57:1595` junta pedidos com alerta de todas, D4 `57:1521` colunas por status com a loja como etiqueta, S4 `57:1599` ação na loja do pedido, S5 `57:1605` pede para escolher a loja · melhorias: D7 `57:1527` pedido manual escolhendo a loja, D9 `57:1531` desempenho com Todas as lojas · DECISÃO: I2 `57:1551` multiestabelecimentos ativo na implantação, D5 `57:1523` status direto na tela geral, D6 `57:1525` edição no drawer.
- Conectores: `57:1892` 1 D→B · `57:1899` 2 D→I · `57:1906` 3 I→S · `57:1913` 6 S→D NOVO PEDIDO · `57:1920` 8 D→S AÇÃO NO PEDIDO · `57:1927` 11 D→S TELA DE UMA LOJA · `57:1934` 13 B→D.
- `Matriz · lacunas, regras e perguntas` `57:1953`: R1 `57:1961` status na tela geral (conflita com a decisão de 09/12: agir pelo perfil da loja) · R2 `57:1971` edição de pedido de outra loja · R3 `57:1983` estado "Escolha uma loja" · P1 `57:1998` limite de lojas em tempo real · P2 `57:2008` multiestabelecimentos na implantação · P3 `57:2020` pedido manual · D1 `57:2033` seletor na barra × por tela (testar nas entrevistas) · I1 `57:2048` a I4 `57:2078`.
- A validar: Fernanda (R1, R2, P2, P3), Lessa (P1, R2), Mailton (R3, D1).

## 20 · Call com a Rayra (15/12/2026) e o que muda na section 07
Fonte: Wispr Flow, "Multilojas", 15/12/2026, 14h30 a 15h, Jonathan e Rayra Silva (transcrição lida inteira).

Decisões da call:
- Foco exclusivo na **Gestão unificada de pedidos** (pedidos e operação). Próximo tema: Gestão unificada de cardápio e ações em massa. Depois: juntar números (relatórios). Estoque e CMV bem depois.
- Problema: quem tem várias lojas ou marcas não vê os pedidos de todas numa tela; trocar de loja deixa a outra sem sinalizar. Caso que puxa: várias marcas na mesma cozinha.
- Permissionamento e viabilidade técnica fora do desenho: mostrar problema e experiência; Lessa valida. Instância macro (multimarca) sobre micro pode cair.
- "Ver todas" fica fora da instância de uma loja (não é filtro dentro da loja 2). No gestor de pedidos, todas por padrão, com filtro por loja ou marca. Forma técnica em aberto.
- Ações na visão geral, sem trocar de instância: mudar status (já existe hoje), editar pedido, incluir ou excluir item, criar pedido manual escolhendo a loja. Jonathan e Rayra preferem assim.
- Proposta não fechada: 3 ou 4 lojas ou marcas visíveis por vez (maioria da pesquisa tem 2 ou 3).
- Persona a definir no PRD: gerente da loja (opera) × gestor (visão geral).
- Link multilojas: a investigar (link agregador × link direto por marca).
- Próximos passos: Jonathan valida o problema com cliente em 16/12, escreve o PRD (modelo da Rayra), ajusta o fluxo e revisa com a Rayra.

Pedido do Jonathan (15/12): "Atualizar agora" a section 07 com o que a call fechou, sem esperar o PRD. Mudanças pedidas na 07 (`57:1449`):
1. D5 `57:1523` e D6 `57:1525` saem de DECISÃO para definidos (fonte: call Rayra 15/12); D6 ganha incluir ou excluir item. D7 `57:1527` confirmado.
2. R1 `57:1961` e R2 `57:1971` vão para o Arquivo com a resposta da call (direção: agir na visão geral; confirmação técnica com o Lessa segue).
3. D1 `57:2033` ganha resposta parcial: "ver todas" fora da instância da loja, gestor abre com todas e filtra por loja; forma técnica em aberto. P1 `57:1998` ganha a proposta de 3 ou 4 por vez.
4. S2 `57:1591` e I2 `57:1551`: marcar como hipótese técnica (a validar com Engenharia).
5. Fora do recorte atual, sem apagar: D9 `57:1531` e B2 `57:1647` (tema juntar números), D12 `57:1537` (link multilojas, a investigar). Marcar como "próximo tema" ou equivalente no template.
6. Insights novos: foco só em Gestão unificada de pedidos (Rayra 15/12); caso principal é várias marcas na mesma cozinha; persona sai do PRD.
7. Cabeçalho com versão 1.1 e nota da call de 15/12.

## 21 · Section 07 v1.1 · call com a Rayra aplicada (15/12/2026)
Pedido do Jonathan, repassado pela sessão Multilojas: aplicar as 7 mudanças da seção 20 sem esperar o PRD. Execução pelo Desktop Bridge (na primeira tentativa o plugin estava desconectado; seguiu depois do "continue"). Versões: `Blueprint proposta V1 Multilojas · call Rayra 15/12 · antes · 15/12/2026` e `· depois ·`. A section 07 estava em x 19040, y 128 (movida à mão); posição mantida. KDS com cozinha compartilhada não entrou (sem resposta do Jonathan).

1. D5 `57:1523` e D6 `57:1525`: sem tag DECISÃO, sem tracejado, chip `V1`. D6: "Edita, inclui ou exclui item no drawer, no contexto da loja do pedido, sem trocar de instância". D7 `57:1527` com "confirmado na call de 15/12". Latência do conector 8 `57:1920`: "vale na loja do pedido, sem trocar de instância (call 15/12)".
2. Frame novo `coluna · matriz e arquivo` `74:470` com a Matriz e `Arquivo · pendências respondidas (não apagar)` `74:471`: R1 `57:1961` (resposta `74:476`) e R2 `57:1971` (resposta `74:477`), badge cinza.
3. Resposta parcial em D1 `57:2033` (`74:478`: ver todas fora da instância, gestor abre com todas e filtra por loja ou marca; forma técnica em aberto) e P1 `57:1998` (`74:479`: 3 ou 4 lojas ou marcas por vez, não fechado).
4. S2 `57:1591` e I2 `57:1551`: tag `Hipótese técnica` (azul claro), tracejado, chip `a validar com Engenharia`. S2 ganhou a descrição da call.
5. D9 `57:1531`, B2 `57:1647`, D12 `57:1537`: tag `Próximo tema`, tracejado, chip `próximo tema`, opacidade 55%. Conector 13 `57:1934` com 55% e latência "próximo tema: juntar números". Nada apagado.
6. Insights: I5 `74:480` foco só na Gestão unificada de pedidos · I6 `74:494` caso principal é várias marcas na mesma cozinha · I7 `74:508` persona sai do PRD. Contagens: Regra 1 (R3) · Pergunta 3 · Dúvida 1 · Insight 7.
7. Cabeçalho `57:1451`: subtítulo com a versão 1.1 (15/12) e `nota-1` explicando Hipótese técnica e Próximo tema; legenda ganhou os chips `a validar com Engenharia` e `próximo tema`. Subtítulo da Matriz com a versão 1.1.
Section `57:1449` agora 4656 × 1658.

## 22 · PRD da Gestão unificada de pedidos no Google Docs (16/12/2026)
Pedido do Jonathan, repassado pela sessão Multilojas: escrever o PRD da Gestão unificada de pedidos, com a primeira persona (operação de várias marcas na mesma cozinha).
- Doc: [PRD - Multilojas](https://docs.google.com/document/d/1GxJXO966JoszOfcJ02ctCW7jGruSLpm6inT0jVmxhrg/edit). O link passado como "modelo da Rayra" era esse doc, criado pelo Jonathan em 16/12 com uma lista de temas de roadmap e sem seções de PRD. Resposta do Jonathan: "Escrever nesse doc", sem cópia. O título do doc não mudou.
- Estrutura escrita acima da lista: Resumo · Contexto · Problema · Persona (principal: quem opera várias marcas na mesma cozinha; futura: gestor de rede ou franquia) · Jornada (as-is e to-be) · Objetivos · Requisitos (RF1 a RF9 e de experiência) · Fora de escopo e próximos temas · Métricas (tudo "a definir com Produto") · Riscos, dúvidas e dependências · Validação com cliente (16/12), para o Jonathan preencher · Próximos passos · Referências · Roadmap de Multilojas (contexto), com a lista original intacta.
- Dados usados (board, section 01 e 02b): 101 respostas; 54% "acompanhar os pedidos de várias lojas" (56% com 2 lojas, 53% com 3 ou mais); 15 pessoas nos relatos; 46% marcas na mesma cozinha, 37% mesma marca em várias unidades, 5% franquias; lojas: 46% com 2, 40% com 3 a 5, 13% com 6 ou mais; planilha 44%, ERP 36%, WhatsApp 26%. Benchmark (03c): iFood e Takeat têm tela única; 99Food, Saipos e Brendi em parte; CW não.
- Atenção: o resumo da call de 08/12 no Wispr diz "cardápio igual entre lojas (54%)"; o board mostra que os 54% são de acompanhar pedidos e que cardápio é 44%. O PRD segue o board.
- Fontes lidas: Wispr Flow, transcrições inteiras de "Multilojas" (15/12, Rayra) e "[Disc] Multilojas" (08/12, Fernanda); board FigJam sections 01, 02b e 03c pelo MCP oficial (Bridge desconectado nessa hora) e 06 e 07 pelo Desktop Bridge depois que ele voltou; seções 15 a 21 deste doc.
- Anonimização: nenhuma rede, marca ou pessoa de cliente no PRD (exemplo: "uma rede de dark kitchen multimarca com três marcas").
- Compartilhamento não mudou; o doc não foi enviado a ninguém.
- Ajuste do Jonathan (16/12): logo da CW no cabeçalho padrão do doc (header `kix.vqyvmpwj957`, imagem `kix.5jq2ysol3g9j`, 62 × 40 pt), que se repete em todas as páginas; sem cabeçalho diferente na primeira página. Imagem pela URL pública do site da CW (`cardapioweb.com/wp-content/uploads/2024/01/Logo-Cardapio-Web.png`, a mesma enviada pelo Jonathan). O sumário lateral do Docs lê os títulos: Título 1 no nome do PRD, Título 2 nas seções e Título 3 nas subseções e nos temas do roadmap; nada foi inserido no corpo.

## 23 · Frill e BeeFood no benchmark 03c (16/12/2026)

- Frill (board Ideias de recursos, ~25 termos de busca, 23 ideias lidas): 3 ideias sustentam a Gestão unificada de pedidos (Integração de uma unidade com as outras, 2 votos; dark kitchen, 1; Nome do estabelecimento na via da cozinha, 4, em desenvolvimento). 4 pedem o mesmo em entregas, app do motoboy e KDS. As mais votadas são de cardápio em várias lojas (4) e fidelidade integrada (5). Jonathan decidiu não levar essas evidências para o PRD.
- A ideia "dark kitchen" cita a BeeFood. Página lida: beefood.com.br/sistema-dark-kitchen (com as perguntas frequentes).
- Section 03c (`4:1547`): coluna `coluna · BeeFood` e 7 `célula · BeeFood` entre Brendi e "Cardápio Web hoje" (clones das células da Brendi, com selo de situação trocado). Situação: pedidos numa tela Tem, acesso por loja Não documentado, cardápio central Tem, números Tem, estoque/caixa Parcial, marcas e CNPJs Tem, cliente na loja certa Parcial. Subtítulo, fonte e card de limites citam a BeeFood. Frame e section com 2892 de largura; nada ao lado foi afetado.
- Cards de leitura ("O que se repete", "O que isso sugere") não mudaram.
- Versões nomeadas: "03c benchmark · coluna BeeFood · antes/depois · 16/12/2026".
- Delivery Menu (pedido do Jonathan, 16/12): é operador, não sistema (marca que deu origem ao grupo Menu Brands, Fortaleza), então entrou como card de case (`82:508`, "card · case Delivery Menu (Menu Brands)") entre a tabela e a leitura, não como coluna. Conteúdo: dark kitchen multimarcas desde 2017, 10 marcas numa central integrada, cerca de mil entregas por dia, se vê como "operador logístico", iFood como canal principal, lojas físicas que fazem o delivery das outras marcas. Fontes: menubrands.com.br/empresa e entrevista do CEO no site do grupo. Não se sabe qual sistema usam nem se são clientes da CW. Versões nomeadas "03c benchmark · case Delivery Menu · antes/depois".

**Portal de Redes do iFood no 03c (16/12/2026).** Jonathan viu o botão "Abrir Portal de Redes" ao lado de "Trocar loja" no status da loja do iFood. Fonte: blog-parceiros.ifood.com.br/portal-de-redes (20/02/2024, atualizado 08/07/2025). É painel de desempenho e gestão da rede (por loja, estado, cidade, próprias × franquias; relatório de cardápio; até 4 perfis personalizados), não junta pedidos nem edita cardápio. Alterados na coluna iFood: texto da célula Números `4:1671`, texto da célula Cardápio central `4:1643` (status mantido Não documentado) e Fonte `4:1552`. Linhas `4:1664` (219) e `4:1636` (175) com células reajustadas à maior altura; section `4:1547` redimensionada para 2892 × 2611, sem sobreposição com vizinhos.

**Call Royal Parma (16/12/2026, Wispr Flow) respondida no roteiro.** Doc 1eyLj3vdiu2rf-vyxci7N7wFAiDoby_kYSb01DVNWDCU: parágrafo "Respostas:" abaixo do objetivo e um "Resposta:" recuado sob cada pergunta (24 inserções). Entrevistado: Eduardo Silvestre (suporte de plataformas, ECD Foods), com Sérgio Vieira (CW). A transcrição troca os rótulos de quem fala; atribuição feita pelo conteúdo. Pontos para Multilojas: matriz já vê ao vivo loja a loja num sistema próprio sobre o CChef (preparo, despacho, faturamento, semáforo, alerta de pedido >10 min); franqueado não tem essa visão e a rede planeja levá-la ao KDS (convenção 25/01/2027); ~70% dos operadores plug and play têm outra operação em outro sistema; dores citadas são pagamento (Tuna, alerta de golpe no Pix) e iFood, não multilojas na CW. Não perguntados: dia de ontem, franqueado com várias lojas perdendo pedido, organização da cozinha compartilhada, contratação de loja nova, conceito, contato com franqueado.

**Ata da call Royal Parma (17/12/2026).** Doc 1N2qMpYnQ6L2xBsGnsaAQAJU3whoX4QXAwuHbqlVFV3Y ("Ata de Reunião - Royal Parma : Meet com Produto"), que era cópia do roteiro com respostas, teve o conteúdo trocado pela ata (versão anterior no histórico do doc; roteiro original segue em 1eyLj...). Seções: cabeçalho (data, participantes, objetivo, fonte), Resumo, A rede, Como a matriz acompanha as lojas, Velocidade e logística, Pagamentos e suporte, Marketplaces, Convenção de 25/01/2027, Encaminhamentos, Pontos não tratados. Fonte: transcrição e resumo do Wispr Flow colados pelo Jonathan.

- Call Royal Parma no FigJam (pedido do Jonathan, 17/12, "Incluir tudo"). Nova section `🟡 05b · Síntese · Call com a Royal Parma (16/12/2026)` `96:464` (clone da 05, x 12336, y 1800, 2048 × 1639; frame `96:465`): leitura principal, a rede e a visão da matriz, perguntas que ficaram, KDS e convenção de 25/01/2027, fora do escopo (pagamento e iFood) e encaminhamentos. Matriz da 06 (v1.3): I5 `96:579` "Rede grande acompanha fora da CW" (ref D6 · D4; virou I5 porque já houve um I4 substituído). Não entrou passo novo na raia do dono, porque não há slot livre perto do D6 e um slot novo desalinharia todas as raias. Matriz da 07 (v1.2): P4 `96:589` painel da rede como referência, P5 `96:599` KDS da cozinha compartilhada na V1, D2 `96:609` a franqueadora quer a visão dentro da CW?, I8 `96:622` plug and play com dois sistemas (reforça I6). A variante dark kitchen (`41:464`) não existe mais no board, então a evidência dos 70% foi para o I8 da 07. Sections 06 e 07 redimensionadas (4212 × 1600 e 4656 × 1791). Versões "Call Royal Parma no board · antes/depois · 17/12/2026".

- Section de resumo (pedido do Jonathan, 17/12: "crie section nova, sem mexer na que tinha, com o resumo do que já sabemos e descobrimos até agora (rayra + call de ontem). personas etc"). `🟡 08 · O que já sabemos · Multilojas (17/12/2026)` `97:632` (clone do visual da 05b, x 23936, y 128, 2048 × 1800; frame `97:633`), à direita da 07. Cards: leitura principal, problema e escopo da V1 (Rayra 15/12 e PRD), números da pesquisa, personas (principal: opera várias marcas na mesma cozinha; dono com a mesma marca em várias unidades; franqueado com mais de uma loja; franqueadora ou matriz de rede, futura), perguntas em aberto (6), próximos passos (3) e benchmark. Só a principal é decisão (PRD); as outras personas estão como hipótese. Nenhuma section existente foi alterada.

- Sínteses unificadas (pedido do Jonathan, 17/12: "unifique e reduza a redundância"). A 08 `97:632` virou a síntese única do quadro ("🟡 08 · Síntese · O que já sabemos sobre Multilojas", 2048 × 2277): ganhou o card "Fora da V1" (próximos temas da 05 e da call com a Rayra: cardápio e ações em massa, juntar números, permissionamento real, billing de rede, estoque entre unidades; e fora de Multilojas da 05b: pagamento, iFood, convenção). O escopo deixou de repetir a ordem dos temas. A 05 `25:464` e a 05b `96:464` viraram `❌ DEPRECATED - ... (unificada na 08 97:632, 17/12/2026)` dentro da section nova `🗄️ Arquivo · sínteses unificadas na 08 (não apagar)` `97:876`, embaixo da 08 (x 23936, y 2645). Nada apagado; não havia conectores ligados a elas. Subtítulos das matrizes da 06 e da 07 passaram a apontar para a section 08. Ficam como fonte do detalhe: 01 a 04, 03c, 06 e 07. Versões "Sínteses unificadas na 08 · antes/depois · 17/12/2026".

- Correção do Jonathan (17/12): "Quero numa section só. o que definimos com a rayra + síntese com a royal". A 08 `97:632` foi refeita só com essas duas fontes ("🟡 08 · Síntese · Rayra (15/12) e Royal Parma (16/12)", 2048 × 2180): leitura principal, Definido com a Rayra (escopo e visão geral), Em aberto (Rayra), Royal Parma · a rede e a visão da matriz (a rede, visão da matriz, KDS, fora de Multilojas), Royal Parma · perguntas que ficaram, Próximos passos. Saíram pesquisa, benchmark, personas da pesquisa e temas da Fernanda. A 08 anterior foi para o Arquivo `97:876` como `97:877` (DEPRECATED), ao lado da 05b `96:464`. A 05 `25:464` (Fernanda) voltou ao lugar original (x 12336, y 0) com o nome original, porque não entra nesse recorte. Versões "08 só com Rayra e Royal · antes/depois · 17/12/2026". Lição: "unificar" aqui era juntar Rayra e Royal numa section, não resumir o quadro inteiro.

- Painel do grupo na 07 (pedido do Jonathan, 18/12: gostou do "Abrir portal de redes" do iFood; fazer igual na CW com outro nome, substituindo o "ver todas" no blueprint). Nome provisório: "Painel do grupo" (serve para várias marcas na mesma cozinha e para rede), com o botão "Abrir painel do grupo" ao lado de "Trocar loja". Blueprint `57:1451` v1.2 (18/12): subtítulo e nota-2 com a regra nova; fase "PAINEL DO GRUPO"; D3 "Abre o painel do grupo"; D7, D9, D11, I2 e S4 com texto ajustado; D8 "Volta para uma loja"; S2 "Abre o painel do grupo" (fora da instância, Rayra 15/12; segue Hipótese técnica); S5 "Leva para a instância da loja"; raia S "uma instância por loja + painel do grupo"; conector 11 "sai do painel do grupo para a instância da loja". Matriz `57:1953` v1.3: R3 `57:1983` e D1 `57:2033` para o Arquivo `74:471` com resposta de 18/12 (badge cinza); P3 "Novo pedido manual no painel do grupo"; P6 `104:465` nome do painel (UX writing; alternativas Central de lojas e Painel multilojas); P4 e D2 citam o painel. Contagens: Regra 0 · Pergunta 6 · Dúvida 1 · Insight 8. Section 08 não mudou (ainda fala em "ver todas"). Versões "07 · painel do grupo no lugar de Todas as lojas · antes/depois · 18/12/2026".

**18/12/2026 · Benchmark do Gestor de Pedidos do iFood e happy path da CW.** Jornada do operador mapeada no Gestor de Pedidos web do iFood (loja parceira fora do horário e sem pedidos; o que não deu para ver ao vivo veio do blog do iFood, marcado com "(doc)"; nada alterado na conta; nome da loja fora do board). No FigJam, duas sections novas à direita da 08, clonadas da anatomia dela:
- `107:475` "🟡 09 · Benchmark · Gestor de Pedidos do iFood · jornada do operador (18/12/2026)": leitura principal, estrutura da tela, jornada em 8 passos, visão de produto e o que não deu para ver.
- `108:864` "🟡 10 · Happy path · operador de pedidos no Portal CW com a lógica do iFood (18/12/2026)": 8 passos, cada um com Hoje (Central de Ajuda), Proposta e Do iFood; caminho triste e ligação com o painel do grupo (blueprint 07). Parte do as-is (colunas por status + resumo lateral com o próximo status). Prazo de aceite, acordo de atraso e fechamento automático ficam a validar com Produto.
Versões: "Sections 09 benchmark Gestor iFood e 10 happy path · antes/depois · 18/12/2026".

**18/12/2026 · Blueprint do happy path dentro da section 10.** `108:1795` "Blueprint · Operador de pedidos no Portal CW · happy path com a lógica do iFood (TO BE)", abaixo dos cards do happy path na section 10 (`108:864`), com a anatomia do blueprint 07. Raias: C · Cliente, S · Sistema CW, O · Operador de pedidos, E · Entregador. Fases: Abertura, O pedido chega, Preparo, Pronto e despacho, Entrega, Fechamento (14 slots). Passos: C1 e C2, S1 a S5, O1 a O12, E1 a E3, com status existe, melhoria ou novo. O3 (prazo para aceitar) e O6 (sugestão de tempo) levam "a validar com Produto". Seis conectores: novo pedido, alerta de pedido novo, sugestão de tempo, corrida solicitada, entregador na loja e pedido entregue. Sem matriz de lacunas: não foi pedida. Versões: "Blueprint do happy path na section 10 · antes/depois · 18/12/2026".
Observado ao montar: a section 06 (55:847) e o Arquivo das sínteses (97:876) não existem mais no board, e 07, 08 e 09 foram deslocadas 3804 px para a esquerda. Isso não veio dos scripts desta sessão: o Jonathan confirmou que tirou os dois de propósito. A section 10 foi reposicionada 240 px à direita da 09.

**18/12/2026 · Section 10 refeita só com o que a CW oferece (correção do Jonathan).** "Dentro do que existe hoje no nosso sistema": a primeira versão levou peças do iFood ao pé da letra. Saíram CW Desktop (o Portal é todo web), código de coleta, modo TV, sons separados, aceite de corrida e "entregador na loja". Do iFood ficou só a lógica: faixa de prontidão, tempo de espera no card Pendente, selo de tempo contra o estimado que a loja já configura, indicador de atrasos que sugere o atalho +5/+10 que já existe, status da logística parceira no card e resumo do turno. Blueprint 108:1795 v1.1: E com 2 passos (retira, leva ao cliente), 5 conectores (novo pedido, alerta de pedido novo, sugestão de tempo, saiu para entrega, pedido entregue). Versões "Section 10 só com o que a CW oferece · antes/depois · 18/12/2026".

**21/12/2026 · Section 10 sem tempo de preparo (correção do Jonathan).** A CW não tem onde configurar tempo de preparo, então saíram o atalho +5/+10, o tempo estimado e a sugestão de tempo. Passo 3 e O5: o card mostra há quanto tempo o pedido está no status. Passo 4 e O6 ("Vê a saúde da operação", novo, a validar com Produto): indicador de pedidos parados por status e cancelados nas últimas 2h. Conector 7 virou PEDIDO PARADO. Resumo do turno e S5 sem "atrasos". O título do blueprint já estava como "Jornada do operador de pedidos · happy path" (edição manual, mantida). Versões "Section 10 sem tempo de preparo · antes/depois · 21/12/2026".

**21/12/2026 · Tempo na coluna já existe (correção do Jonathan).** O card da Gestão de Pedidos já mostra o status e há quanto tempo o pedido está na coluna. Passo 3 e O5 ("Acompanha o tempo no card") viraram existe, sem proposta. Pela mesma razão, o passo 2 e o O3 (tempo de espera do Pendente) também viraram existe. Leitura principal: agora são duas lógicas do iFood (tempo na coluna vira indicador de pedidos parados; status da logística parceira vai para o card). Versões "Section 10 com o tempo na coluna como existe · antes/depois · 21/12/2026".
