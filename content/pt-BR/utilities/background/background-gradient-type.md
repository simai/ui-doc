---
title: "Tipo de gradiente"
description: "Crie um gradiente linear, radial ou cônico com dois ou três pontos de cor. Nos gradientes lineares, escolha a direção ou o ângulo."
---

# Tipo de gradiente

`bg-gradient-to-*` e `gr-*` desenhar um gradiente de fundo a partir de cores definidas com `from-*`, `via-*`, `to-*` ou `gr1-*`, `gr2-*`, `gr3-*`. Use o `bg-gradient-to-*` para um gradiente linear direcional. Use o `gr-*` para um gradiente linear, radial ou cônico ângulo. O `bg-none` remove a imagem de fundo.

## Exemplo

### Direção

Um gradiente linear de `from-primary` para `to-tertiary` em oito direções.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### Tipo de gradiente e contagem de paradas

Estas amostras usam `gr1-primary gr2-tertiary gr3-warning`. As classes terminando em `-2` usam as duas primeiras paradas, e o `-3` usa as três.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial e gr-conic"}
:::

### Ângulo

O `gr-line-*` usa o ângulo em `--sf-gradient--angle`, padrão para o `90deg` da esquerda para a direita.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### Largura da porta de visualização

As classes de pontos de paragem aplicam-se à sua largura e acima. Redimensione a viewport para ver o gradiente mudar de linear para radial em `md` e para cônico em `xl`.

:::example {id="utilities/background/background-gradient-type-responsive" label="Tipo de gradiente por largura da janela"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados: nenhum. Exemplo: `sm:gr-line-2`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-gradient--color-1` | Definido pelo tema |
| `--sf-gradient--color-2` | Definido pelo tema |
| `--sf-gradient--color-3` | Definido pelo tema |
| `--sf-gradient--angle` | `90deg` |

## Como usar

### Escolhendo um utilitário

| Classes | Gradiente |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Linear em direção a um lado ou canto |
| `gr-line-2`, `gr-line-3` | Linear no ângulo definido pelo `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | Do centro para as bordas |
| `gr-conic-2`, `gr-conic-3` | Em torno do centro |
| `bg-none` | Remover a imagem de fundo |

O `bg-gradient-to-*` preenche as paradas que faltam e funciona com duas ou três cores. Para o `gr-*`, o número no nome da classe dá a contagem de paradas.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### ângulo personalizado

Defina o ângulo para o `gr-line-*` com uma variável no CSS do projeto:

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## Limitações

- Um gradiente requer uma cor inicial (`from-*` ou `gr1-*`).
- Os prefixos de ponto de paragem estão disponíveis apenas para o `gr-*`. As classes `bg-gradient-to-*` e `bg-none` não têm nenhum.
- As classes de gradiente configuram o `background-image`, substituindo qualquer imagem de fundo no mesmo elemento.

## Veja também

- [Pontos de cor do gradiente](/pt-br/utilities/background/background-gradient-stops/)
- [Gradiente de fundo](/pt-br/utilities/background/background-gradient-background/)
- [Recorte do fundo](/pt-br/utilities/background/background-clip/)
