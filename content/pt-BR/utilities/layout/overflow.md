---
title: "Transbordamento"
description: "Escolha entre exibir, recortar ou permitir a rolagem do conteúdo que ultrapassa as dimensões do elemento."
---

# Transbordamento

As classes `overflow-*` definem o `overflow` para ambos os eixos, ou `overflow-x` e `overflow-y` para os eixos individuais. Use-os em listas, tabelas, painéis e cartas com uma largura ou altura limitada quando o seu conteúdo pode exceder o espaço disponível.

## Exemplo

### Ambos os eixos

Todos os exemplos usam a mesma altura e texto. A etiqueta acima de cada um mostra a sua classe.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto e overflow-scroll"}
:::

### Único eixo

As classes `-x-` e `-y-` controlam um único eixo. Estes exemplos mostram uma linha larga que rola horizontalmente e uma lista que rola verticalmente.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* e overflow-y-*"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

[Condições](/pt-br/guide/utilities/conditions/): a largura da janela — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; estados — nenhum. Exemplo: `sm:overflow-auto`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Escolha um valor

- O `overflow-visible` é o padrão. O conteúdo se estende além do elemento e pode sobrepor-se aos seus vizinhos.
- O `overflow-hidden` clipe excede conteúdo sem mostrar barras de rolagem. Use-o para cartões de imagem arredondados ou para clipe de camadas decorativas.
- O `overflow-auto` mostra uma barra de rolagem apenas quando o conteúdo transborda. Use-a para a maioria das áreas de rolagem.
- O `overflow-scroll` sempre fornece barras de rolagem, mesmo quando o conteúdo se encaixa. A reserva do espaço da barra de rolagem mantém a disposição estável à medida que o conteúdo muda. Nos sistemas com barras de rolagem superpostas, como o macOS por padrão, a barra de rolagem aparece apenas enquanto se desloca.

### Rolar uma tabela larga

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### Painel de altura fixa deslocada

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### Desloque em pontos de paragem selecionados

Um prefixo da janela aplica-se à largura especificada e acima:

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## Limitações

- Se um eixo usa um valor diferente do `visible`, o navegador calcula o `visible` no outro eixo como `auto`. A combinação do `overflow-x-hidden overflow-y-visible` permite, portanto, a deslocação vertical e o conteúdo de clipes transbordantes.
- A recortação e o rolagem requerem uma dimensão limitada. Defina uma altura ou largura na área.
- Faça uma área de teclado recorrente acessível quando não tiver descendentes focados. Adicione o `tabindex="0"` e um rótulo acessível.
- Qualquer valor que não seja o `overflow-visible` clipes sombras e partes descendentes sobressalindo nas bordas do elemento, incluindo dicas e menus absolutamente posicionados.
- Esta família não tem prefixos de estado.

## Veja também

- [Comportamento da rolagem](/pt-br/utilities/overscroll/overscroll-behavior/)
- [Troncação de texto](/pt-br/utilities/typography/text-overflow/)
- [Proporção](/pt-br/utilities/layout/aspect-ratio/)
