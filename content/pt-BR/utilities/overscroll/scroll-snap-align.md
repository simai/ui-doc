---
title: "Alinhamento do encaixe da rolagem"
description: "Alinhe o item ao início, ao centro ou ao fim do contêiner quando a rolagem encaixar."
---

# Alinhamento do encaixe da rolagem

`snap-start`, `snap-center`, `snap-end` e `snap-align-none` definem o `scroll-snap-align`, que especifica onde o item se alinha dentro do contêiner. Aplique-os aos itens dentro de um contêiner com um [Tipo de encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-type/).

## Exemplo

Role as tiras de lado e solte. As legendas nomeiam a classe nas cartas. Cada carta pára no início, no centro ou no fim da sua tira.

:::example {id="utilities/overscroll/scroll-snap-align" label="Iniciar, centro e fim"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um alinhamento

| Classe | Onde a carta para |
| :--- | :--- |
| `snap-start` | No início do contêiner, para as tiras lidas da esquerda para a direita |
| `snap-center` | No centro, para carrinhos que se concentram em uma carta de cada vez |
| `snap-end` | No final do contêiner |
| `snap-align-none` | Não se desencadeia. Use para itens individuais em uma faixa. |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

Use [Espaçamento interno de rolagem](/pt-br/utilities/overscroll/scroll-padding/) e [Margem de rolagem](/pt-br/utilities/overscroll/scroll-margin/) para definir a distância entre a borda do contêiner e a carta.

## Limitações

- Estas classes requerem um tipo de snap de rolagem no contêiner.
- `start` e `end` são bordas lógicas. Uma faixa horizontal começa à direita na escrita de direita a esquerda.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Tipo de encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-type/)
- [Parada no encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-stop/)
