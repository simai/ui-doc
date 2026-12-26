---
title: "Desfoque do elemento"
description: "Aplique desfoque leve, médio ou intenso a um elemento e a seu conteúdo."
---

# Desfoque do elemento

As classes `blur-*` desfocam todo o elemento, incluindo imagens, texto e fundo. Use-os para textos de exemplo de imagem, um fundo silencioso atrás de uma janela ou um efeito hover.

## Exemplo

### Escala

Escolha entre três níveis de desfoque ou nenhum desfoque. `blur` e `blur-medium` têm o mesmo efeito.

:::example {id="utilities/filters/filter-blur" label="Níveis de desfoque"}
:::

### No pairamento

Passe a imagem para colocá-la em foco.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:blur-small`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Como usar

### Escolha um nível

| Classe | Toque | Raio |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

Os valores assumem que o `1rem = 16px`. O [Desfoque do fundo](/pt-br/utilities/backdrop-filter/backdrop-blur/) usa os mesmos símbolos, por isso uma mudança de símbolo afeta ambas as famílias.

### Efeito de hover

Use o `transition` para uma mudança suave do filtro:

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="Fotografia">
```

Use o `blur-none` para remover um desfoque aplicado por um prefixo de estado ou da janela.

## Limitações

- Apenas uma classe de filtros produz efeito por elemento. Cada família de filtros (`blur-*`, `brightness-*`, `contrast-*`, `grayscale`, `hue-rotate-*`, `invert`, `saturate-*` e `sepia`) define toda a propriedade `filter` e reinicia as outras funções. Para o `blur-small grayscale`, a regra que aparece mais tarde na vitória CSS. Para combinar dois filtros, aplique a segunda classe a um envoltório.
- Uma classe `hover:` também define o filtro inteiro. Ao passar pelo painel ele substitui o filtro do elemento.
- Qualquer valor, incluindo o `blur-none`, cria um contexto de empilhamento e um bloco contendo para os descendentes com o `position: fixed`.

## Veja também

- [Desfoque do fundo](/pt-br/utilities/backdrop-filter/backdrop-blur/)
- [Opacidade](/pt-br/utilities/filters/opacity/)
- [Modo de mesclagem](/pt-br/utilities/filters/mix-blend-mode/)
