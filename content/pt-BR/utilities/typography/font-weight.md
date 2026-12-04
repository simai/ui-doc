---
title: "Peso da fonte"
description: "Definir o peso da fonte em uma escala de 100 a 900 ou relativa ao pai."
---

# Peso da fonte

Use `weight-1` até `weight-9` para pesos de 100 a 900, `regular` e `bold` para valores normais e negritos, e `lighter` e `bolder` para um passo mais leve ou mais pesado do que o pai. Use estas classes para títulos, ênfase e etiquetas.

## Exemplo

### Escala

A etiqueta acima de cada exemplo mostra a sua classe. A diferença é visível se a fonte suporta esse peso.

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### Pesos nomeados e relativos

`bolder` e `lighter` mudam o peso em relação ao pai.

:::example {id="utilities/typography/font-weight-relative" label="regular, negrito, negrito, mais leves"}
:::

### Largura e pairabilidade da tela

Redimensione a janela. No `md` e mais largo, o primeiro exemplo torna-se negrito. Passe o segundo exemplo.

:::example {id="utilities/typography/font-weight-conditions" label="md: e hover:"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

Para nomes de classe anteriores e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Os prefixos de largura de tela são `sm:`, `md:`, `lg:`, `xl:`, e `xxl:`. O prefixo de estado é `hover:`. Exemplo: `sm:weight-regular`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## Como usar

| Classe | Peso |
|:---|:---|
| `weight-3` | 300, leve, para grandes números e títulos |
| `weight-4`, `regular` | 400, regular, para o texto corporal |
| `weight-5` | 500, médio, para etiquetas e botões |
| `weight-6` | 600, semi-abreviado, para subposições |
| `weight-7`, `bold` | 700, negrito, para títulos e ênfase |

```html
<h2 class="weight-6">Subtítulo</h2>
<p>Total: <span class="weight-7">R$ 12.400,00</span></p>
```

Use o mesmo peso para cada papel em toda a interface. O peso e o tamanho juntos estabelecem hierarquia.

## Limitações

- Os navegadores mostram os pesos que a fonte suporta. Um mapa de peso intermediário não disponível para um peso disponível.
- O `hover:` pode alterar a largura do texto junto com o seu peso e deslocar os elementos vizinhos.

## Veja também

- [Tipografia](/pt-br/guide/size-and-type/typography/)
- [Tamanho do texto](/pt-br/utilities/typography/text-size/)
