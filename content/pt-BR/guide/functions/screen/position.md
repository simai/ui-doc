---
title: "Posicionamento por âncora"
description: "Use SF.Position para alinhar um painel flutuante a um botão ou campo e mudar sua posição perto das bordas para mantê-lo visível."
---

# Posicionamento por âncora

As suspensões, menus, seletores de datas e dicas de ferramentas do Framework estão abertas no lado solicitado do gatilho. Eles podem virar para uma borda da janela e deslocar-se para dentro para ficar na tela. O `SF.Position` dá aos painéis do projeto o mesmo comportamento e mantê-los ancorados durante o desloque e redimensionamento.

## Como usar

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // recalcula agora
anchored.side;             // o lado em que o painel foi posicionado
anchored.stop();           // libera o painel
```

| Opção | Comportamento |
|:---|:---|
| `side` | Lado do ancla: `block-end` (abaixo, o padrão), `block-start`, `inline-start` ou `inline-end`. Espelho dos lados em linha no texto de direita a esquerda. |
| `align` | Alineamento ao longo da âncora: `start` (por padrão), `center` ou `end`. |
| `offset` | Distância da âncora como contagem de pixels ou comprimento CSS, incluindo uma variável CSS. Padrão para `var(--sf-space-1\/4)`. |
| `alignmentOffset` | Desviar ao longo da borda da âncora. |
| `padding` | Espaço das bordas da janela. Padrão para `var(--sf-space-1\/2)`. |
| `flip`, `shift` | Vire para o outro lado se o painel não se encaixar, e mude-o para o viewport. Ambos estão ativados por padrão. |
| `matchWidth` | Combinar a largura do painel com a largura da âncora. |
| `fitHeight` | Limite a altura do painel ao espaço disponível da área de visualização. Activado por padrão. |
| `autoUpdate` | Acompanhar o desloque e as alterações de tamanho. Activado por padrão. |
| `topLayer` | Mova o painel para a camada superior da página. Activado por padrão. |
| `onPosition({side, placement, x, y})` | Chamada após cada cálculo de posição. |

O `anchor` retorna o `{update(), stop(), side}`. Enquanto ancorado, o atributo painel .s `data-sf-side` identifica o seu lado atual. O `stop()` restaura estilos modificados pelo posicionamento e remove o painel da camada superior.

Use o `resolveLength(value, context)` para converter um comprimento CSS em pixels. `logicalSide` e `physicalPlacement` convertam entre lados lógicos e colocação física. A implementação do `anchor` usa `anchorReference`, `referenceRect` e `liftToTopLayer`.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

O painel está ancorado ao botão uma vez. Desloque o quadro para vê-lo siga o botão, vire acima dele perto da parte inferior e desloque-se para dentro perto da borda direita. O painel mostra o lado escolhido pelo último cálculo. A aba JavaScript mostra a chamada única do `SF.Position.anchor`.

:::example {id="guide/functions/position" label="Posicionamento por âncora" preview=sandbox log_console=true}
:::

## Casos especiais

- Uma âncora sem uma caixa de limites própria, como um `sf-button` com `display: contents`, é medida usando o seu conteúdo renderizado.
- O `anchor` lança um `TypeError` se a âncora não for um elemento ou o painel não for um elemento HTML. Um lado desconhecido ou alinhamento faz com que o `update()` seja rejeitado com um `TypeError`.
- A posição respeita os limites de altura e largura do painel CSS. Pode reduzi-los ainda mais para se ajustar à janela.

## Veja também

- [Janelas e painéis](/pt-br/guide/smart-components/layers/) explica a ordem da camada superior e do painel.
- O [Popover](/pt-br/smart/overlays/popover/) fornece um painel ancorado pronto.
