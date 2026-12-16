---
title: "Desfoque do fundo"
description: "Desfoque o conteúdo atrás do elemento para criar um efeito de vidro fosco."
---

# Desfoque do fundo

As classes `backdrop-blur-*` desfocam tudo por trás de um elemento, mantendo o elemento e seu conteúdo nítido. Use-os para painéis e cabeçalhos sobre imagens ou para deslocar conteúdo.

## Exemplo

### Escala

Em cada amostra, o elemento delineado no centro tem a classe. A imagem muda apenas dentro do contorno. `backdrop-blur` e `backdrop-blur-medium` têm o mesmo efeito.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="Níveis de desfoque para a retrocesso"}
:::

### No pairamento

Passe sobre a imagem para desfocar o fundo dentro do contorno.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### Painel congelado

Combinar um fundo de tema translúcido, desfoque de fundo e saturação de fundo em um painel.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="Combinar filtros de fundo"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:backdrop-blur-small`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | Definido pelo tema |
| `--sf-backdrop-contrast` | Definido pelo tema |
| `--sf-backdrop-grayscale` | Definido pelo tema |
| `--sf-backdrop-hue-rotate` | Definido pelo tema |
| `--sf-backdrop-invert` | Definido pelo tema |
| `--sf-backdrop-opacity` | Definido pelo tema |
| `--sf-backdrop-saturate` | Definido pelo tema |
| `--sf-backdrop-sepia` | Definido pelo tema |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Como usar

### Escolha um nível

| Classe | Toque | Raio |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

Os valores assumem que o `1rem = 16px`. O [Desfoque do elemento](/pt-br/utilities/filters/filter-blur/) usa as mesmas fichas.

### Painel congelado

Use um fundo translúcido para manter o contraste de texto enquanto o desfoque remove detalhes por trás do texto.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

As classes de filtros retro- retrocesso de diferentes famílias combinam em um elemento. Uma classe `hover:` adiciona o seu efeito aos outros.

## Limitações

- O efeito é visível através de um fundo transparente ou translúcido. Um fundo opaco obscurece tudo por trás dele.
- As configurações do filtro de retrocesso são herdadas. Um elemento `backdrop-*` ninhado também recebe as funções do filtro dos ancestrais. Por exemplo, o `backdrop-sepia` dentro do `backdrop-blur` aplica-se tanto à sepia como ao desfoque.
- Qualquer valor cria um contexto de empilhamento e um bloco contendo para descendentes com `position: fixed`.

## Veja também

- [Desfoque do elemento](/pt-br/utilities/filters/filter-blur/)
- [Brilho do fundo](/pt-br/utilities/backdrop-filter/backdrop-brightness/)
- [Saturação do fundo](/pt-br/utilities/backdrop-filter/backdrop-saturate/)
