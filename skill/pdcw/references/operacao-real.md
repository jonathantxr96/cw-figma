# Operação real e padrões de domínio

Referência da skill `pdcw`. Ler antes de desenhar uma demanda (casos de borda, permissões, conteúdo) e ao compor card de pedido, complementos, checkout, mesa, KDS, vazio e erro. Os números de regra (Regra N) e de seção (§N) são os da skill original; o índice do `SKILL.md` diz em que arquivo cada um mora.

## ⚠ Regra número 4 · Ler a demanda e cobrir a operação real

Antes de desenhar, ler a demanda (task, HU, PRD, blueprint, conversa com produto) e listar caminho feliz, caminho triste, estados vazios e variações de conteúdo. Food service tem muitos casos de borda que a demanda raramente escreve. Checklist mínimo, aplicar o que couber:

- **Loja**: fechada, fora do horário, pausada, só agendados, fora da área de entrega, taxa por área, pedido mínimo.
- **Catálogo**: item esgotado ou indisponível, complemento obrigatório não escolhido, mínimo e máximo de opções, meio a meio (regra de preço da loja), venda por kg, "a partir de" (menor valor na lista, preço final no detalhe), preço promocional (variante sale só com preço de antes cadastrado), nome e descrição longos. **Item sem foto em superfície de cliente usa a lista sem imagem; o placeholder de foto existe só para o lojista, no cadastro.**
- **Pagamento**: cartão recusado, Pix aguardando ou expirado, troco, várias formas, divisão de conta, TEF ou maquininha offline.
- **Operação**: pico (lista longa), atraso vs tempo estimado, cancelamento com motivo, reabertura, impressora offline, queda de internet, pedido de marketplace vs canal próprio, multilojas.
- **Plano e módulo**: recurso fora do plano ou módulo não contratado → estado de bloqueio ou upsell honesto ("Indisponível no plano atual"), nunca tela quebrada.
- **Permissão** (sandbox, 30/11/2026): cada usuário tem cargo (Gerente, Funcionário, Garçom ou Contador; Proprietário é a conta principal) e permissões por módulo, iguais em todas as lojas marcadas. "Copiar permissões" aplica um modelo padrão: Gerente (70, Caixa completo), Funcionário (24, sem Caixa, mas finaliza pedido, mexe em pagamento e fecha mesa) e Garçom (5: Mesas/Comandas, trocar mesa, mover e reimprimir itens, lançar como outro garçom; não cancela item, não fecha conta nem registra pagamento). Contador não tem modelo. Cargo e modelo são independentes; copiar um modelo substitui tudo. Caixa = acesso ao módulo + sangria, suprimento e fechar · ver histórico de caixas · ver valores (fechamento às cegas) · reabrir caixa. Adicionar usuário pede código de verificação no e-mail; Editar abre direto. O perfil proprietário vê campos que outros não veem. Desenhar o estado "Sem permissão"; mudança de permissão é sempre proposta "validar com Produto". Sandbox: `portal.sandbox.cardapioweb.com` (sessão do Jonathan no Chrome; olhar sem salvar).
- **Primeiro uso**: loja recém-criada sem catálogo, pedidos ou clientes (onboarding e ativação).
- **Conteúdo**: em tabela, dado em 1 linha com reticências e texto completo no Tooltip ao passar o mouse (Regra 6, item 8); fora de tabela, truncar (line-clamp) é o padrão confirmado no front: decidir por campo quantas linhas e documentar; singular e plural; valores grandes.

Conteúdo fictício, mas verossímil para food service brasileiro (produtos e complementos reais de cardápio, R$ 1.234,56, dd/mm/aaaa, HH:mm, telefones e endereços inventados). Quando a demanda não deixar claro um caso, perguntar; casos deixados de fora por decisão consciente vão como pendência explícita no handoff, nunca omitidos em silêncio.

## 3 · Padrões de domínio (validar contra o DS e a produção)

- **Card de pedido (gestor)**: número, origem (cardápio, WhatsApp, totem, tablet, App do Garçom, marketplace), tipo (delivery, retirada, local, mesa), cliente, itens, total, pagamento (pago online ou a cobrar), tempo decorrido vs estimado com estado de atraso, ação do próximo status. Origem explícita quando o item foi lançado por outro canal ("Lançado por <nome> · App do Garçom · dd/mm às HH:mm").
- **Produto com complementos**: `OptionGroupHeader` + `OptionItem` / `OptionDisclosure` (regra mínimo e máximo, obrigatório sinalizado, preço adicional), observação livre, `QuantityStepper` (estado min: diminuir mais tira o item, que é outra ação), `Price` com total atualizado em tempo real.
- **Carrinho e checkout**: tipo de pedido, endereço e taxa, cupom, pagamento, resumo, `CartButton` fixo no rodapé com total.
- **Tabela e lista de registros**: Regra 6. Estados de linha por tom sólido (`surface/hover`, `surface/brand-subtle`), nunca por alpha.
- **Card**: `surface/elevated` sobre `surface/background`, `border/subtle`, hierarquia por três tons de texto (primary, secondary, tertiary), `radius/surface`.
- **Estado de mesa**: cor sempre acompanhada de rótulo e ícone (nunca só cor), tempo aberta, valor parcial; `TableChip` quando couber.
- **KDS**: card por pedido, observações destacadas, temporizador, ação de concluir item ou pedido.
- **Campo com erro**: `border/error` + ícone + mensagem; "Indisponível no plano atual" como estado desabilitado com motivo.
- **Estado vazio**: ícone neutro do DS, mensagem curta explicando a ausência e ação de saída (limpar filtro, cadastrar primeiro produto, voltar).
