---
title: "Tipo dos marcadores de lista"
description: "Use um marcador circular ou uma numeração na lista, ou oculte os marcadores."
---

# Tipo dos marcadores de lista

Use o `list-disc` para os marcadores circulares, o `list-decimal` para os números ou o `list-none` para esconder o marcador. Use o `list-none` para listas estilizadas como menus, etiquetas ou cartões.

## Exemplo

A classe muda o marcador independentemente da etiqueta. O exemplo mostra um `ol` com marcadores circulares e um `ul` com números.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Escolha a etiqueta para o seu significado. Use o `ol` quando a ordem importa e o `ul`. A classe muda apenas a aparência do marcador.

```html
<ul class="list-none p-0 flex gap-2">
  <li>Início</li>
  <li>Catálogo</li>
</ul>
```

O `list-none` mantém o espaçamento interno reservado para o marcador. Remova-o com o `p-0`.

## Limitações

- O Safari com VoiceOver não anuncia uma lista com o `list-style-type: none` como lista. Adicione o `role="list"` ao `ul` ou `ol` se esse anúncio importar.
- Esta família não tem largura de tela ou prefixos de estado.

## Veja também

- [Posição dos marcadores de lista](/pt-br/utilities/typography/list-style-position/)
