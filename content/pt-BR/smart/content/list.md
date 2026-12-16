---
title: "Lista"
description: "Crie uma lista interativa com dados agrupados por dia ou chave, seleção da linha aberta, ações, renomeação e carregamento da próxima página."
---

# Lista

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

Use a lista para trabalhar com conversas, mensagens, modelos, arquivos, membros ou versões. Cada linha recebe um título e uma linha de apoio em tom discreto. O componente indica a linha aberta, fornece um menu de ações, permite renomear na própria linha e solicita a próxima página. O aplicativo carrega e ordena as linhas na sequência de exibição e recebe as solicitações por eventos.

As linhas usam [item de lista](/pt-br/smart/content/list-item/) (`sf-list-item`). Para entradas lidas a partir da mais recente na parte inferior, use [feed](/pt-br/smart/content/list-feed/).

## Exemplo

:::example {id="smart-components/list/overview" label="Mensagens" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## Marcação

Dê ao elemento um nome acessível no markup e passe suas linhas do script:

```html
<sf-list label="E-mails" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: 'Copiar', icon: 'content_copy'},
  {id: 'delete', text: 'Excluir', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

Uma linha é um objeto simples `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}`. O `text` fornece o título, o `supporting` a segunda linha, o `date` o timestamp usado para agrupamentos diárias, e o `group` a chave do grupo. O `actions` da linha pode restrição as ações compartilhadas a uma lista de IDs ou ocultá-las todas com `false`.

O slot `empty` substitui o estado vazio inteiro.

## Variantes

### Agrupamento por dia

`group-by` • padrão `none` • [referência](#atributos)

`group-by="day"` agrupa as linhas pelo dia do calendário de `date` no fuso horário do leitor, rotulado como “Hoje”, “Amanhã”, um dia útil ou uma data. Os grupos atualizam às 00h do leitor.

:::example {id="smart-components/list/group-day" label="Conversas por dia"}
:::

### Agrupamento por chave

`group-by`, `groups`, `heading-level` • [referência](#atributos)

`group-by="key"` agrupa linhas por `group` na ordem especificada por `groups` (`[{key, text}]`). Uma chave não listada aparece por último, com a própria chave como seu título. `heading-level` define o nível de cabeçalho de grupo (padrão `3`).

:::example {id="smart-components/list/group-key" label="Arquivos por grupo"}
:::

### Título do grupo

`sf-group-heading` • Classes CSS, sem script

A lista, o cronograma, o painel de notificação e o feed de conversa exibem títulos de grupo. O título existe apenas dentro de uma lista. Para marcação personalizada sem script, use estas classes:

- O `sf-group-heading` exibe uma etiqueta em negrito no tamanho de texto da linha, opcionalmente seguida por um `sf-group-heading-date` em tom mais claro. Cada título, exceto o primeiro, possui espaço acima dele.
- `sf-group-heading--size-1/2` e `sf-group-heading--size-2` correspondem a outros tamanhos de lista. O rótulo corresponde às linhas e a data é um tamanho menor.
- O `sf-group-heading--sticky` mantém o cabeçalho visível enquanto a lista é rolada.
- `sf-group-heading--divider` centraliza a etiqueta do dia entre duas linhas finas em uma conversa. Use `role="separator"` no markup.

Um cabeçalho `role="heading"` e um `aria-level` apropriados para seu lugar no documento.

:::example {id="smart-components/list/group-heading" label="Título de grupo definido por classes"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Defina a linha `size` como `1/2`, `1` (padrão) ou `2`, conforme o caso de `sf-list-item`. O botão “⋯” e o campo de renomear usam o mesmo tamanho.

:::example {id="smart-components/list/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

## Estados

### Carregamento

`loading` • [referência](#atributos)

Defina `loading` enquanto espera pela primeira página exibir linhas de esqueleto.

:::example {id="smart-components/list/state-loading" label="Lista durante o carregamento"}
:::

### Vazio

`empty-text` • [referência](#atributos)

Sem linhas, a lista exibe o [estado vazio](/pt-br/smart/feedback/empty-state/). Defina o `empty-text` para alterar o cabeçalho padrão, "Nada por aqui ainda".

:::example {id="smart-components/list/state-empty" label="Nenhuma mensagem"}
:::

### Erro de carregamento

`loadFailed()` • `sf-list-retry` • [referência](#métodos)

Se a primeira página não chegou, a lista mostra um erro em vez do estado vazio: "Não foi possível carregar a lista" com o botão "Tentar novamente" (`kind: 'error'`), "Sem acesso" sem nova tentativa (`no-access`) ou a mensagem do host (`refused`). "Tentar novamente" mostra o carregamento outra vez e envia `sf-list-retry`; o próximo `setItems` remove o erro.

:::example {id="smart-components/list/state-failed" label="Erro com nova tentativa e sem acesso"}
:::

## Comportamento

### Dados de uma fonte

`data-sf-source` • `data-sf-fields`

Com o atributo `data-sf-source`, a lista lê sozinha a fonte no servidor: mostra o carregamento, as linhas, o estado vazio ou um erro com "Tentar novamente" e repete a leitura sozinha. Os papéis da fonte decidem qual campo do registro vira título, endereço e imagem, e `data-sf-fields` os substitui. Um `sf-pagination` com `data-sf-for` ao lado pagina a mesma fonte. Mais detalhes em [Dados da página](/pt-br/guide/smart-components/data/#dados-da-página-data-sf-source).

O servidor pode imprimir a primeira resposta diretamente na lista, com uma ilha `data-sf-data`: a lista mostra as linhas imediatamente e não envia a primeira solicitação.

```html
<sf-list label="Mensagens" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Fatura de dezembro", "from": "Contabilidade"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### Linha aberta

Clicando em uma linha ou pressionando `Enter` envia `sf-list-open` com `{id, trigger}`, onde `trigger` é `pointer` ou `keyboard`. O hospedeiro define `selected` com o valor da `id` da linha aberta. Essa linha recebe `aria-current` e um destaque.

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

Clique em uma mensagem ou use as teclas de seta e `Enter`. O log exibe `sf-list-open` e a linha se torna atual.

:::example {id="smart-components/list/open" label="Mensagem aberta" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### Ações de linha

`actions` define o menu compartilhado como `[{id, text, icon?, destructive?}]`. Com `renamable`, "Renomear" aparece primeiro. A escolha de uma ação dispara `sf-list-apply` com `{action, scope: 'entry', ids}`. Após excluir uma linha, chame `detach(id)` para removê-la e mover o foco para um vizinho.

Abra “⋯” em uma linha ou pressione `Shift+F10`, em seguida, escolha “Excluir” para remover a linha.

:::example {id="smart-components/list/actions" label="Ações do arquivo" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### Renomeação

Com `renamable`, `F2` ou a ação do menu abre um campo inline. `Enter` salva e `Escape` cancela. O novo nome aparece imediatamente e `sf-list-rename` fornece `{id, text}`. Cancelar o evento para restaurar o nome antigo. Se a salvação falhar, restitua com `upsert()`.

Selecione uma pasta e pressione `F2`. O exemplo restaura o nome original se você deixar o campo vazio.

:::example {id="smart-components/list/rename" label="Renomeação de uma pasta" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### Próxima página

Coloque [paginação](/pt-br/smart/navigation/pagination/#carregar-mais) (`sf-pagination` com `appearance="more"`) imediatamente após a lista. Exibe um botão "Mostrar mais" e "Exibindo X de Y", e suporta carregamento por botão ou rolagem (`load="button"` ou `load="auto"`). A ativação dispara `sf-pagination-load-more`. Adicione o lote seguinte com `appendItems({items})` e atualize o controle de paginação com `current`.

:::example {id="smart-components/list/more" label="Versões" log="sf-pagination-load-more" log_open=false}
:::

### Métodos

Cada método retorna `{outcome: 'applied'}` ou `{outcome: 'refused', reason}`.

| Método | Comportamento |
|:---|:---|
| `setItems({items, options: {hasMore}})` | Substituir a lista e especificar se existem mais linhas. Completa o pedido de página. |
| `appendItems({items, options: {hasMore}})` | Adicione a página seguinte após as linhas exibidas. |
| `upsert({item})` | Um novo item no início, ou um novo no seu lugar. |
| `detach(id)` | Remover uma linha. |
| `rename(id)` | Comece a renomear como com o `F2`. Razões de recusa: `not-renamable`, `unknown`, `disabled`. |
| `openMenu(id)` | Abrir ações de linha com “⋯” ou `Shift+F10`. Motivos de recusa: `no-actions`, `unknown`. |

## Acessibilidade

- A lista inteira possui um parada `Tab`: a última linha focada, em seguida a linha aberta, depois a primeira linha. Setas, `Home` e `End` movem-se por todos os grupos. `Enter` abre a linha.
- A tecla do menu de contexto (`Shift+F10`) abre as ações de linha. O botão “⋯” é clicável, mas não possui um parada separada (`Tab`).
- `F2` abre e foca o campo de renomeação. `Enter` ou `Escape` devolve o foco à linha.
- Uma lista não agrupada toma seu nome do `label`, com um valor padrão localizado (“List” em inglês). Com grupos, o `label` nomeia o grupo contendo, e cada título de grupo nomeia sua lista de linhas.
- A linha aberta está destacada e marcada com `aria-current`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `selected` | string | vazio | — | O id da linha aberta: corrente aria e o tente aberto. Controlado: uma imprensa pede o open {id}, o hospedeiro escreve de volta. |
| `group-by` | string | `none` | `none`, `day`, `key` | `none` mostra uma lista. `day` agrupa linhas por dia de calendário no fuso horário do leitor, como hoje, ontem, um dia de semana ou uma data. `key` agrupa linhas por tecla de grupo na ordem `groups`. |
| `selection` | string | `none` | `none`, `many` | Escolhendo várias linhas (decisão do proprietário C167 (5) pelo critério C150 (9)). muitas: uma caixa de verificação em cada início de linha, exibida sob o ponteiro e na linha focada, e em todas as linhas uma vez qualquer seleção; então, um clique em uma linha a escolhe (Enter ainda abre), Shift para um intervalo, espaço na linha focada a escolhe, um toque prolongado escolhe por meio de um menu (o menu da linha permanece em seu “⋯”). A barra de escolha é sf-bulk-actions (C295) no final da lista com ações de seleção; seus × e Escape desistem a escolha. A escolha é o valor selecionado e o evento select. |
| `renamable` | booleano | não | — | Habilite o renomeamento direto com F2 ou "Renomear" no menu. O evento de renomeação fornece o novo nome em `{id, text}`. |
| `loading` | booleano | não | — | A primeira página está a caminho: três linhas esqueletas do tamanho da lista, cada uma tão alta como a linha que a substitui (a linha de legendas até que as linhas foram mostradas, em seguida, a forma das linhas mostradas, seu ícone principal ou lugar avatar incluído, assim o título começa onde irá), suas barras de primeira pintura pulsantes do núcleo de palavras (C130, C136, C148 (1)). |
| `leading` | string | `auto` | `auto`, `none`, `icon`, `avatar` | O lugar principal que as linhas de esqueleto mantêm enquanto carregam, a partir do primeiro quadro: auto toma a forma das linhas que a lista mostrou (ninguém até que tenha mostrado algum); ícone mantém o lugar do ícone (o quadrado da linha da linha, o raio de controle); avatar mantém a caixa própria do sf-avatar do passo da lista (a altura de controle enquanto as linhas têm uma segunda linha, ou a linha da linha), um círculo (quadrado quando as linhas mostradas foram); nenhum mantém lugar. Assim, uma lista cujas linhas vão carregar ícones ou avatars tem a sua barra de título começa no primeiro quadro onde o título irá. Formará o esqueleto sozinho: as linhas desenham o que os seus itens carregam (C130, C148 (1)). |
| `lines` | string | `auto` | `auto`, `1`, `2` | A contagem de linhas das linhas esqueletos enquanto carrega, a partir do primeiro quadro: auto pega as linhas que a lista mostrou (a linha de legendas até que ele tenha mostrado); 1 mantém linhas de uma linha (a altura da linha, um avatar da linha da linha); 2 mantém linhas com uma segunda linha (a linha de legendas, um avatar da altura do controle). Assim, a primeira linha da lista de uma linha é tão alta quanto as suas linhas e a sua barra de título onde o título será, seja lá o que for. Ela molda o esqueleto sozinho: as linhas desenham o que os seus itens transportam (C130). |
| `size` | string | `1` | `1/2`, `1`, `2` | O passo das linhas na escala de tamanho (sf-list-item size); o “⋯” e o campo de renomeação têm o mesmo valor. |
| `no-wrap` | booleano | não | — | Todo o texto de cada linha é a dica de ferramentas (título), cortada ou não. O título de uma linha e a segunda linha são uma linha cada, cortada no final com reticências, com ou sem ela (decisão do proprietário C148 (5)); uma linha cortada diz todo o seu texto na dica da ferramenta por si só, e o texto inteiro permanece na linha para um leitor de tela. Mantém-se nas listas que o configuraram. |
| `divided` | booleano | não | — | Uma linha inserida abaixo de cada linha, exceto a última de seu grupo, da textura da linha até a borda da lista sob o “⋯” (sf-list-item dividido, decisão do proprietário C148 (4)); desligado, as linhas estão ausentes e os grupos são diferenciados por seus títulos (C40) |
| `time-format` | string | `none` | `none`, `auto`, `relative`, `exact` | Exiba `sf-time` (C40) no final da linha usando a data do item. Não possui tooltip separado ou foco. Em uma linha com duas linhas, alinha-se com o título acima do contador e ícone na coluna trailing sf-list-item (C148 (2)). Utilize tipografia de rótulo e cor escura, ou a cor do texto principal em linhas não lidas. `none` (padrão) omite o horário. Sob um cabeçalho de dia (`group-by` definido como `day`), `auto` exibe horário (“11:20”). Em grupos não agrupados, com chave e fixos, utiliza o formato padrão de sf-time (“há 28 minutos”, “11:20”, “ontem às 7:40”, “5 de novembro”). `relative` sempre fornece horário relativo. `exact` fornece horário de relógio sob cabeçalhos de dia e data e horário em outros lugares. As opções correspondem aos `time-format` e `none` do sf-list-timeline. |
| `label` | string | — | — | O nome acessível da lista; vazio é “Lista” na linguagem da página. |
| `heading-level` | inteiro | `3` | 2 a 6 | O nível dos títulos dos grupos no contorno da página. |
| `sticky-headings` | booleano | não | — | Os títulos do grupo ficam à vista enquanto a lista rola (a cabeça pegajosa da lista de bloqueios, C40), a superfície sólida do lugar atrás deles |
| `rows-window` | string | `auto` | `auto`, `off` | auto: até 1.000 entradas (ragens, e os títulos de uma lista agrupada) cada linha permanece no documento, uma longa lista de linhas (100 e mais) desenhadas com visibilidade de conteúdo para que o navegador encontre e imprima-as; a partir de 1.000 (ou linhas-janela-a partir) as entradas em vista e dois espaçadores para o resto (finestra das linhas principais; decisão do proprietário C308 FO-2): cada linha permanece no documento em qualquer comprimento (FO2-3). |
| `rows-window-from` | número | `1000` | — | O comprimento a partir do qual as linhas da janela auto desenham as entradas visíveis (decisão do proprietário C308 FO-2): 1.000 por padrão; uma lista define o seu próprio valor, um número inteiro acima de 0. |
| `accept-files` | booleano | não | — | Deixe a lista inteira aceitar arquivos arrastados do computador para uma pasta, uma conversa ou uma lista de anexos. A sobreposição de arraste no nível da página exibe “Arraste para enviar para {label}”. O arraste solicita a ação `attach` do hospedeiro. Desativado por padrão. |
| `empty-text` | string | — | — | O título do estado vazio (`sf-empty-state` no- data); a fenda vazia substitui todo o estado. |
| `items` | lista de objetos | `[]` | — | As linhas, na ordem do hospedeiro: {id, texto, suporte?, ícone?, avatar?, data?, grupo?, contagem?, crachá?, pinned?, deshabilitado?, ações?}. |
| `groups` | lista | `[]` | — | Com a chave grupo por grupo: os grupos em ordem, [{key, text}]; uma chave não listada segue, sua chave como seu título. |
| `actions` | lista | `[]` | — | Ações em linha compartilhadas após "Renomear": `[{id, text, icon?, destructive?}]`. Escolher uma dispara a aplicação com `{action, scope: entry, ids}`. |
| `selection-actions` | lista | `[]` | — | Com muitas seleções, as ações da barra de escolha, no próprio formato do sf-bulk-actions [{id, texto, ícone?, status?, confirm?, undo?}]: até três como botões, o restante em “⋯”, um perigoso no final e solicitado. Escolhido, um deixa como aplicar {ação, escopo: seleção, ids}. |
| `chosen` | lista | `[]` | — | Com a seleção de muitos, os ids das linhas escolhidas, na ordem da lista. Uma página pode escrevê-la (uma lista de ids) para escolher; uma linha que deixa a lista deixa a escolha. Não está selecionada, que é a única linha aberta. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Devolve | Comportamento |
|:---|:---|:---|
| `setItems(args: object)` | objeto | A lista inteira e se mais se segue, juntas; termina uma solicitação de página. |
| `appendItems(args: object)` | objeto | A página seguinte após o que é mostrado; termina o pedido de página. |
| `upsert(args: object)` | objeto | Um novo item no início, ou um novo no seu lugar. |
| `detach(args: object\|string)` | objeto | Tire um item; o foco nele vai para o seu vizinho. |
| `rename(args: object\|string)` | objeto | Comece a renomear uma linha no lugar, como F2. |
| `openMenu(args: object\|string)` | objeto | Abra as ações de uma linha, como o “⋯” e Shift+F10 fazem. |
| `loadFailed(args: object)` | objeto | A primeira leitura falhou e não há nada para mostrar: no lugar do estado vazio, um erro como no sf-search (sf-empty-state). `error`: fonte indisponível, "Tentar novamente" envia `retry`; `no-access`: sem acesso; `refused`: mensagem do host (`text`), sem nada para clicar. O próximo `set-items` o remove. A fonte sf.data (`data-sf-source`) o chama sozinha. |
| `clearSelection()` | objeto | Deixa ir cada linha escolhida (selecione muitos) e envia selecione. Recusado (vazio) quando nada é escolhido. |
| `toggleChosen(args: object)` | objeto | Escolhe uma linha ou deixa-a ir, como faz uma pressão uma vez que uma linha é escolhida; o intervalo escolhe cada linha da última pressionada (Matriz). Rejeitada quando a seleção não é muitas ou a linha está desconhecida ou desativada. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | Uma linha é solicitada (vocabulário aberto): uma imprensa ou Enter; o hospedeiro abre e escreve de volta selecionado. |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | Uma das ações da linha foi escolhida: {ação, escopo: entrada, ids}; ou uma ação da barra da escolha (selecção de muitos): {ação, escopo: seleção, ids} com as linhas escolhidas (aplice o vocabulário). |
| `sf-list-rename` | `{ id: any, text: string }` | Uma linha foi renomeada no lugar; o novo texto é mostrado imediatamente. Cancelá-lo para manter o texto antigo. |
| `sf-list-retry` | objeto vazio | "Tentar novamente" no erro (`load-failed error`; dicionário §5, `retry`): o componente mostra o indicador de carregamento e o host repete a mesma solicitação (a fonte sf.data faz isso sozinha). Cancelar o evento mantém o erro. |
| `sf-list-attach` | `{ files: array, skipped: array }` | Os arquivos foram retirados na lista (dos arquivos de aceitação, decisão do proprietário C308 FO-1): o pedido para anexar lá (vocabulário §5 anexa); pulou nomes das pastas deixadas para fora. A lista não carrega nada por si mesma. |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | A escolha mudou (selecione muitos): os ids das linhas escolhidas, a sua contagem e o número de linhas. Seu nome DOM é sf-list- selecionado. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-list>`, contrato `smart.list`, versão `1.27.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Requer um aplicativo host conectado através de uma porta e pode mudar em futuras versões. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de blocos ocupa o espaço do componente. O servidor define o `data-sf-skeleton="block"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como uma lista. O componente define seu próprio nome. Teclado: `Tab`, `↑`, `↓`, `Home`, `End`, `Enter`, `F2`, `Shift+F10` e a tecla do menu de contexto. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## Veja também

- [Item de lista](/pt-br/smart/content/list-item/) — a linha usada na lista.
- [Feed](/pt-br/smart/content/list-feed/) — uma coluna de itens para leitura.
- [Estado vazio](/pt-br/smart/feedback/empty-state/) — o que mostrar quando não há linhas.
- Receitas: [Começando](/pt-br/recipes/progress/onboarding-checklist/), [Página primeira pintura](/pt-br/recipes/progress/first-paint/), [Seção vazia e primeira ação](/pt-br/recipes/progress/empty-state/), [Lista de registros](/pt-br/recipes/find/resource-list/), [Lista de correio e conversa](/pt-br/recipes/find/mail-chat-list/), [Lista de notificações](/pt-br/recipes/notify/notifications/) e [Eliminação](/pt-br/recipes/remove/delete/).
