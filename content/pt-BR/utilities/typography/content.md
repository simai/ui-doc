---
title: "Conteúdo"
description: "Mostre ou oculte os pseudoelementos ::before e ::after definindo content como uma string vazia ou como none."
---

# Conteúdo

Estas classes configuram o `content` no `::before` e `::after`. Use o `*-none` para remover o pseudo- elemento decorativo de um componente, ou o `*-empty` para mostrar um desenho com apenas um fundo, borda ou dimensões.

## Exemplo

Os estilos `demo-badge` e `demo-dot` desenham um pseudo- elemento `::before`. O `before-none` remove o distintivo . O `before-empty` mostra o ponto. Sem o `content`, o pseudo- elemento não aparece.

:::example {id="utilities/typography/content" label="before-none e before-empty"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Um pseudo- elemento aparece apenas quando tem `content`. Uma string vazia (`''`) cria um sem texto. Seus estilos determinam a sua aparência:

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">Online</span>
```

`before-none` e `after-none` removem um pseudo- elemento adicionado por um estilo de componente ou projeto sem alterar o estilo original.

## Limitações

- Estas classes definem apenas `content`. Use seus próprios estilos para tamanho, cor e posição.
- Os leitores de tela podem anunciar texto em `content`. Mantenha o texto significativo no marcador e reserve pseudoelementos para a decoração.
- Um estilo sem camadas que define o `content` sobrepõe estas classes na camada de utilitários.

## Veja também

- [Camadas de cascata](/pt-br/guide/colour/cascade-layers/)
