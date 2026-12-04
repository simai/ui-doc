---
title: "Tipo de encaixe da rolagem"
description: "Ative os pontos de encaixe, escolha o eixo de rolagem e defina se o encaixe é obrigatório ou por proximidade."
---

# Tipo de encaixe da rolagem

`snap-x`, `snap-y`, `snap-both`, `snap-mandatory`, `snap-proximity` e `snap-none` definem o `scroll-snap-type`, que controla como um contêiner de rolagem se encaixa para os seus itens. Use-os para carrusels, galerias e faixas passo a passo que devem parar com um item inteiro na vista.

## Exemplo

### Estrictidade

Role as tiras de lado e solte entre cartas. Com `snap-mandatory`, a tira sempre se estabelece em uma carta. Com `snap-proximity`, ela só se quebra quando uma carta está fechada. Com `snap-none`, pode parar em qualquer lugar. As cartas usam `snap-start`.

:::example {id="utilities/overscroll/scroll-snap-type" label="Obrigatória, proximidade e desativada"}
:::

### Eixo vertical

O `snap-y` permite a tomada vertical. Role a lista e lança-la perto do início de um item.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="Rebocamento vertical do percurso"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Container e itens

Defina o tipo de snap no contêiner de rolagem. Aplique as classes [Alinhamento do encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-align/) aos seus itens para definir suas posições de snap. Os itens sem alinhamento de snap não se snap.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### Escolhendo o eixo e rigor

| Classe | Quando usá-lo |
| :--- | :--- |
| `snap-x` | Banda horizontal com o comportamento padrão de proximidade do navegador |
| `snap-y` | Lista vertical ou slides de tela cheia |
| `snap-both` | Área que rola em ambos os eixos |
| `snap-mandatory` | Banda horizontal que sempre pára em um item |
| `snap-proximity` | Banda horizontal que se atrai apenas quando se aproxima de um item |
| `snap-none` | Desativar a tomada de tempo |

## Limitações

- `snap-mandatory` e `snap-proximity` sempre definem o eixo para `x`. Combinando com `snap-y` ou `snap-both` muda o eixo para horizontal. Para a tomada vertical obrigatória, ajuste o `scroll-snap-type: y mandatory` nos estilos do seu projeto.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Alinhamento do encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-align/)
- [Parada no encaixe da rolagem](/pt-br/utilities/overscroll/scroll-snap-stop/)
- [Espaçamento interno de rolagem](/pt-br/utilities/overscroll/scroll-padding/)
