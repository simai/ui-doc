---
title: "Arrastar e soltar"
description: "Reorganize itens, mova-os entre listas ou copie-os de uma biblioteca usando o mouse, toque ou o teclado."
---

# Arrastar e soltar

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

Os usuários podem reorganizar itens de lista, movê-los entre listas no mesmo grupo e copiá-los de uma biblioteca usando o mouse, caneta, toque ou teclado. O componente relata a intenção do usuário. O aplicativo atualiza a página e os dados.

## Exemplo

:::example {id="smart-components/sortable/overview" label="Duas listas de tarefas"}
:::

## Marcação

Dê ao grupo da lista, um nome para as notificações e itens com IDs:

```html
<sf-sortable id="todo" group="tasks" label="A fazer">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Levantar os requisitos</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Criar um protótipo</div>
</sf-sortable>
```

Cada item da lista é um descendente com `data-sf-sortable-item="<id>"`. Os eventos incluem este `id`. Adicione `data-sf-sortable-handle` dentro de um item para restrição do local onde o arraste pode iniciar e fornecer um alvo para toque. Um `sf-button-icon` com o ícone `drag_indicator` funciona bem como uma alça. Arraste a alça imediatamente, ou ative-a sem arrastar para abrir o menu padrão de movimentação (`sf-menu-context`): Movimentar para cima, movimentar para baixo, movimentar para o início ou movimentar para o fim. A escolha de uma opção envia o mesmo evento `sf-sortable-move` e aviso de notificação do arraste. Nos extremos da lista, as opções indisponíveis permanecem no lugar, mas estão desativadas. Após um movimento, o foco retorna à alça da linha movida.

Sem uma alça, os usuários arrastam o item inteiro. Com o mouse, o arraste começa imediatamente. Em telas sensíveis ao toque, um pressionamento de 0,5 segundo inicia o arraste, enquanto um movimento normal do dedo rola a página. Itens adicionados posteriormente tornam-se arrastáveis automaticamente. O Loader do SIMAI Framework carrega o componente sob demanda quando o `sf-sortable` aparece na página.

## Variantes

### Prévia da posição de destino

Durante um arraste com ponteiro, o `preview="silhouette"` padrão levanta o item da lista. Os vizinhos se afastam para revelar um contorno com o mesmo tamanho do item na sua posição pretendida. Use `preview="line"` para desenhar uma linha fina de inserção, mantendo os itens em posição. Em uma lista que se envolve em uma grade, como um layout de campo em duas colunas, o contorno ocupa uma célula na ordem de leitura. Movimentos com teclado e destinos de soltura externos sempre usam uma linha.

:::example {id="smart-components/sortable/preview" label="Outline e linha"}
:::

### Orientação

Defina `orientation="horizontal"` para itens dispostos em uma linha. O ponteiro arrasta e então mede a posição de inserção horizontalmente. Utilize classes para definir o arranjo.

:::example {id="smart-components/sortable/orientation" label="Rótulos em uma linha"}
:::

## Comportamento

### Grupos e bibliotecas

`group` nomeia o grupo de listas e deve coincidir com `^[a-z][a-z0-9-]{0,31}$`. Os usuários podem mover itens entre listas no mesmo grupo. Defina `accepts` como uma lista separada por espaços de grupos adicionais cujos itens essa lista aceita.

Com `mode="copy"`, a lista atua como uma biblioteca. O item original permanece no lugar, e o evento carrega `mode: 'copy'`. Bibliotecas não aceitam solturas. Para copiar para um canvas de editor, defina `accepts` no [editor overlay](/pt-br/smart/editor/composition-overlay/).

### O evento `sf-sortable-move`

Quando o usuário solta um item, a lista de destino envia `sf-sortable-move` com esses campos `event.detail`:

| Campo | Conteúdo |
|:---|:---|
| `item` | Item `id` do `data-sf-sortable-item` |
| `from` | Lista de fonte `id`, ou seu `group` se não houver `id` |
| `to` | Lista de destino `id`, ou seu `group` se ele não tiver `id` |
| `index` | Posição final na lista de destino |
| `mode` | `move` ou `copy` |

Como o `index` fornece a posição final, a aplicação pode utilizá-lo diretamente após remover o item da lista de origem. Se a aplicação rejeitar a alteração, mantenha a lista inalterada. O componente não modifica a ordem do DOM.

O `sf-sortable-state` relata atualizações de sessão como `{state, item}`. O `state` é `picked` quando o item é retirado, e `dropped` ou `cancelled` quando a sessão termina.

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // Aplicar ao seu modelo com a revisão esperada; se você recusar, não mudar nada.
});
```

### Atualização da lista pelo aplicativo

O componente informa a intenção e o elemento hospedeiro renderiza a lista. Para preservar anúncios e foco:

1. **Dê a cada lista um `id` único.** O `from` e o `to` identificam listas pelo `id`. Se uma lista não tiver `id`, o evento inclui o nome do grupo, o que não pode identificar de forma única a lista.
2. **Recrie os itens individualmente.** A lista também contém uma região de aviso `aria-live` e uma dica referenciada por cada item com `aria-describedby`. Substitua apenas os elementos com `data-sf-sortable-item`. Se o hospedeiro apaga a lista inteira com `replaceChildren()`, o componente restaura os nós e preserva o `id` da dica.
3. **Permita a restauração automática do foco pelo teclado.** Dois quadros após a perda de teclado, o componente foca o item com o mesmo `id` na lista de destino se o foco retornar ao `body`. Ele preserva qualquer foco definido explicitamente pelo elemento hospedeiro.

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // Resistência: não mudar nada
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // Área de anúncios no local
});
```

### Ponto de inserção

Defina `inserter-items` ou a propriedade `inserterItems` para habilitar um ponto de inserção. Um “+” entre os itens, antes do primeiro item ou após o último abre um inseridor pesquisável para os tipos de itens especificados. Cada opção tem a forma `{value, label, icon, caption, keywords, disabled}`. Agrupe as opções com `{type: "heading", label}` e `{type: "separator"}`. A seleção de uma opção dispara `sf-sortable-insert` com `index`, `item` e `to`. O aplicativo cria o item e recarrega a lista. Chame `preventDefault()` para rejeitar a inserção e manter o inseridor aberto. Omissão de `inserter-items` desativa o ponto de inserção.

O ponto de inserção é a última parada `Tab` da lista. Use as teclas de seta para movê-lo e `Enter` ou `Space` para abrir o inseridor. Pressione `+` em um item focado para abrir o inseridor imediatamente após ele.

### Destinos de soltura externos

Componentes inteligentes na página compartilham uma sessão de arraste. Registre um alvo fora de uma lista com `SF.Sortable.registerSortableDropTarget({resolve, drop})`. Retorne a localização sob o ponteiro ou `null` a partir de `resolve(x, y, session)`. Envie a intenção a partir de `drop(session, descriptor)`. O registro retorna uma função que desregistra o alvo. O overlay do editor une sessões de arraste dessa forma.

### Colunas da tabela com `SF.Sortable.attach`

As células de cabeçalho de tabela não podem ser envolvidas em `<sf-sortable>`, e mover uma coluna desloca a célula correspondente em todas as linhas. O `SF.Sortable.attach(container, options)` dá a qualquer contêiner o mesmo comportamento de arraste baseado em ponteiro e retorna uma função para desacoplar. O objeto `SF.Sortable` torna-se disponível com o script `sf-sortable`. Aguarde-o com `await SF.whenDefined('sf-sortable')`.

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: 'Colunas',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| Opção | Descrição |
|:---|:---|
| `items` | Seletor obrigatório para itens arrastáveis dentro do contêiner. |
| `extent` | Elemento cuja altura determina a altura do contorno, tal como uma tabela. Padrão: o contêiner. |
| `cellsOf` | Células para escurecer junto com a coluna. Padrão é o próprio elemento. |
| `groupOf` | Retorna o grupo de um item. O reordenamento permanece dentro desse grupo. |
| `canStart` | Determina se este botão pode iniciar um arraste. |
| `preview` | `column` (padrão) exibe um esboço de largura de coluna. `line` exibe uma linha fina. |
| `label` | Lista de nomes para anúncios. |
| `onIntent` | Recebe `{item, from, index, group}`. `index` é a posição entre outros itens no mesmo grupo, excluindo o item arrastado. |

Durante um arraste, a coluna é desativada em todas as linhas e um contorno tracejado marca sua nova posição. O clique no final do arraste não atinge o cabeçalho nem aciona a ordenação por clique. O aplicativo aplica a nova ordem no `onIntent`. Para reordenação por teclado, forneça um `<sf-sortable>` regular, como uma lista de colunas nas configurações da tabela.

## Acessibilidade

- Defina o `label` da lista com o nome que deverá ser anunciado, por exemplo, “Pendente”. O fallback é `aria-label` ou o nome do grupo.
- Os itens tornam-se focáveis e recebem uma descrição com instruções. O nome de um item provém do seu `aria-label` ou do texto visível, sem incluir trechos com `aria-hidden="true"`. Marque o ícone de alça `aria-hidden`.
- Um item sem um papel explícito recebe o papel de botão, ou o papel de grupo se contiver uma alça ou outro controle. Também recebe uma descrição localizada de papel que significa “movível”. A alça tem `aria-haspopup="menu"`, e ao ativá-la abre o menu de movimentação.
- Pressione a barra de espaço ou `Enter` para pegar o item. Use as setas para cima e para baixo para reordená-lo, ou as setas para a esquerda e para a direita para movê-lo para uma lista vizinha ou um destino externo. Pressione a barra de espaço ou `Enter` para soltá-lo. Para cancelar, pressione `Escape` ou `Tab`.
- O leitor de tela anuncia cada etapa por meio de uma região dinâmica no idioma da página.
- Quando você arrasta um item para perto das bordas de uma área rolável, a rolagem automática é ativada.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `group` | string | vazio | padrão `^[a-z][a-z0-9-]{0,31}$` | List group. Obrigatório para listas com itens movíveis. Os usuários podem mover itens entre listas no mesmo grupo. |
| `accepts` | string | vazio | — | Grupos adicionais separados por espaço cujos itens a lista aceita. |
| `mode` | string | `move` | `move`, `copy` | Em modo de cópia, os itens podem ser copiados a partir da biblioteca e os originais permanecem no local. |
| `orientation` | string | `vertical` | `vertical`, `horizontal` | — |
| `label` | string | vazio | — | Nome da lista usado nas divulgações. |
| `preview` | string | `silhouette` | `silhouette`, `line` | Silhouette abre uma abertura com o tamanho do item. Linha desenha uma linha de inserção. |
| `inserter-items` | string | vazio | — | Opções oferecidas em um ponto de inserção. Use JSON ou a propriedade `inserterItems`: `[{value, label?, icon?, caption?, keywords?, disabled?}]`, com as linhas `{type: "heading", label}` e `{type: "separator"}`. O evento `sf-sortable-insert` transporta o valor selecionado em `detail.item`. Um valor vazio desativa os pontos de inserção. |
| `aria-label` | string | vazio | — | — |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, tais como `max-width: 20rem`. |

Cada atributo possui uma propriedade de elemento em camelCase, como `iconStart` para `icon-start`. A propriedade para `template` é `templateName`.

### Métodos

Não há métodos públicos.

### Eventos

Os eventos se propagam a partir do elemento. Os nomes dos eventos usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja o [Base interface](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | Solicita um movimento ou cópia para um destino. Os campos `item`, `to` e `index` correspondem ao `{id, parent, position}`. A aplicação aplica a alteração. |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | Relata quando o usuário pega ou solta um item ou cancela o arraste. |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | Solicitação cancelável do inseridor para adicionar um novo item de paleta na posição dada. |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | Permite que o aplicativo verifique o destino antes de uma movimentação por meio do menu "Mover para" do manipulador, arrastamento ou teclado. Chame `preventDefault()` para rejeitar a movimentação. Defina `detail.reason` para explicar por que a opção do menu está desabilitada. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-sortable>`, contrato `smart.sortable` versão `1.7.6` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Funciona no Studio e pode mudar em versões futuras. O uso do produto ainda não foi verificado. |
| Antes do código carregar | No esqueleto. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | A lista não possui um papel intrínseco de leitor de tela. Forneça um rótulo ou `aria-label`. Controles com teclado: `Space`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home` e `End`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/sortable` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-sortable` |

## Veja também

- O [Camada do editor](/pt-br/smart/editor/composition-overlay/) fornece a área de transferência que aceita itens da biblioteca.
- [Mover blocos e seções](/pt-br/guide/layouts/editor/moving-blocks/) explica como o editor de página aplica um movimento.
