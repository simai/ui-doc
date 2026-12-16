---
title: "Alinhamento vertical"
description: "Alinha um elemento em linha com a linha de base, o topo, o meio ou o fundo de uma linha de texto."
---

# Alinhamento vertical

Estas classes definem a posição vertical de um elemento ou célula de tabela em linha. Alinha-o com a linha de base, no topo, no meio ou no fundo, ou usam o posicionamento de superscritos ou subscritos. Use-os para ícones e imagens em linha ou para células de tabela.

## Exemplo

### Posição em uma linha

O quadrado é um elemento inline em uma linha de texto. O fundo mostra a altura da linha.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### Superscritos e subscritos

O `text-sup` levanta um elemento como um superscrito. O `text-sub` o abaixa como um subscrito.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup e text-sub"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Aplicar a classe diretamente ao elemento inline:

```html
<p>Salvo <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">Célula alinhada ao topo da linha da tabela</td>
```

Use `sup` e `sub` para sobrescritos e subscritos significativos em fórmulas ou unidades. Use `text-sup` e `text-sub` para posicionamento visual.

## Limitações

- Estas classes aplicam-se a elementos e células de tabela em linha. Use `items-*` e `self-*` para alinhar itens em contêineres flex e grid.
- `text-sup` e `text-sub` preservam o tamanho da fonte. Adicione `text-1/2` para fazer o texto menor.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Alinhamento do texto](/pt-br/utilities/typography/text-align/)
