# Handoff (§5)

Referência da skill `pdcw`. Ler ao organizar sections, nomear telas, escrever notas ou fazer handoff. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## 5 · Handoff (padrão praticado nos arquivos da CW)

**Sections** numeradas, com status no nome, no formato "Cenário · descrição breve":
- `⬜ 00 · Comece aqui · índice` (como ler a página) quando ela for densa; `01 · Fundação · componentes` da iniciativa, quando houver.
- `✅ 01 · Escopo da jornada · <recorte> (<ref. do blueprint>)` para o aprovado; `🟣 02 · Propostas fora da jornada · validar com Produto` para sugestões; `[AS IS] <app>` para o estado atual; `DEV · <feature> v2 + melhorias` ou `[DEV] [TO BE] · <feature>` para o que vai para desenvolvimento.
- No cardápio e no tablet: uma section por etapa do caminho feliz (`1 · Senta e explora`, `2 · Escolhe, personaliza e envia`, `3 · Acompanha, chama e fecha a conta`) com sua section de estados ao lado (`1b · Estados · ...`) ligada por seta, uma section `4 · Fora do roteiro` (offline, inatividade, erro de carga, sem vínculo, admin) e a section do happy path completo.
- `🗄️ Arquivo · versões substituídas (não apagar)` e `🗄️ Arquivo · restos de edição (não reusar)`.

**Telas**: código de jornada (`D-01`, `D-02a`, `U-01`, `PR-01` para propostas; `HP6 · 80 · Configura na primeira vez` no happy path; `T0.1`, `T3-E` editar, `T3-V` validação, `T4-0` vazio, `TE` exceção, `TA` admin, `B1` busca, `R1` resposta do sistema no tablet), nome descritivo ("Carrinho · vazio"), prefixo `✅` quando aprovada, variante de tema identificada ("tema do restaurante"), título e subtítulo acima de cada tela. Anatomia nomeada: `App · Header`, `Body`, `Scrim · effect/scrim`, `Dialog · <ação>`.

**Notas**: logo abaixo de cada tela, frame `notas · <código>` com código, referência ao blueprint e ao passo (`BP2 A2 · A6`), selo (`novo`), referências cruzadas e a regra em prosa curta (até 3 linhas, em card), com perguntas abertas marcadas ("Aberto (P6): ...").

**Fluxo**: happy path com `passo N` e `ação N` sobre setas `seta N→N+1`; variações agrupadas sob rótulos `variações · <tema>` (estados do header, modelos, confirmações destrutivas).

**Regras complexas** ganham card "Regras de implementação" (gatilho, estados, persistência, payload, eventos de analytics a instrumentar, acessibilidade, offline, decisões a validar com Produto). Composições fora do DS ganham bloco "Componentes novos (fora do DS)" com motivo, tabela token → propriedade, variantes e indicação de candidato ao DS. Telas do handoff sem reactions soltas. Nomes de camada funcionais sempre (`order-card · #1234`, `hotspot · finalizar pedido`, `Linha 2 · Caixa Balcão`); nada de "Frame 427".

**Discovery**: blueprint de serviço (raias e passos que as notas referenciam) e o template **Matriz CSD** (Certezas, Suposições, Dúvidas) da página Templates do arquivo de DesignOps. Jornada de usuário segue o template do §5b.
