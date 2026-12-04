---
title: "Ícone de destaque"
description: "Destaque o tema de um cartão, um status ou um estado vazio com um ícone sobre fundo colorido."
profile: reference
---

# Ícone de destaque

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Um ícone de destaque coloca um [ícone](/pt-br/components/content/icons/) em um fundo colorido para introduzir um cartão, seção, estado ou estado vazio. Use um no início de um bloco de conteúdo. Um ícone dentro de uma linha de texto ou botão não precisa de fundo separado.

## Exemplo

:::example {id="components/featured-icon/overview" label="Ícone de destaque"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: `<span class="sf-featured-icon">` contendo o ícone `<i class="sf-icon">`.

- Sem modificadores, o fundo é um círculo cinza `--sf-surface-container` com um ícone `--sf-on-surface-variant` mudo no tamanho `1`. As cores primárias e outras são opcionais. Cada modificador controla um aspecto da aparência.
- A diferença entre o ícone e o texto adjacente é de 12 px (`gap-1/2`), ou 8 px nos telefones e em regiões compactas.
- O elemento de fundo define o tamanho e a cor do ícone. Omite classes de tamanho no `sf-icon`.

## Variantes

### Aparência

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [Referência](#classes)

Para a maioria dos cartões, use o tom suave padrão `sf-featured-icon--soft`. Para um único destaque principal, use `sf-featured-icon--solid`, com preenchimento sólido na cor da função escolhida. Os nomes antigos `--medium`, `--light`, `--mid`, `--modern` e `--elevated` usam o tom suave, enquanto `--dark` usa preenchimento sólido. Todos constam em `SF.deprecations` e continuam disponíveis até 2027-01-01. O ícone não tem sombra.

:::example {id="components/featured-icon/tones" label="Tom suave e preenchimento sólido"}
:::

### Cor

Selecione a cor do papel: `primary` para o tema do produto, `neutral` para uma seção neutra, ou `info`, `success`, `warning` e `error` para status.

:::example {id="components/featured-icon/colors" label="Cores do ícone de destaque"}
:::

### Forma

`sf-featured-icon--circle`, `sf-featured-icon--square` • [Referência](#classes)

O `sf-featured-icon--circle` é a forma circular padrão. O `sf-featured-icon--square` rodeia os cantos com um raio apropriado ao tamanho e funciona bem em cartões retangulares.

:::example {id="components/featured-icon/shapes" label="Fundos circulares e quadrados"}
:::

### Tamanho

Tamanhos `1/3`, `1/2`, `1`, `2` e `3` ajustam o espaçamento interno, o tamanho dos ícones e o raio quadrado do canto juntos. Escolha o tamanho do título adjacente.

:::example {id="components/featured-icon/sizes" label="Tamanhos do ícone de destaque"}
:::

## Acessibilidade

- Se o texto adjacente transmitir o significado, esconda todo o elemento de fundo com o `aria-hidden="true"`.
- Dê um ícone independente significativo `role="img"` e um nome curto via `aria-label`. Manter o seu `sf-icon` interno oculto.
- Pares de cores de status com uma etiqueta ou texto adjacente.
- No modo de alto contraste, o fundo usa a cor de fundo do sistema com uma borda na cor do texto.

:::example {id="components/featured-icon/accessibility" label="Ícones decorativos e informativos"}
:::

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-featured-icon` |
| Modificadores | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| Tamanhos | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas da tabela, e o componente as utiliza para controlar sua aparência. Os nomes e a estrutura podem mudar. Para personalizar o projeto, use os tokens compartilhados. Para alterar a apresentação interna de um componente inteligente, use seu template (consulte [Variáveis dos componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-featured-icon`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## Veja também

- [Ícones](/pt-br/components/content/icons/)
