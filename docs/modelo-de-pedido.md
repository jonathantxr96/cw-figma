# Modelo de pedido (14/12/2026)

Serve para pedir trabalho no Figma da CW gastando menos e acertando de primeira. **Não é obrigatório**: o Jonathan pode pedir em texto livre, e a IA monta este modelo sozinha antes de executar (Regra 0.6 da skill `pdcw`). Colar o modelo preenchido só adianta o que a IA teria que inferir.

## Modelo

```
Tarefa: <verbo + objeto, uma frase>
Onde: <link do node no Figma> (arquivo e página, se não tiver link)
Tipo: proposta | as-is fiel
Superfície e modo: Portal web | mobile | tablet-sm | tablet-md | totem
Fazer:
1. <mudança concreta>
2. <mudança concreta>
Não mexer: <telas, sections ou camadas vizinhas>
Base: <node que serve de referência, ex.: "igual à tela CX-03">
Ler: <referência da skill, ex.: tabela.md> (ou "nenhuma além do núcleo")
Pronto quando: <critério verificável, ex.: "as 14 telas com o selo, 0 sobreposição">
Retorno: ids alterados + 1 screenshot de recorte no fim
```

## Exemplo

```
Tarefa: trocar o selo de status das telas de sessão pelo Badge do DS.
Onde: https://figma.com/design/...?node-id=123-456 (section 05 · Múltiplos caixas)
Tipo: proposta · Portal web
Fazer:
1. Nas 14 telas CX, trocar o frame "selo" pela instância Badge-default, sem largura máxima.
2. Reempilhar a section depois (snippet 09).
Não mexer: notas, sidebar, sections READY_FOR_DEV.
Base: o selo da CX-01, que já está certo.
Ler: ds-chef.md
Pronto quando: 14 Badges instanciados, 0 réplica restante (snippet 12), 0 sobreposição (snippet 10).
Retorno: contagens e ids; screenshot só da CX-01 e da CX-14.
```

O mesmo pedido em texto livre funciona: "troca o selo das telas de sessão do Multicaixas pelo Badge do DS, igual o da CX-01". A IA preenche o resto e anuncia em uma frase antes de executar.

## Como a IA preenche quando o pedido vem em texto livre

| Campo | De onde sai, nesta ordem | Default |
|---|---|---|
| Tarefa e Fazer | as palavras do pedido, quebradas em passos concretos | nada além do que foi pedido (Regra 0.5) |
| Onde | link no pedido → seleção atual no Figma → último alvo da conversa → doc em `docs/sessoes/` | perguntar só se nada disso resolver |
| Tipo | "atual", "como é hoje", "as-is", "print" = as-is fiel | proposta |
| Superfície e modo | a página, o frame e o modo já aplicado | o modo das telas vizinhas |
| Não mexer | tudo fora do alvo | vizinhos, READY_FOR_DEV, `📬 DEV`, entregas de outros designers |
| Base | "igual a", "como a", "use como base", tela já certa na mesma section | a tela vizinha mais parecida |
| Ler | o índice de referências da skill | só o arquivo que a tarefa pede |
| Pronto quando | contagem verificável por script | auditoria de tokens e modos + 0 sobreposição |
| Retorno | | ids e contagens + screenshot de recorte |

## O que mais economiza

- **Link do node em vez de descrição.** "A tela do caixa lá embaixo" obriga a IA a varrer a página. Selecionar o frame no Figma antes de pedir também serve.
- **Dizer "proposta" ou "as-is"** quando não for proposta.
- **Dar a referência pronta**: "igual à CX-01", "use como base o que eu editei".
- **Agrupar ajustes do mesmo lugar numa mensagem só.** Cinco follow-ups de uma linha custam mais que um pedido com cinco itens.
- **Um tema por sessão** (Multicaixas e Multilojas separados). Conversa que já compactou: pedir a passagem de sessão.

## O que evitar

- "Melhora essa tela" sem dizer o quê: a IA pergunta o que melhorar, em uma frase, antes de mexer.
- Pedir explicação longa de volta quando só precisa do resultado.
