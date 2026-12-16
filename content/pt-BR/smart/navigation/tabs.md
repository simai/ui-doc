---
title: "Abas"
description: "Alterne entre painéis relacionados sem sair da página."
profile: reference
---

# Abas

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

As abas exibem um entre vários painéis relacionados no mesmo espaço. Forneça os itens como texto abreviado, elementos filhos ou dados estruturados. O componente oferece navegação por teclado e suporte a leitores de tela.

Para as classes de base e o HTML estático sem JavaScript, consulte [Abas](/pt-br/components/navigation/tabs/).

## Exemplo

:::example {id="components/tabs/smart-overview" label="Resultado" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## Marcação

Dê ao grupo um nome, itens e painéis.

```html
<sf-tabs aria-label="Materiais do projeto" items="Visão geral|Equipe">
  <p slot="panel-0">Resumo do projeto.</p>
  <p slot="panel-1">Participantes e funções da equipe.</p>
</sf-tabs>
```

Forneça `items` como uma string separada por `|`, ou chame `setData()`. Associe conteúdo aos itens usando `panel-0`, `panel-1` e os slots subsequentes. O número de cada painel é seu índice na lista declarada, mesmo após os usuários reordenarem ou ocultarem os tabs. O componente define `role`, `aria-selected` e `aria-controls`, mantém um único `Tab`, e implementa navegação com teclas de seta. Defina `active-index` para o índice declarado do tab inicial, independentemente de sua posição exibida.

Após `::`, especifique campos separados por vírgula. Use `icon-start` e `icon-end` para os ícones.

```html
<sf-tabs items="Visão geral::icon-start=home|Configurações::icon-start=settings"></sf-tabs>
```

O atalho `items` suporta ícones e `disabled`. Use o `setItems()` para `key`, `count`, `href` e `pinned` (ver [Ícone, contagem e link](#ícone-contagem-e-link)).

Antes do código do componente renderizar a linha de abas, os painéis de fenda são elementos ordinários da página. Na carga inicial, a sobreposição do Loader cobre a página (ver [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código)). Para as abas inseridas mais tarde, esconda todos os painéis até que o elemento seja definido usando `sf-tabs:not(:defined) > [slot] { display: none; }` em `@layer project`. O manifesto declara um `block` esqueleto. Definir `data-sf-skeleton="block"` no servidor entregue `<sf-tabs>` para reservar a linha. Defina a sua altura com `--sf-skeleton-block-size`. Ele é padrão para a altura de um controle de tamanho 1.

## Variantes

### Aparência

`type` • sublinhar por padrão • [referência do atributo](#atributos)

Escolha entre dois estilos.

- **Underline** é o padrão quando o `type` é omitido. As etiquetas usam a cor do texto. Uma linha primária de 2 px fica diretamente sob a etiqueta selecionada. O espaço está reservado para o seu peso semi- aberrante, para que as abas vizinhas não se deslocam. As abas toquem, tornando a linha inteira clicável.
- **Pills** (`type="pills"`) dá à aba selecionada um preenchimento de tema leve. Outros rótulos não têm preenchimento ou borda.

:::example {id="components/tabs/smart-appearance" label="Abas sublinhadas e arredondadas"}
:::

### Tamanho

`size`, `type` • [referência do atributo](#atributos)

Use o `size` de `1/2`, `1` (por padrão) ou `2`. Com o `type="underline"`, a etiqueta tem um sublime e nenhum espaçamento interno lateral. As lacunas são de 20, 24 e 32 px, respectivamente. A altura total do controle de 32, 40 ou 48 px é clicável, e o sublime é de 2, 2 ou 3 px de espessura.

:::example {id="smart-components/tabs/sizes" label="Tamanho"}
:::

### Densidade

`data-sf-density` • [densidade](/pt-br/guide/size-and-type/density/)

Na densidade compacta (`data-sf-density="compact"` na raiz da tela ou do painel), as abas recuam um nível junto com os botões e campos. Não há um atributo de densidade separado; um `size` explícito prevalece sobre a densidade. No celular, os dois exemplos são iguais: lá a densidade não tem efeito.

:::example {id="smart-components/tabs/density" label="Normal e compacta" preview=inline}
:::

### Orientação

`type` • [referência do atributo](#atributos)

Com o `type="vertical"`, as abas formam uma coluna semelhante ao menu. As etiquetas alinham-se ao início da linha, e a ativa usa o preenchimento do item de menu atual. Navegue com Up e Down. Nos telefones, a coluna torna-se uma linha com Mais.

:::example {id="smart-components/tabs/vertical" label="Abas verticais"}
:::

### Apenas ícones

`variant`, `items` • [referência do atributo](#atributos)

Use o `variant="icons"` para abas compactas com ícones. Cada rótulo do `items` permanece o nome acessível do item.

:::example {id="smart-components/tabs/icons" label="Itens com apenas ícone"}
:::

## Estados

### Selecionado

`active-index` • padrão `0` • [referência do atributo](#atributos)

Defina o `active-index` para a aba inicial índice baseado em zero na lista declarada.

:::example {id="smart-components/tabs/active" label="Segunda aba selecionada"}
:::

### Desativado

Adicione `disabled` a um item de abreviatura para excluí-lo da navegação.

:::example {id="smart-components/tabs/disabled" label="Aba desativada"}
:::

## Comportamento

### Teclado

Teclas de seta ao longo das abas de interrupção do eixo do grupo e pule as desativadas. Os grupos verticais usam Up and Down. Veja Acessibilidade abaixo para o comportamento completo do teclado.

:::example {id="components/tabs/smart-keyboard" label="Resultado"}
:::

### Interruptor de duas opções

Use guias se cada opção exibir seu próprio painel. Para duas ou três opções sem painéis, use `<sf-segmented appearance="track">`.

```html
<sf-segmented appearance="track" aria-label="Aparência" value="edit"
  items='[{"value":"edit","label":"Editor"},{"value":"code","label":"Código"}]'></sf-segmented>
```

Este `radiogroup` suporta uma parada `Tab`, as teclas de seta, `Home` e `End`. Sua faixa é tão alta como um `sf-button` do mesmo `size`, por isso alinha-se com os botões em uma linha. As abas das pílulas seguem uma escala de altura diferente. Veja o [Controle segmentado](/pt-br/smart/actions/segmented/).

### Quando as abas não cabem na linha

Com `overflow="more"` (padrão), os painéis que não cabem são movidos para um menu de "Mais (n)" no final. Use `overflow="scroll"` para rolar a linha ou `overflow="wrap"` para múltiplas linhas. "Mais" abre um menu padrão, e a seleção de um painel o ativa. Os painéis ativos e fixos sempre permanecem visíveis, inclusive ao lado um do outro em telas estreitas. Os demais painéis cedem seu espaço. A seta para frente passa do último painel visível para "Mais", depois para o primeiro painel. A seta para trás passa de "Mais" para o último painel.

### Ícone, contagem e link

Um item passado para `setItems` pode ter um distintivo `icon`, um distintivo `count` após a sua etiqueta e um `href`. Escolha o nome do ícone no [Lista de ícones](/pt-br/components/content/icons/).

Se cada aba tem `href`, a linha se torna um `<nav>` de links comuns, com estilo idêntico, sem painéis. Use isto para seções de registro com URLs separadas. O link atual tem `aria-current="page"`. `Cmd` ou `Ctrl` mais clique abre uma nova aba do navegador. Use um `key` estável para configurações. Sem um, o componente usa o índice.

```js
tabs.setItems([
  {key: 'all', label: 'Todos', count: 128},
  {key: 'mine', label: 'Meus', count: 7, icon: 'person'},
  {key: 'archive', label: 'Arquivo'},
]);
```

:::example {id="smart-components/tabs/links" label="Barra de links"}
:::

### Aba na URL

`hash` • [referência do atributo](#atributos)

Ativar o `hash` para adicionar o `#<key>` à URL em uma nova entrada de histórico. Voltar restaura a página anterior, um link direto seleciona a página alvo e a recarga preserva a seleção. Um link para um elemento dentro de um painel também abre a sua página.

### Linha fixa e painéis sob demanda

`sticky`, `lazy` • [referência do atributo](#atributos)

Use o `sticky` para manter a linha de aba visível enquanto percorre um painel de configurações ou registros longos. Defina o desvio superior com o `--sf-tabs-sticky-top`. Habilite o `lazy` para renderizar cada painel quando aberto pela primeira vez e retê-lo depois, adiando painéis caros até que seja necessário.

:::example {id="smart-components/tabs/sticky" label="URL da aba e linha fixa" preview=sandbox}
:::

### Configurando abas

Com `configurable`, um "geleia de configuração de guias" abre um menu ordenável. Reorganize as guias com mouse, toque ou teclado e alterne a visibilidade com caixas de verificação. Uma guia fixa (`pinned: true`) exibe um ícone de fixação em vez de uma caixa de verificação ou manuseio de arrastar. As guias fixas permanecem no início na ordem declarada. As demais guias não podem antecipar-se a elas, `order` em `sf-tabs-settings-change` começa com as teclas, e `setSettings()` as move para a frente mesmo quando salvas em outra ordem. Elas nunca entram em "Mais". As alterações são aplicadas imediatamente. O reset é a única ação no rodapé.

:::example {id="smart-components/tabs/configurable" label="Mais"}
:::

O componente não persiste nas preferências. Ele emite `sf-tabs-settings-change` com `{order, hidden}` e `sf-tabs-settings-reset`. O aplicativo restaura as preferências salvas com `setSettings({order, hidden})`.

- As chaves desconhecidas são ignoradas.
- Uma aba que falta da ordem salva aparece na sua posição declarada e está visível.
- As abas ocultas ficam fora de Mais e podem ser restauradas nas configurações. Se abertas por link ou de código, uma aba oculta aparece na sua posição enquanto ativa.
- Após a reiniciação, a ordem declarada é mostrada até que o host chame `setSettings`. O host pode chamar o `setSettings({order: [], hidden: []})` ou deixar a ordem padrão no lugar.
- O evento `reason` é `order` após uma reordenação ou `visibility` após mostrar ou esconder uma aba.
- Quando o `sf-tabs-settings-change` dispara, a mudança já está visível. Salve-a sem ligar para o `setSettings()` novamente.

Para o primeiro renderização que reflecte a ordem do usuário, ligue para o `setSettings()` imediatamente após o `setItems()` na mesma tarefa após o `customElements.whenDefined('sf-tabs')`. Para armazenar um [vista pessoal](/pt-br/guide/smart-components/view-preferences/), escreva o `{v: 1, order, hidden}` até o `SF.Preferences.write('sf-tabs/<key>', …)` e leia-o com o `SF.Preferences.read()`.

### Abas aninhadas

Cada `<sf-tabs>` gerencia apenas seus itens imediatos. Os grupos afiados mantêm sua própria seleção, foco e painéis.

:::example {id="components/tabs/smart-nested" label="Resultado"}
:::

### Apresentação de dados e itens personalizados

O `setData({data})` toma arrays `tabs` e `panels` em `data`. Forneça um descritor de componentes inteligentes para o conteúdo personalizado da aba. O envoltório da aba, por si só, fornece o nome acessível e o foco das manipulações. A apresentação ninhada é decorativa.

:::example {id="components/tabs/smart-data" label="Resultado"}
:::

### Troca de abas por código

O `goTo(index)` abre uma aba pelo seu índice declarado baseado em zero mesmo após a reordenação. Não pode ativar uma aba desativada. Devolve o `{outcome: 'applied'}` ou o `{outcome: 'refused', reason}` sem um evento. A seleção do usuário emite um `sf-tabs-change` borbulhando com `detail.previous`, `detail.current`, `detail.item` e `detail.items`. Os índices anteriores e atuais referem-se à ordem declarada. O `item` completo inclui o `key`, `label` e `count`. Use o `onTabChange(handler)` para receber o novo índice como primeiro argumento.

No exemplo, o botão chama o `goTo(2)` e mostra o resultado. Clicando em uma aba chama o manipulador do `onTabChange`.

:::example {id="components/tabs/smart-go-to" label="Seleção de aba por código" preview=sandbox log="sf-tabs-change" log_open=true}
:::

Para armazenar a seleção em um parâmetro de consulta em vez do hash, escreva a aba .s `key` na URL e leia-a de volta. Use o `replaceState` para as teclas de setas, que mudam as abas com cada pressionamento, e o `pushState` para os cliques.

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

Se o servidor conhece a URL, defina o `active-index` no servidor para que o primeiro renderize mostre a aba direita.

## Acessibilidade

- Dê a cada grupo `<sf-tabs>` um nome acessível com `aria-label` ou `aria-labelledby`.
- As abas compartilham uma parada `Tab`. Setas ao longo do ciclo do eixo do grupo através de abas visível, habilitadas, movendo foco e abrindo cada uma. Após a última aba, a seta para a frente atinge Mais se estiver presente. Mais e as engrenagens são paragens separadas `Tab`. Setas horizontais revertem em layouts da direita à esquerda. `Home` e `End` vão para as primeiras e últimas abas disponíveis.
- Forneça uma etiqueta em `items` mesmo para `variant="icons"`. Ele fornece o nome acessível da aba somente com ícones.
- O `count` está incluído no nome acessível. Um ícone de guia marcado com "Disks" e contendo um valor de 3 é anunciado como "Disks 3".

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `type` | string | vazio | `underline`, `pills`, `full`, `vertical` | Padrão e sublinhado usam uma linha primária de 2 px sob a etiqueta selecionada com texto em superfície. Os ícones preenchem a aba selecionada com primary-container. Exibição vertical apresenta uma coluna no estilo de menu com rótulos iniciais e preenchimento da seleção do menu, dobrando em uma linha com Mais em celulares. O estilo antigo completo usa sublinhado com ajuste sempre. O uso é relatado em SF.deprecations até 2027-01-01 (journal entry value-tabs-full-to-underline). |
| `size` | string | `1` | `1/2`, `1`, `2` | — |
| `variant` | string | `buttons` | — | — |
| `top-position` | string | `start` | — | — |
| `active-index` | inteiro | `0` | a partir de 0 | — |
| `top-class` | string | vazio | — | — |
| `panel-class` | string | vazio | — | — |
| `overflow` | string | `more` | `scroll`, `wrap`, `more` | Mova todas as abas para um menu de "Mais (n)" no final, rola a linha ou distribua as abas em múltiplas linhas. "Mais" mantém a aba ativa na linha. |
| `fit` | string | `auto` | `auto`, `always`, `never` | Compartilhe a largura disponível igualmente quando as abas se encaixam, com cada uma pelo menos a sua largura intrínseca. O Auto aplica-se a duas ou quatro abas abaixo de uma largura de linha de 44 rem (passo do contêiner h1). Os itens que transbordam ainda se movem para Mais. Aplica-se apenas às abas horizontais. |
| `fold` | string | `auto` | `auto`, `never` | Para abas verticais, o auto se dobra em uma linha com Mais abaixo de uma largura do contêiner de 44 rem. Use nunca para manter a coluna em qualquer largura quando o hospedeiro gerenciar seu tamanho. |
| `configurable` | booleano | não | — | Adicione um engrenagem de configurações com uma lista triável, caixas de seleção da visibilidade para abas não marcadas e Reset. A máquina persiste nas configurações do `sf-tabs-settings-change`, `sf-tabs-settings-reset`, e `setSettings`({order, oculted}). |
| `lazy` | booleano | não | — | Render um painel na primeira seleção e mantê-lo no estado posteriormente. Até então, o painel oculto e vazio permanece como alvo para aria-controls. O primeiro evento de mudança é disparado após a renderização. Os painéis `<div role="tabpanel">` existentes, criados pela página, não são afetados. |
| `hash` | booleano | não | — | Adicionar o ID do item selecionado como um hash de URL em uma nova entrada de histórico, preservando o caminho e a consulta. Carregando o URL, Voltar, Reenviar ou um link para um item ou seu descendente seleciona a sua guia. Dê a cada item um ID. Habilite em apenas um sf-tabs por página. Não se aplica às barras de link. |
| `sticky` | booleano | não | — | A aba fica à vista enquanto os painéis passam (posição pegajosa em `--sf-tabs-sticky-top`, 0 por padrão), na superfície da página. Para longas visualizações de registro e configurações. |
| `selected` | string | vazio | — | o id da entrada da aba selecionada (a sua chave, ou o seu lugar) |
| `aria-label` | string | vazio | — | — |
| `items` | array | `[]` | — | Cada item de `setItems` aceita `key` (identificador estável nas configurações, com o índice como padrão), `icon`, `count`, `href` e `pinned`. Se todos os itens tiverem `href`, o componente cria links de navegação comuns. O link atual recebe `aria-current="page"`. Tab e Enter mantêm o comportamento nativo. Nesse modo, não há `tablist` nem navegação pelas setas. Se apenas uma aba tiver `href`, ativá-la abre o link. Abas fixadas ficam sempre visíveis. Uma aba desabilitada pode manter o foco, expõe `aria-disabled` e não permite seleção. Use `hint` para fornecer uma dica do Framework e uma descrição acessível, por exemplo, o motivo da desabilitação. Com `errors`, o leitor de tela anuncia a contagem junto do rótulo, como em “Acesso, 2 erros”. Defina as contagens por ID com `setErrors({id: n})`. O atributo aceita `label::flags\|label` ou um array JSON. Use JSON quando o rótulo contiver uma barra vertical ou dois-pontos duplos. |
| `settings` | objeto | — | — | — |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome da variante do modelo. |
| `root-class` | string | vazio | — | Classes adicionadas ao elemento raiz que o componente desenhar. |
| `root-style` | string | vazio | — | Declarações de estilo inline definidas no elemento raiz que o componente desenhar, propriedades personalizadas incluídas. |

Cada atributo tem uma propriedade camelCase correspondente no elemento. Por exemplo, o `icon-start` torna-se `iconStart`. A propriedade para o `template` é `templateName`.

### Métodos

| Método | Devolve | Descrição |
|:---|:---|:---|
| `setData(args: object)` | objeto | Junta dados para os dados atuais (uma função recebe os dados atuais e retorna os próximos) e re- enders. páginas ou itens se tornam itens de página; painéis ou conteúdo se tornam painéis. Um não- objeto é ignorado. |
| `setPanels(args: object)` | objeto | Substitui os painéis nos dados (uma função recebe os painéis atuais) e re- endereços. |
| `goTo(args: object\|number)` | objeto | Ativa a aba no índice (um índice fora do intervalo significa 0); Não faz nada para uma aba desativada ou ativa. Defina o índice ativo e emite o `sf-tabs-change`. |
| `goToError()` | objeto | Abre a primeira aba, na ordem das abas stand, cujo item tem erros e foca o primeiro campo errado no seu painel ([aria- invalid= true], [ inválido] ou : inválido), como o Salvar de um formulário faz após uma verificação falhada; recusado com nenhum erro quando nenhum deles tem. Não reportado como uma alteração. |
| `getData()` | objeto | Retorna o conjunto de dados com setData: {tabs, panels, ...}; {tabs: [], panels: []} quando nenhum foi definido. |
| `setItems(items: array\|function, reason?: string)` | objeto | Substitui as abas nos dados (uma função recebe as abas atuais) e re- endereços. |
| `setState(nextState: object)` | objeto | Escreve cada tecla como um atributo de kebab. Serializa itens como itens selecionados:flags separados por um tubo. Falso, nulo, não definido ou um valor vazio remove o atributo. Verdadeiro configura um atributo vazio. |
| `onTabChange(handler: function, options?: object\|boolean)` | objeto | Adiciona um ouvinte para o `sf-tabs-change`; o manipulador é chamado com (corrente, detalhe, evento). Ignora um manipulador não funcional. |
| `setSettings(settings: object)` | objeto | Aplica o arranjo armazenado da pessoa: {order: [keys], oculto: [keys]}. Uma tecla que os itens não têm mais é ignorada; um item que o nome da ordem não segue no seu lugar declarado, visível; uma aba pinneada nunca é oculta; a aba ativa é mostrada no lugar mesmo quando oculta. |
| `setErrors(errors: object)` | objeto | Fornece os erros de cada painel por id de entrada ({profil: 0, acesso: 2}); as abas mostram a contagem e dizem com o nome da aba. Um id não fornecido mantém os próprios erros do item. |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | — |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | A pessoa ordenou ou mostrou/ escondeu uma aba nas configurações; aplicada de uma vez. O hospedeiro mantém-a e dá-a de volta com setSettings. |
| `sf-tabs-settings-reset` | objeto vazio | O usuário solicitou a ordem declarada. O componente a mostra até que o host responda com setSettings. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-tabs>`, contrato `smart.tabs` versão `1.7.3` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como abas. Forneça uma etiqueta ou `aria-label`. Suporta `Tab`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `Enter` e `Space`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## Veja também

- O [Abas baseadas em classes](/pt-br/components/navigation/tabs/) — versão em HTML estático sem o elemento inteligente.
- O [Controle segmentado](/pt-br/smart/actions/segmented/) muda entre duas ou três opções sem painéis.
- O [Menu suspenso](/pt-br/smart/navigation/dropdown/) oferece uma lista recolhível para muitas opções.
- Recipe: [Salvar um formulário e erros de manuseio](/pt-br/recipes/edit/save-and-errors/)
