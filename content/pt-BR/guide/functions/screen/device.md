---
title: "Layout do dispositivo e tipo de ponteiro"
description: "Use SF.device para definir o layout conforme a largura disponível, distinguir tipos de ponteiro e filtrar itens pela configuração devices."
---

# Layout do dispositivo e tipo de ponteiro

`SF.device` responde a duas perguntas separadas do [Diretrizes da tela táctil](/pt-br/guide/size-and-type/touch-screens/). Qual **layout** o componente usa, `phone` ou `desktop`? Qual **pointer** tem a página, `coarse` (toque sem mouse) ou `fine`? Os componentes também podem usar este API para filtrar itens marcados com `devices`.

## Como usar

```js
SF.device.layoutOf(element);          // 'phone' quando o elemento dispõe de menos de 600 px, ou 'desktop' nos demais casos
SF.device.pointer();                  // 'coarse' ou 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // itens visíveis em celulares
SF.device.markDevices(items, {nowrap: ['desktop']});       // pontos de interrupção personalizados do componente
```

| Membro | Comportamento |
|:---|:---|
| `PHONE_BELOW` | `600`. Um componente usa o layout `phone` quando a sua largura disponível está abaixo deste limiar em pixels. |
| `LAYOUTS` | Os nomes do layout, `['phone', 'desktop']`. |
| `COARSE_QUERY` | A consulta de mídia `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | Para um elemento, usa a largura disponível para ele. Para um número, usa essa largura. Devolve uma string explícita `phone` ou `desktop` inalterada. |
| `layoutOfWidth(width)` | Devolve o layout para uma largura. Uma largura zero ou faltando, como para um elemento antes do layout, dá o `desktop`. |
| `layoutPlace(element)` | Devolve o elemento em si ou o seu ancestral mais próximo com o `container-type`, incluindo através de uma raiz de sombra. Devolve o `null` para a página. |
| `watchLayout(element, callback)` | Chamadas `callback(layout)` quando o layout muda, sem chamada inicial. Retorna uma função `stop()`. |
| `pointer()` | Devolve o `'coarse'` quando o `COARSE_QUERY` combina e o `'fine'` senão. |
| `watchPointer(callback)` | Chama o `callback(pointer)` para mudanças no ponteiro. Devolve o `stop()`. |
| `devicesOf(item)` | Devolve os layouts do item a partir de seu array `devices` ou cadeia separada pelo espaço, ignorando nomes desconhecidos. Devolve o `null` para um item visível em toda parte. |
| `inLayout(item, layout)` | Devolve se o item está visível no layout. |
| `itemsInLayout(items, layout, {options})` | Devolve itens visíveis, filtrando `items` ninhado também. Com `options: true`, também filtra `options`. Preserva os itens de entrada. |
| `markDevices(items, marks)` | Aplica os valores padrão do componente, como `{id: ['desktop']}`, de um objeto ou `Map` para itens sem o seu próprio `devices`. Inclui itens ninhos. As configurações fornecidas pelo autor têm prioridade. Devolve novos itens. |

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr. Lançamentos antes do `core.runtime` 1.69.0 faltar este objeto. Marque o `window.SF?.device` quando suportar os lançamentos mais antigos.

## Exemplo

Use os botões para definir a largura do contêiner em 320, 480 ou 720 pixels. Quando a largura real atinge 600 pixels, o layout muda de `phone` para `desktop`. Em um dispositivo com tela sensível ao toque e sem mouse, o indicador de ponteiro mostra `coarse`.

:::example {id="guide/functions/device" label="Disposição e ponteiro" preview=sandbox log_console=true}
:::

## Casos especiais

- Um componente numa barra lateral estreita usa o layout `phone` mesmo em uma página ampla.
- Um host que já conhece seu layout pode passar o nome do layout diretamente, como o atributo `device` faz no [Configurações](/pt-br/smart/navigation/settings/#telefone-e-área-de-trabalho).
- O módulo é apátrida. Uma cópia em bundle com um conjunto de componentes produz o mesmo resultado que o Core.

## Veja também

- O [Telas de toque](/pt-br/guide/size-and-type/touch-screens/) explica as diretrizes de layout e entrada.
- [Pressão longa](/pt-br/guide/functions/screen/long-press/) cobre `SF.longPress`.
- [Pontos de interrupção](/pt-br/guide/functions/screen/breakpoints/) expõe os limiares de largura da área de visualização aos scripts.
