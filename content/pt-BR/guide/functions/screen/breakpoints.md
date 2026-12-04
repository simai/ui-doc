---
title: "Pontos de interrupção"
description: "Use SF.breakpoints para criar consultas de mídia com a escala de larguras do Framework, observar uma MediaQueryList e verificar a largura da área de visualização."
---

# Pontos de interrupção

Os estilos Framework mudam nos pontos de interrupção `sm`, `md`, `lg`, `xl` e `xxl`. O `SF.breakpoints` expõe os mesmos limiares aos scripts. Um componente que precisa detectar uma página estreita pode usar a mesma escala que os seus estilos, incluindo no ponto de interrupção exato.

## Como usar

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // indica se a página está larga
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| Membro | Comportamento |
|:---|:---|
| `ladder` | A largura do ponto de parada no rem, como usado em folhas de estilo. |
| `query(name, {below})` | Devolve uma consulta de mídia que corresponde à largura dada e maior. Com o `below: true`, a largura corresponde a um ponto de interrupção, como o `breakpoint-max` em estilos. |
| `media(name, {below, view})` | Retorna a consulta `MediaQueryList`. Ouça as alterações para aprender quando a largura cruzar o limiar. Defina o `view` na janela para medir. Padrãos para a janela atual. |
| `matches(name, {below})` | Devolve o `true` se a janela atual corresponder à consulta. |

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

O exemplo mostra os pontos de interrupção que atualmente correspondem e se atualizam quando a largura muda. Abra-o na tela cheia e mude entre as larguras do telefone, tablet e desktop. O registro registra cada alteração.

:::example {id="guide/functions/breakpoints" label="Pontos de interrupção" preview=sandbox log_console=true}
:::

## Casos especiais

- Para um nome desconhecido de ponto de interrupção, `query` e `media` retornam `null`, e `matches` retorna `false`. Um nome desconhecido nunca cria uma consulta que sempre corresponda.
- A largura é medida contra a janela do documento. No exemplo, esta é a largura da moldura.

## Veja também

- O [Tamanho adaptativo](/pt-br/guide/size-and-type/adaptive-sizing/) descreve como os estilos mudam com a largura.
- O [Utilitários e layout](/pt-br/guide/utilities/) cobre os prefixos de ponto de parada para as classes.
