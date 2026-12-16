---
title: "Posição de leitura"
description: "Use SF.readingPosition para preservar a posição de leitura em um fluxo, registro ou conversa e detectar a proximidade das bordas de rolagem."
---

# Posição de leitura

Um feed, log ou conversa pode carregar o histórico acima do leitor e receber novos itens abaixo. O `SF.readingPosition` mantém o conteúdo sendo lido no lugar. Permite que uma coluna siga novos itens quando o leitor já estava no fundo e solicite outro lote perto de uma borda. O [Alimentação](/pt-br/smart/content/list-feed/) e o [Lista](/pt-br/smart/content/list/) usem este comportamento.

## Como usar

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // histórico acima, mantendo a posição de leitura
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // acompanha o novo item apenas quando a pessoa já está no fim
```

| Membro | Comportamento |
|:---|:---|
| `create(scroller, {nearEnd, nearStart, onStart})` | Cria um controlador para uma região de rolamento. `nearEnd` é a distância em pixels que ainda conta como sendo a parte inferior (predefinida 96). `nearStart` é a distância do topo (predefinida 240) na qual chamar `onStart`. |
| `watchEdge(sentinel, callback, {root, margin})` | Assista a um marcador na borda e chama `callback` quando ele vem dentro do `margin` (por padrão `200px`). Retorna uma função que para a observação. |
| `scrollerOf(node)` | Devolve o ancestral verticalmente rolando mais próximo, ou `null` se a página em si rolar. Passe o resultado como `root`. |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | Padrão de 96, 240 e `'200px'`, respectivamente. |

No controlador, `atEnd()` e `atStart()` verificam a proximidade das bordas. Use o `keep(mutate)` para alterar o conteúdo enquanto preserva a posição visível. Ligue para o `toEnd({instant, settle, then})` para deslocar até o fim da próxima moldura, sem problemas, a menos que o `instant` esteja definido. Ligue para o `check()` no desloque. Use o `hold()` e o `release()` para suspender e retomar as notificações de início de lista. A propriedade `element` contém a região de desloque e pode ser reatribuída.

## Disponibilidade

Disponível a partir do Core assim que o `core.js` correr.

## Exemplo

Na coluna de mensagem, adicione um novo item na parte inferior. Se você tiver percorrido para cima, a sua posição de leitura permanece a mesma. Adicione histórico no topo para prepará-lo enquanto mantém o conteúdo atual em vista. Percorrer perto da parte superior para ver o `onStart` no registro.

:::example {id="guide/functions/reading-position" label="Posição de leitura" preview=sandbox log_console=true}
:::

## Casos especiais

- Uma coluna que ainda não foi renderizada conta como no final.
- O `toEnd` rola sem problemas a menos que o usuário tenha ativado o `prefers-reduced-motion: reduce`, nesse caso ele pula imediatamente.
- Após a substituição de uma coluna, o `toEnd({settle: true})` mantém o `onStart` em uma moldura, para que uma posição temporária no topo não solicite histórico mais antigo.
- Cada chamada para o `check()` perto do início invoca o `onStart`. O chamador rastreia se um pedido já está em voo.
- Sem o `IntersectionObserver`, o `watchEdge` não faz nada. Mantenha disponível um botão. Mostrar mais.

## Veja também

- O [Alimentação](/pt-br/smart/content/list-feed/) fornece um feed com carga incremental.
- O [Lista](/pt-br/smart/content/list/) preserva o lugar do leitor durante as atualizações.
