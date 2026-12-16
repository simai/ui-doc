---
title: "Eventos do ponteiro"
description: "Permita que eventos de mouse e toque atravessem um elemento ou volte a fazê-lo responder ao ponteiro."
---

# Eventos do ponteiro

`pointer-events-none` e `pointer-events-auto` definem `pointer-events`. Um elemento passa por cliques, passa pelo paira e toca para o elemento abaixo ou recebe esses eventos em si. Use estas classes para camadas decorativas sobre botões e links.

## Exemplo

Cada botão tem uma superposição translúcida. Passe por cima dele. A camada com `pointer-events-none` permite que o ponteiro alcance o botão. O que tem `pointer-events-auto` intercepta-o.

:::example {id="utilities/forms/pointer-events" label="Superposição acima de um botão"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

Para nomes de classe anteriores e suas substituições, consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

Deixe que os eventos ponteiros passem por camadas decorativas, tais como gradientes, destaques e bordas, para que os links e botões abaixo ainda funcionem:

```html
<div class="relative">
  <a href="/catalog/">Catálogo</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

O `pointer-events-none` é herdado. Aplica o `pointer-events-auto` a um descendente para deixar que esse elemento receba eventos ponteiros novamente.

O nome da classe corresponde à propriedade CSS: `pointer-events-*`. Os nomes antigos `pointer-event-none` e `pointer-event-auto` funcionam até 2027-01-01.

## Limitações

- O elemento permanece acessível ao teclado com Aba e Enter. Use o `disabled` para um botão desabilitado ou o `inert` para um bloco.
- Um elemento com `pointer-events-none` também perde seus estilos `hover:` e cursor `cursor-*`.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Cursor](/pt-br/utilities/interactivity/cursor/)
- [Gestos de toque](/pt-br/utilities/interactivity/touch-action/)
- [Opacidade](/pt-br/utilities/filters/opacity/)
