---
title: "Gradiente de fundo"
description: "Use gr1-, gr2- e gr3- para definir os pontos de cor de um gradiente com as cores semânticas do tema."
---

# Gradiente de fundo

`gr1-*`, `gr2-*` e `gr3-*` configuram as cores do primeiro, segundo e terceiro gradiente de fundo. Uma classe tipo desenham o gradiente: `gr-line-*`, `gr-radial-*`, `gr-conic-*` ou `bg-gradient-to-*`. Use estas classes para tirar as pontos de cor dos papéis do tema.

## Exemplo

### Duas paradas

Cada amostra mostra um gradiente linear `gr-line-2` com um par de cores diferente. As classes aparecem abaixo dela.

:::example {id="utilities/background/background-gradient-background" label="gr1- e gr2- com gr-line-2"}
:::

### Três paradas

As mesmas três cores em gradientes lineares, radiais e cônicos.

:::example {id="utilities/background/background-gradient-background-three" label="gr1-, gr2- e gr3- com three-stop gradients"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Como usar

### Como funciona

A classe de cores define uma variável que o tipo de gradiente lê:

| Classe de cores | Variável | Parar |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | Primeiro |
| `gr2-*` | `--sf-gradient--color-2` | Segundo |
| `gr3-*` | `--sf-gradient--color-3` | Terceiro |

`from-*`, `via-*` e `to-*` escrevem para as mesmas variáveis. Escolha uma notação e utilize-a consistentemente na página.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### Cores disponíveis

Os valores disponíveis incluem `transparent`, `current`, `inherit`, as superfícies `surface-0` até `surface-2`, `on-surface`, os acentos `primary`, `secondary`, e `tertiary` e seus contêineres, e os status `success` e `warning`.

## Limitações

- Uma classe de cores requer um tipo de gradiente para desenhar um gradiente.
- Variáveis de gradiente herdam. Um elemento aninhado com um tipo de gradiente, mas nenhuma cor usa as suas cores pai.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Tipo de gradiente](/pt-br/utilities/background/background-gradient-type/)
- [Pontos de cor do gradiente](/pt-br/utilities/background/background-gradient-stops/)
- [Recorte do fundo](/pt-br/utilities/background/background-clip/)
