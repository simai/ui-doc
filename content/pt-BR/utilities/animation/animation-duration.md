---
title: "Duração da animação"
description: "Use tokens de temporização do tema para definir uma animação de entrada rápida, normal ou lenta."
---

# Duração da animação

As classes `animation-duration-*` definem a duração da animação CSS usando um dos três tokens de tempo. Combine-os com o [`animation`](/pt-br/utilities/animation/animation-type/) para uma entrada mais rápida ou mais lenta.

## Exemplo

A mesma entrada à esquerda se repete a três velocidades. Cada amostra é rotulada com sua classe de duração e também usa `animation`, `animation-from-left` e `infinite`.

:::example {id="utilities/animation/animation-duration" label="Três duraçãos de animação"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## Como usar

### Escolha uma duração

| Classe | Toque | Valor |
| :--- | :--- | :--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0.1 s |
| `animation-duration-normal` | `--sf-duration-normal` | 0.3 s |
| `animation-duration-slow` | `--sf-duration-slow` | 0.5 s |

O `animation` já usa o `--sf-duration-normal`. Use o `animation-duration-normal` apenas para restaurar a duração normal após uma anulação. As curtas duraçãos combinam com pequenos elementos, como dicas de ferramentas e ícones. As mais longas duraçãos combinam com blocos maiores que viajam mais longe.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  Bloco grande
</div>
```

### Duração em todo o projeto

As classes usam os tokens de duração. Altere esses tokens no tema para acelerar ou desacelerar todas as animações e transições do projeto.

## Limitações

- Estas classes afetam animações CSS (`animation-duration`). Para transições de hover e foco, use as classes [duração da transição](/pt-br/utilities/animation/animation-transition-duration/).
- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Tipo de animação](/pt-br/utilities/animation/animation-type/)
- [Duração da transição](/pt-br/utilities/animation/animation-transition-duration/)
