---
title: "Propriedade de transição"
description: "Anime um grupo de propriedades, como cores, sombras, transformações ou dimensões, usando a duração e a curva de transição do tema."
---

# Propriedade de transição

As classes `transition-*` escolhem quais propriedades seguem a transição e definem a duração e a facilidade do tema. Use-as para alterações de cor, sombra, transformação ou tamanho ao passar o ponteiro, foco ou uma mudança de classe.

## Exemplo

### Grupos de propriedades

Passe sobre as amostras. Cor do texto, borda, sombra e escala todas as alterações. A etiqueta identifica a classe. Apenas as propriedades que inclui a transição sem problemas. As outras mudam imediatamente.

:::example {id="utilities/animation/animation-transition-property" label="Propriedades que transicionam"}
:::

### Dimensões

Passe sobre a barra ou foque-a com a Aba para aumentar a sua largura e altura. Apenas a dimensão nomeada pela classe transições suavemente.

:::example {id="utilities/animation/animation-transition-property-size" label="Transições de largura e altura"}
:::

### Largura da porta de visualização

Um prefixo da janela aplica a classe na largura especificada e acima. Redimensione a janela: a cor muda instantaneamente em telas estreitas e transições suavemente do `md` para cima.

:::example {id="utilities/animation/animation-transition-property-responsive" label="Viewport-dependent transition"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:transition-none`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## Como usar

### Escolha um grupo de propriedades

Exceto para `transition-none`, cada classe usa `--sf-duration-normal` (0, 3 s) e a curva `--sf-ease-move`.

| Classe | Propriedades que transicionam |
| :--- | :--- |
| `transition` | Cores, opacidade, sombra, transformação e filtros |
| `transition-colors` | Texto, fundo, borda, sublinhar, preencher e traçar cores |
| `transition-opacity` | Opacidade |
| `transition-shadow` | Sombra |
| `transition-transform` | Transformar |
| `transition-all` | Todas as propriedades |
| `transition-none` | Não há propriedades. Desabilita a transição. |

Um grupo estreito reduz o trabalho do navegador e torna o resultado mais previsível do que `transition-all`. Apenas as propriedades pretendidas animam.

```html
<button type="button" class="transition-colors hover:color-primary">Botão</button>
<div class="transition hover:shadow-overlay hover:scale-105">Cartão</div>
```

### Dimensões e flexão

| Classe | Propriedades que transicionam |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | Largura, altura ou ambos |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | Constrangimentos do `max-*` |
| `transition-flex`, `transition-flex-basis` | `flex` e `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

Use o `transition-layout` para painéis que intercambiam entre uma largura fixa e o `flex-1`.

### Alterar a duração

Os tokens definem a duração e a flexibilização da classe. Sobrepasse-os em um bloco individual para personalizar a sua transição:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limitações

- `duration-*` e `ease-*` definem as mesmas propriedades que `transition-*` com igual especificidade. A ordem da folha de estilo determina o resultado. Use os tokens para personalizar a duração e a flexibilização de um elemento com `transition-*`.
- Uma transição suave requer endpoints numéricos. As transições para ou desde `auto`, `fit-content` ou `max-content` passam para o valor final.
- Estas classes não respondem à preferência reduzida de movimento do sistema (`prefers-reduced-motion`).
- Esta família não tem prefixos de estado.

## Veja também

- [Duração da transição](/pt-br/utilities/animation/animation-transition-duration/)
- [Função de temporização da transição](/pt-br/utilities/animation/animation-transition-timing-function/)
- [Atraso da transição](/pt-br/utilities/animation/animation-transition-delay/)
- [Escala](/pt-br/utilities/transform/transform-scale/)
