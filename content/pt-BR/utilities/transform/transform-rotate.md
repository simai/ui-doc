---
title: "Rotação"
description: "Gire um elemento de 1° a 180°, por exemplo para inclinar rótulos, setas ou ícones."
---

# Rotação

As classes `rotate-*` giram um elemento no sentido horário pelo número de graus especificado. Use-os para alterar a direção das setas e dos chevrons, rótulos de inclinação ou dar às cartas uma ligeira inclinação informal.

## Exemplo

### Escala

O contorno traçado marca a posição original. Cada amostra gira em torno do seu centro e é rotulada com a sua classe.

:::example {id="utilities/transform/transform-rotate" label="ângulos de rotação"}
:::

### No pairamento

O prefixo `hover:` gira o elemento enquanto o ponteiro está sobre ele. Passe sobre as amostras. O `transition-transform` alisa o movimento.

:::example {id="utilities/transform/transform-rotate-hover" label="Rota no pairamento"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:rotate-0`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha um ângulo

`rotate-1` até `rotate-5` dá uma inclinação ligeira. `rotate-15` e `rotate-45` dá uma inclinação mais pronunciada. `rotate-90` e `rotate-180` reorientam um ícone. O número no nome da classe é o ângulo em graus.

### Rota uma seta de divulgação

Rote um chevron de divulgação no paira ou com uma classe aplicada por um script:

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

Use as classes [transformar a origem](/pt-br/utilities/transform/transform-origin/) para definir o ponto de rotação.

## Limitações

- Classes de rotação, escala, segmentação e tradução cada configuram toda a propriedade `transform`. Só uma produz efeitos em um elemento, por isso o `rotate-45 scale-2` não pode aplicar tanto a rotação como a escala. Apenas as traduções `x` e `y` combinam.
- As transformações preservam as posições de layout originais. Um elemento ampliado ou rotativo pode sobrepor-se aos seus vizinhos.
- Os ângulos de rotação negativos não estão disponíveis. Defina a rotação no sentido anti- horário nos estilos do projeto.
- Apenas o prefixo `hover:` está disponível. Não há prefixos de visualização.

## Veja também

- [Origem da transformação](/pt-br/utilities/transform/transform-origin/)
- [Escala](/pt-br/utilities/transform/transform-scale/)
- [Propriedade de transição](/pt-br/utilities/animation/animation-transition-property/)
