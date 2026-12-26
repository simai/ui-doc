---
title: "Parada no encaixe da rolagem"
description: "Impeça que a rolagem rápida pule itens. A faixa para em cada ponto de encaixe."
---

# Parada no encaixe da rolagem

`snap-always` e `snap-normal` definem o `scroll-snap-stop`, que determina se o rolagem rápido pode saltar um alvo de snap. Use o `snap-always` para as faixas e deslizes passo a passo onde os usuários devem ver cada passo.

## Exemplo

Deslize rapidamente as faixas com um trackpad ou dedo. Cada carta abrange a faixa. Com o `snap-normal`, a faixa pode pular várias cartas. Com o `snap-always`, para no próximo.

:::example {id="utilities/overscroll/scroll-snap-stop" label="Saltar e paradas necessárias"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolhendo um valor

| Classe | Deslocamento rápido |
| :--- | :--- |
| `snap-normal` | Pode pular um item, o comportamento padrão |
| `snap-always` | Para em cada item |

Aplicar a classe a cada item junto com a sua classe de alinhamento:

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">Etapa 1</section>
  <section class="snap-start snap-always shrink-none w-full">Etapa 2</section>
</div>
```

## Limitações

- Estas classes aplicam-se apenas aos itens com alinhamento de snap dentro de um contêiner com um tipo de snap.
- Uma roda do mouse normalmente rola em pequenos passos sem saltar itens. Tente um trackpad ou tela táctil para ver a diferença.
- O `snap-always` faz com que os usuários se movam através de uma faixa longa um item de cada vez. Manter o `snap-normal` para um catálogo ou galeria.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Tipo de encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-type/)
- [Alinhamento do encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-align/)
