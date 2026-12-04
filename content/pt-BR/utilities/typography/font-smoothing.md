---
title: "Suavização da fonte"
description: "Escolha a suavização em escala de cinza ou o comportamento padrão das fontes do sistema no macOS."
---

# Suavização da fonte

Estas classes controlam a suavização da fonte nos navegadores macOS. Use o `antialiased` para texto de luz em um fundo escuro. A suavização em escala de cinzas faz com que pareça mais fina e afiada.

## Exemplo

O mesmo texto de luz aparece em um fundo escuro em ambos os exemplos. A diferença é visível nos navegadores macOS. Em outros sistemas, os exemplos parecem idênticos.

:::example {id="utilities/typography/font-smoothing" label="antialiased e suavização"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

O `antialiased` permite a suavização em escala de cinzas. O `smoothing` restaura o padrão do navegador. As elementos filhos herdam a configuração, para que você possa aplicá-la a um contêiner, como um painel escuro:

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## Limitações

- `-webkit-font-smoothing` e `-moz-osx-font-smoothing` só funcionam no macOS. As classes não têm efeito no Windows, Linux, iOS ou Android.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Peso da fonte](/pt-br/utilities/typography/font-weight/)
