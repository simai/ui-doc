---
title: "Regra de preenchimento"
description: "Defina como preencher caminhos SVG aninhados ou que se cruzam."
---

# Regra de preenchimento

`fill-nonzero` e `fill-evenodd` configuram o `fill-rule`, que diz ao navegador como determinar o interior de uma forma. Use o `fill-evenodd` para fazer um percurso ninhado um buraco.

## Exemplo

### Regras

Um quadrado dentro de outro quadrado e uma estrela de cinco pontas desenhada como um caminho.

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero e fill-evenodd"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha uma regra

| Classe | O que é preenchido |
| :--- | :--- |
| `fill-nonzero` | Áreas fechadas pelo caminho, levando em conta a direção do caminho (por padrão) |
| `fill-evenodd` | Áreas fechadas por um número ímpares de caminhos. Um caminho ninhado torna-se um buraco. |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

A propriedade é herdada. Aplique a classe para `<svg>` para afetar cada forma dentro dela.

## Limitações

- Esta família não tem prefixos da janela ou estado.

## Veja também

- [Cor de preenchimento](/pt-br/utilities/svg/svg-fill-color/)
