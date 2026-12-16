---
title: "Camada do editor"
description: "Mostre os contornos dos blocos, os rótulos, a barra de ações, os pontos de inserção e a árvore de estrutura sobre a página que está sendo editada."
---

# Camada do editor

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

O overlay de editor permite que os usuários editem uma página no local. Sobre uma página renderizada a partir de uma composição Document, exibe linhas de hover e seleção, rótulo de bloco e marcadores, barra de ferramentas de ação, ponto de inserção entre blocos e uma árvore de estrutura para navegação por teclado. O overlay deixa a página renderizada inalterada, portanto, a página publicada é a mesma, seja o editor aberto ou fechado.

## Exemplo

:::example {id="smart-components/composition-overlay/overview" label="Selecione um bloco"}
:::

## Marcação

Coloque o elemento hospedeiro antes do canvas e identifique o canvas com o atributo `for`:

```html
<sf-editor-overlay for="canvas" label="Estrutura da página"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">Sobre a empresa</h3>
  </section>
</div>
```

O canvas contém HTML produzido por `SF.Composition.render`. Cada nó Document possui um atributo `data-sf-composition-id`. Defina `for` no canvas `id`, ou passe o canvas explicitamente com `attach({canvas})`. O Loader do SIMAI Framework carrega a sobreposição apenas quando as páginas contêm `sf-editor-overlay`. Aguarde `customElements.whenDefined('sf-editor-overlay')` antes de chamar seus métodos.

Coloque o overlay antes do canvas dentro da mesma região scrollável. A árvore então vem primeiro na ordem `Tab`, e os contornos e a barra de ferramentas rolam junto com o conteúdo. O overlay é um bloco de tamanho zero. Um pai flex ou grid com `gap` ainda adiciona um espaço para ele, então um bloco regular é um pai melhor.

Passe o Document com `setDocument({document, options: {describe}})`. Retorne o rótulo e os badges do nó do `describe(node)` como `{label, badges}`. Por exemplo, use `{label: 'Header', badges: ['Shared']}` para um bloco reutilizado em páginas. Sem rótulo, a sobreposição exibe o rótulo do nó do `id`. Exibe até quatro badges.

## Comportamento

### Ações

Use `setActions({actions})` para especificar até 16 ações para o nó selecionado. Cada ação exige apenas um `label` e um `id` correspondente a `^[a-z][a-z0-9-]{0,63}$`.

A barra de ferramentas começa com o ícone e o nome do bloco selecionado do `describe(node)` (`{label, icon}`). Nomes longos terminam com um elipse. O resumo não possui rótulo acima dele. A aplicação abre as configurações do bloco em seu painel lateral em resposta a uma ação como “Configurações”.

- `icon` seleciona um ícone para um tamanho `1/2` `sf-icon-button` (32 px, ou 44 px em celulares). O botão obtém o nome acessível a partir de `label`, e seu tooltip exibe o rótulo e o atalho. Ações sem ícone aparecem no menu Mais.
- `priority` determina quais grupos entram em Mais quando o espaço é limitado. Grupos inteiros se movem juntos. Grupos sem número movem-se primeiro, seguidos pelos grupos com número em ordem decrescente. Um grupo com `"pin"` e a alça permanecem sempre visíveis.
- `shortcut` define as teclas mostradas no rótulo, tais como `⌥↑`, `⌥↓`, `⌘D`, `⌫` ou `Enter`. Enquanto o foco está no tree, toolbar ou frame, o atalho invoca a ação correspondente para o nó selecionado. `⌘` significa Command ou Control, e `⌫` significa Backspace ou Delete.
- `disabled` dims a button in place and disables its shortcut. Adjacent buttons keep their positions.
- `tone: 'danger'` altera a cor de hover apenas.
- Uma ação com o ícone `drag_indicator` atua como a alça do bloco (veja “Inserção e movimentação”).

Em celulares (abaixo de `sm`, 32rem), a barra de ferramentas torna-se uma faixa no fundo da tela com botões de 44 px e um “+” que adiciona um bloco após a seleção. Essa faixa não possui alça de arraste.

Ativar um botão envia `sf-editor-overlay-apply` com `{action, scope: 'entry', ids}`. A aplicação decide como aplicar a ação ao nó. A barra de ferramentas atualiza os botões no local por `id`. Chamadas repetidas de `setActions` preservam o foco e o tooltip, assim você pode chamá-la após cada mudança.

O atributo `placement` posiciona a barra de ferramentas. Com `top` (padrão), ela fica acima do bloco, alinhada à direita. Isso funciona em qualquer largura e mantém o bloco visível. Para deixar espaço acima do primeiro bloco, adicione preenchimento superior à região scrollável no mínimo igual à altura da barra de ferramentas (40 px) mais o espaçamento. Caso contrário, a barra de ferramentas fica abaixo desse bloco. Use `side` quando o aplicativo geralmente possui espaço ao lado do bloco. Se a barra de ferramentas não caber lá, ela se move acima do bloco. Para um bloco mais alto que a tela, a barra de ferramentas fica aderida à borda da região, enquanto o bloco permanece visível.

Selecione um parágrafo e use a barra de ferramentas para movê-lo, duplicá-lo ou excluí-lo. Os atalhos de teclado correspondentes são `⌥↑`, `⌥↓`, `⌘D` e `⌫`. O botão de movimentação fica opaco no local quando o parágrafo não pode ser movido mais naquele sentido.

:::example {id="smart-components/composition-overlay/actions" label="Barra de ferramentas de ação para o bloco selecionado" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### Seleção de nós

Selecionar um nó com mouse, teclado ou `select({id})` envia `sf-editor-overlay-select` com `{ids, id}`. O elemento hospedeiro também recebe `node_id`. Uma seleção `null` remove a seleção. Use `select({id, options: {emit: false}})` para selecionar um nó silenciosamente, por exemplo quando o painel do aplicativo inicia a seleção.

Ao passar o mouse, exibe uma borda de 1 px. Ao selecionar, exibe uma borda de 2 px. Nenhum dos dois adiciona preenchimento ou tons, então o conteúdo parece como será quando publicado.

Clicar novamente em um nó selecionado, fazer um clique duplo em um nó, ou pressionar `Enter` em um nó de árvore envia `sf-editor-overlay-open` com um `trigger` de `click`, `dblclick` ou `enter`. O aplicativo pode então abrir as propriedades do nó ou seu editor.

O [primeiro exemplo](#exemplo) mostra como a seleção é definida e removida.

### Inserção e movimentação

Um único ponto de inserção aparece na fronteira do bloco sob o ponteiro. Sua linha fina e o botão "+"' de 24 px permanecem por 140 ms após o ponteiro sair, permitindo ao usuário alcançar o botão. Apenas o botão intercepta entrada de ponteiro, portanto, os blocos abaixo da linha permanecem clicáveis. Para usuários de teclado, um único ponto de inserção após o bloco selecionado segue a barra de ferramentas na ordem de foco. A escolha de uma localização envia `sf-editor-overlay-insert` com `{parent, slot, index}` e, para o hospedeiro de composição, `parent_id`. Um drop de biblioteca também inclui `{item, from, mode}`, identificando o item, a lista de origem e a operação. O atributo `accepts` lista os grupos [`sf-sortable`](/pt-br/smart/editor/sortable/) que podem dropar itens sobre a grade.

Arraste um bloco por sua ação `drag_indicator`. O bloco escurece, uma linha marca o destino e a área de transferência rola nas bordas. `Escape` cancela. Se nenhuma ação assim estiver presente em um canvas conectado com `for`, arraste o rótulo do nó selecionado. Movendo envia `sf-editor-overlay-move` com `{ids, id, parent, position, slot}`. O `position` é medido entre os irmãos restantes com o bloco excluído. Para o elemento hospedeiro, o evento também retém `node_id`, `parent_id` e `index`. Pressionar e soltar sem mover envia nada.

Quando um novo Document ou lista de nós reorganiza, adiciona ou remove um nó, os blocos e o esboço se posicionam em 180 ms. Com `prefers-reduced-motion`, a alteração é imediata.

Use `setDropFilter({filter: (place, item) => boolean})` para ocultar destinos que a aplicação rejeitaria. O Document realiza a validação final. O `setInsertionTarget({target: {parent_id, slot, index}})` marca a localização na tela onde a aplicação inserirá um bloco. Passe `{target: null}` para remover a marcação.

Houve entre dois parágrafos e clique em “+” para inserir um parágrafos, ou selecione um parágrafo e arraste seu manipulador. O log mostra a localização de inserção e movimento.

:::example {id="smart-components/composition-overlay/insert-move" label="Insira e mova parágrafos" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### Área de edição dentro de um iframe

Para um canvas em um quadro de mesma origem, defina `frame` como o `id` do quadro em vez de definir `for`, ou chame `attachFrame({iframe})`. A sobreposição não lê o Document no quadro. A aplicação fornece uma lista de nós plana via `setNodes({nodes, options: {describe}})`, com `describe(node)` retornando um rótulo e badges. Os contornos, barra de ferramentas, pontos de inserção e árvore de teclado aparecem sobre o quadro, da mesma forma que ocorre em um canvas ordinário. Para uma lista de nível superior, `sf-editor-overlay-insert` possui um `parent_id` vazio e a slot `default`.

Um nó marcado como editável suporta edição no local via `Enter` na árvore ou `edit({id})`. Este editor trata de uma string simples. `Enter` salva e `Escape` cancela. Ao salvar, `sf-editor-overlay-change` carrega `id`, `value` e `previous`. Cancelar o evento para restaurar o texto original. Se a aplicação atualizar o documento da grade no local, chame `setNodes` após a alteração. Os nós se movem suavemente para a posição correta sem necessidade de recarregar a grade. O espaço dentro da grade não inicia um movimento. Use os atalhos de movimento atribuídos pela aplicação (`⌥↑`, `⌥↓`).

Os exemplos de documentação executam em um quadro isolado, portanto, a sobreposição não pode acessar um quadro aninhado para demonstração em tempo real. Apart do acesso a quadros, o comportamento é compatível com os exemplos acima.

### Como o aplicativo aplica as alterações

Relatório de eventos de intenção. A aplicação aplica alterações no Document e exibe o resultado.

Após atualizar o Document, salve-o com a revisão esperada, valide-o, renderize novamente o canvas e devolva o Document para a sobreposição.

Após carregado, `SF.CompositionOverlay` expõe `OVERLAY_EVENTS` (nomes de eventos), `overlayNodes(document)` (nós Document na ordem do documento) e `checkOverlayActions(actions)` (validação antes de passar ações para o overlay).

### Rótulos

A sobreposição exibe rótulos para a árvore, barra de ferramentas e anúncios na linguagem da página (Inglês ou Rúsio). Sobrescreva-os com `setMessages({messages})`.

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['Geral'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: 'Mover', icon: 'drag_indicator'},
  {id: 'move-up', label: 'Mover para cima', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: 'Excluir', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## Acessibilidade

- A árvore de estrutura (`role="tree"`) fornece acesso ao teclado para o canvas. Dê a ela um nome com `label`, por exemplo, “Estrutura da página”.
- Up e Down movem pelo avanço de nós na ordem do documento. Esquerda move para o pai e Direita para o primeiro filho. `Home` e `End` movem para o primeiro e último nó. `Enter` abre a barra de ferramentas. `Escape` retorna à localização anterior ou limpa a seleção.
- `Space` inicia o movimento do nó selecionado. Use as setas para escolher uma localização, `Enter` para soltar e `Escape` para cancelar. A sobreposição anuncia a seleção e cada etapa do movimento.
- A barra de ferramentas é um elemento hospedeiro `Tab`. Retornando com `Tab`, o foco é colocado na ação mais recentemente usada. `Home` e `End` movem-se para a primeira e última ação, respectivamente, e as teclas de seta movem-se ao longo da barra de ferramentas.
- Atalhos de ação (`shortcut`) têm precedência sobre estas teclas.
- O elemento hospedeiro está abaixo dos cofres e dos diálogos modais, utiliza tokens de cores do tema e desativa a animação quando `prefers-reduced-motion` está ativo.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `for` | string | vazio | — | ID do elemento canvas abaixo da sobreposição. |
| `frame` | string | vazio | — | ID de um mesmo origem canvas iframe. Forneça nós com `setNodes`. |
| `accepts` | string | vazio | — | Grupos separados por espaço `sf-sortable` cujos itens podem ser soltos na área de transferência. |
| `label` | string | vazio | — | Nome da árvore de estrutura. Padroniza-se para `runtime.tree` no arquivo de linguagem. |
| `placement` | string | `top` | `top`, `side` | Posição da barra de ferramentas. O padrão, `top`, alinha-a acima do bloco na borda direita. Com `side`, ela fica ao lado do bloco quando há espaço, caso contrário, acima dele. |
| `passive` | boolean | falso | — | Passe o input do canvas para a página, incluindo cliques, duplos cliques, entrada de teclado, hover e arrastar. Isso permite que um editor colocado pelo aplicativo no bloco selecionado receba entrada. A seleção e seu contorno permanecem. A barra de ferramentas, os pontos de inserção e a alça de movimento desaparecem, e a árvore sai da ordem de tabulação. Desative o modo passivo para restaurar o tratamento de entrada. |
| `actions` | lista | `[]` | — | Até 16 ações para o nó selecionado. Cada entrada `{id, label}` pode ter `icon`, `shortcut`, `disabled`, `tone` e `priority`. As entradas são validadas da mesma forma que `setActions`. As barras de ferramentas agrupam ações adjacentes com a mesma prioridade e exibem até cinco ações com ícones. O manipulador `drag_indicator` forma um grupo separado. As ações restantes e as ações sem ícones aparecem em ⋯ Mais. Sob C155, `priority` é um inteiro a partir de 1 (valores maiores são exibidos antes em Mais, após os grupos sem número), ou `"pin"` para manter o grupo visível. |
| `messages` | objeto | `{}` | — | Rótulos da aplicação que sobrescrevem o arquivo de linguagem. Definidos por `setMessages`. |
| `insertion-target` | objeto | `{}` | — | Localização de inserção onde a aplicação mantém marcado (`{parent_id, slot, index}`). Definida por `setInsertionTarget`. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, tais como `max-width: 20rem`. |

Cada atributo possui uma propriedade de elemento em camelCase, como `iconStart` para `icon-start`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `attach(args: object)` | — | Desenhe sobre o elemento canvas enquanto deixe o canvas inalterado. |
| `attachFrame(args: object)` | — | Desenhe sobre um canvas em um iframe de mesma origem fornecido com `set-nodes`. |
| `setDocument(args: object)` | — | Leia blocos do documento da página. |
| `setNodes(args: object)` | — | Leia uma lista de nó plano no modo frame. |
| `setDropFilter(args: object)` | — | Use `filter({parent_id, slot, index}, item)` para ocultar localizações inválidas de drop. |
| `setActions(args: object)` | — | Defina as ações do nó selecionado (configuração de ações). |
| `setMessages(args: object)` | — | Defina rótulos específicos para a aplicação (a configuração de mensagens). |
| `setInsertionTarget(args: object)` | — | Defina a localização de inserção marcada (a configuração de destino de inserção). |
| `select(args: object)` | — | Selecione um nó com opções `{focus, emit}`. |
| `edit(args: object)` | boolean | Comece a editar uma string simples em um nó editável. |
| `refresh()` | — | Medir o canvas novamente. |

### Eventos

Os eventos se propagam a partir do elemento. Os nomes dos eventos usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja o [Base interface](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | Um nó foi selecionado ou a seleção foi removida. O `detail` inclui o `node_id`. |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | O usuário escolheu uma ação da barra de ferramentas para o nó selecionado. A ação pertence a essa entrada. |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | O usuário escolheu um ponto de inserção ou soltou um item da biblioteca sobre a tela. O evento contém a localização `{parent, slot, index}`, o item arrastado, se presente, e `parent_id` em `detail`. |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | O usuário movimentou um nó por mouse ou teclado. A movimentação é descrita por `{id, parent, position}`, com `node_id`, `parent_id` e `index` também em `detail`. |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | Um edit em texto simples foi aceito. Cancelar restaura o texto anterior. |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | O usuário solicitou que um nó seja aberto ao clicar novamente no nó selecionado, ao fazer um clique duplo em um nó ou ao pressionar Enter no nó selecionado na árvore. O evento é disparado uma vez por ação e apenas fora do modo passivo. Um nó editável em um canvas com bordas abre seu próprio editor de texto simples. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-editor-overlay>`, contrato `smart.editor-overlay` versão `1.12.12` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Funciona no Studio e pode mudar em versões futuras. O uso do produto ainda não foi verificado. |
| Antes do código carregar | No esqueleto. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como uma árvore. Forneça um rótulo ou `aria-label`. Controles de teclado: `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Space`, e `Esc`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## Veja também

- O [Arrastar e soltar](/pt-br/smart/editor/sortable/) fornece a biblioteca de blocos a partir da qual os usuários arrastam itens para a área de transferência.
- [Editor em linha](/pt-br/smart/editor/inline-editor/) altera o texto do nó selecionado.
- [Como funciona o editor de página](/pt-br/guide/layouts/editor/overview/#o-editor-comunica-intenções) explica como as partes do editor funcionam juntas.
