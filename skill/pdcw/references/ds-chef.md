# DS Chef: componentes, governança e arquivos

Referência da skill `pdcw`. Ler antes de instanciar, procurar ou propor componente, e ao escolher chave, coleção ou nome. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## ⚠ Regra número 1 · DS Chef primeiro; o que não existe nasce na escala, não na tela

Vale para toda tela de proposta. O próprio DS Chef orienta agentes de IA: **ler Convenções antes de gerar qualquer coisa, usar os nomes exatos das variables, respeitar o glossário e não inventar token novo.**

1. **Existe no DS Chef?** Instanciar o componente publicado DIRETAMENTE, do mesmo jeito que o Jonathan faz à mão (copiar no DS Chef e colar no arquivo de destino), o que gera instância ligada à biblioteca (inventário em "Arquivos de referência do DS" e no catálogo do Projeto). **É PROIBIDO recriar um frame que imita um componente existente.** Réplica manual quebra o handoff e gera retrabalho. Isso inclui **tabelas montadas à mão com frames**: viram a composição do DS (Regra 6).
2. **Existe, mas não bate 100%?** Usar variantes, props e modos do componente. Ajuste de casca da instância (fills, strokes, padding, `visible` de slots não usados) só com tokens, validado por screenshot. Se o componente precisa mudar de verdade, isso é proposta para o DS (abaixo), não ajuste silencioso na tela.
3. **Não existe?** "Se o valor que você precisa não existe, o problema é a escala, não a tela." Composição local só com tokens semânticos e átomos do DS, como componente local com variantes e estados (default, hover, pressionado, selecionado, desabilitado, vazio, erro, carregando), nomeado em inglês (`ProductRow`, não `LinhaProduto`) com sufixo ` · proposta`, e registrada no handoff (§5) com motivo, tabela token → propriedade e indicação de candidata ao DS.

Antes de criar, procurar de novo no DS (inclusive por composição ou outro nome) e nos recortes de telas reais de cada página de componente. Na dúvida, perguntar ao Jonathan.

**Fonte dos componentes (decisão do Jonathan, 03/12/2026):** toda vez, consultar os componentes do arquivo DS Chef (`9kpP0uFskxiEDYDX47I2wv`) e instanciá-los. O Jonathan não tem edit nesse arquivo e não pode pedir acesso (governança). Evitar ao máximo componente local: o DS Chef vem sempre primeiro.
- **Ordem de busca:** (1) catálogo do Projeto `claude/ds-chef-catalogo-componentes.md` (chave do set e da variante); (2) instâncias do DS já usadas no arquivo de trabalho; (3) o DS Chef aberto no Figma com o Desktop Bridge, lido por `figma_execute` com `fileKey`, ou pelo MCP oficial só para leitura; (4) se nada der, pedir ao Jonathan para colar uma instância no arquivo; (5) componente local só depois disso tudo e com OK explícito dele.
- **Como instanciar (equivale ao Ctrl+C / Ctrl+V):** `figma.importComponentSetByKeyAsync(chave do set)` e a variante pelo nome, ou `figma.importComponentByKeyAsync(chave da variante)`, e depois `createInstance()`. Se o componente já tem instância no arquivo, `getMainComponentAsync()` + `createInstance()`. Toda chave nova que aparecer vai para o catálogo do Projeto.
- **Versões duplicadas no arquivo de trabalho**: um arquivo pode ter uma versão antiga do mesmo componente (ex.: `Card/Base` antigo com variantes `Interaction`, key `d7850763…`). Usar sempre a chave da versão atual do DS (a que aparece nos exemplos da documentação).

**Proposta de mudança no DS Chef (governança oficial)**: o designer NÃO publica nem apaga componente da biblioteca. Fluxo: (1) **Proposta** escrita como ADR (ou item B-NNN de backlog, se pequena) com problema, medição e "o que me faria voltar atrás", aceita pelo Mailton; (2) **Validação** com foto do componente numa tela real de produto (Portal, Tablet, Totem, CW Store ou App do Garçom), não só no arquivo do DS; (3) **Publish** feito só pelo Mailton, com descrição e entrada no CHANGELOG; (4) **Aceite nos consumidores** com censo das instâncias afetadas antes (quantas estão em sections READY_FOR_DEV); o Mailton aceita nos arquivos com telas congeladas, o designer da iniciativa nos outros. No arquivo de trabalho, a proposta fica numa SECTION `Proposta · DS Chef · <ajuste> (<data>, a validar)` com componentes locais ` · proposta` feitos a partir da instância do DS, nota dizendo que são locais e não publicados, e cópias das telas com a proposta aplicada; as telas da entrega não mudam até o aceite.

## Arquivos de referência do DS

- **DS Chef · CW Design System** (fonte da verdade, arquivo de Tokens + componentes): https://www.figma.com/design/9kpP0uFskxiEDYDX47I2wv/DS-Chef---CW-Design-System · fileKey `9kpP0uFskxiEDYDX47I2wv`. Jonathan não tem edit nem pode pedir acesso (governança): os componentes entram por instância ligada à biblioteca (Regra 1, "Fonte dos componentes"). Páginas: Comece aqui (Introdução, Convenções, Governança), Fundamentos (Cores, Icons, Movimento, Tipografia, Grid, Espaçamento e dimensões, Efeitos), Aplicação (Composição, Tema do restaurante), Componentes, Manutenção (Arquivo, Componentes arquivados, Template e Kit de documentação, Playground). **Antes de criar algo novo, ler Convenções e Composição** (receitas de como os tokens se combinam em alerta, chip, card, linha de tabela, campo, botão, skeleton, imagem com texto) e a documentação da família (Regra 00).
- **Coleções**: `primitives` (210, oculta), `semantic` (143, modos web, mobile, tablet-sm, tablet-md), `semantic-color` (111, light, dark, on-immersive), `theme-restaurant` (13, cw/custom × light/dark), `effect` (15: elevation, scrim, overlay, opacity), `identity` (18, current e portal-2), `motion` (8: duration, ease, stagger).
- **Valores de referência (cw-light)**, só para conferir, nunca para digitar: `theme/primary` purple/700 #7a22c4 · `surface/background` #f8f7f9 · `text/primary` #2a272d · `text/secondary` #5b585e · `border/default` #e2dee5 · `action/destructive` #c42b2b · `brand/highlight` #ffb600 · `surface/immersive` #220a34 · `scrim/default` #14101a 48%.
- **Componentes publicados** (nomes em inglês, conjuntos com variantes):
  - Ações: `Button` (Hierarchy × Size × State; props Label, Show Icon Leading, Icon Leading), `IconButton`.
  - Seleção: `Radio`, `Checkbox`, `Chip`, `OptionChip`, `Card`, `Switch`.
  - Campos e formulário: `Input`, `Textarea`, `SearchField`, `Select`, `SelectOption`, `SelectMenu`, `SelectGroupLabel`, `InlineSelect`, `Key`, `Keyboard` (teclado em tela para tablet e totem).
  - Navegação: `TopBar`, `Header`, `PageHeader`, `NavBar`, `NavItem`, `SectionHeader`, `Pagination` (até 6 pontos; acima disso, lista), `Content`.
  - Feedback: `Alert`, `Banner`, `Tooltip`, `Badge-default`, `Badge-whitelabel`, `CountBadge`, `Dot`.
  - Conteúdo e mídia: `Image`, `Media`, `MediaOverlay`, `CardList`, `ListHeader`, `Card/Base`, `Card/Header`, `Card/State/*`.
  - Tabela: família `Table 2/*` (Regra 6).
  - Comércio: `Price`, `QuantityStepper`, `CartButton`, `TableChip`, `ProductCard`, `UpsellCard`, `OptionGroupHeader`, `OptionDisclosure`, `OptionItem`.
  - Logo e marca.
- Cada página de componente tem "recortes das telas reais da CW" mostrando o uso em cada plataforma: consultar antes de compor.
- **Componentes locais `app/...`** de arquivos de trabalho (ex.: `app/TableCard`, `app/BottomSheet`, `app/ActionBar`) são composições da iniciativa, não DS. Se o DS já tem o equivalente (ex.: `ProductCard`, `QuantityStepper`), usar o do DS.
- **Artefato "Design System" no claude.ai**: o DS Chef empacotado para o Claude gerar tela, mantido pelo Mailton e republicado a cada merge. Se Jonathan compartilhar o link, usar como referência de geração; a fonte da verdade continua sendo as variables do arquivo.

**Nomenclatura e glossário do DS**: tokens em inglês, kebab-case, `grupo/elemento-variante`; nós no Figma em inglês técnico kebab-case; texto visível em português, sentence case. Escrever **"escala"** (não rampa), **"tom"** (não degrau), **"base"** (não âncora), **"amostra"** (não swatch, fora da interface do Figma). Descrição de token ou componente: `[papel de uso] · [valor + contraste] · [restrição começando com "não" + infinitivo]`, sentence case, sem ponto final; description diz o porquê, não o quê.
