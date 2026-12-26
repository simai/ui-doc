---
title: "Visibilidade"
description: "Oculte um elemento preservando seu espaço no layout ou torne-o visível novamente."
---

# Visibilidade

As classes `visible` e `invisible` configuram `visibility`. Um elemento invisível não é pintado nem clicável, mas ocupa espaço, por isso os vizinhos permanecem no lugar. Use estas classes para alternar a visibilidade sem alterar o layout.

## Exemplo

Em cada exemplo, o segundo bloco tem a classe mostrada na etiqueta. Para comparação, o terceiro exemplo usa o [`hidden`](/pt-br/utilities/layout/display/), que remove tanto o elemento como o seu espaço.

:::example {id="utilities/layout/visibility" label="Visível, Invisível e Escondido"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:visible`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Esconder um elemento sem mudar os seus vizinhos

O `invisible` deixa o espaço do elemento vazio. Use-o quando o layout deve permanecer estável, como por exemplo para um botão que aparece depois de o usuário fazer uma seleção.

```html
<button type="button" class="invisible">Salvar</button>
```

### Mostrar um elemento nos pontos de paragem selecionados

`visible` sobrepõe o `invisible`. Um prefixo de ponto de paragem aplica a classe a partir dessa largura da janela para cima:

```html
<div class="invisible md:visible">Visível a partir de md</div>
```

### Escolha entre invisível, oculto e somente sr

- O `invisible` esconde o elemento e preserva o seu espaço.
- O [`hidden`](/pt-br/utilities/layout/display/) esconde o elemento e remove o seu espaço.
- O [`sr-only`](/pt-br/utilities/interactivity/sr-only/) oculta visualmente o elemento enquanto o mantém disponível para os leitores de tela.

## Limitações

- O `invisible` também esconde o elemento dos leitores de tela e evita o foco do teclado.
- Um descendente com `visible` permanece visível dentro de um pai com `invisible`.
- Esta família não tem variantes de estado como `hover:visible`.

## Veja também

- [Modo de exibição](/pt-br/utilities/layout/display/)
- [Conteúdo visualmente oculto](/pt-br/utilities/interactivity/sr-only/)
- [Opacidade](/pt-br/utilities/filters/opacity/)
