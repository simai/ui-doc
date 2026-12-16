---
title: "Área de edição do e-mail"
description: "Apresente o HTML final da mensagem, alterne a largura da prévia e selecione os blocos do e-mail."
---

# Área de edição do e-mail

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

A área de edição mostra o e-mail como ele será visto pelos destinatários. Inclui uma prévia em um quadro que impede a execução de scripts, um seletor de largura e avisos quando a prévia está desatualizada ou o e-mail é grande demais. Sobre a prévia aparecem os contornos dos blocos, uma barra de ações e uma árvore para navegação pelo teclado. O aplicativo fornece o HTML renderizado e seus dados. A área de edição informa as ações do usuário. Coloque-a no centro do editor de e-mails.

**Componente do conjunto `mail`.** O componente é distribuído em [SIMAI Mail](/pt-br/sets/mail/) (`simai/ui-mail`, pacote npm `@simai-studio/mail`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Mensagens](/pt-br/sets/mail/#versão-do-conjunto) para ver as versões dos componentes.

## Exemplo

:::example {id="smart-components/mail-canvas/overview" label="E-mail exibido com largura de 600 px"}
:::

Esses exemplos são executados na caixa de areia da documentação. Seu quadro aninhado não pode acessar o documento de e-mail, então os exemplos omitem a seleção de blocos e contornos de sobreposição. Ambos aparecem automaticamente na aplicação.

## Marcação

A marcação precisa apenas da tag e de seus atributos. Um script fornece dados no idioma do usuário através de propriedades.

## Variações

### Largura do telefone

:::example {id="smart-components/mail-canvas/phone" label="Prévia na largura de um celular"}
:::

### Avisos para um e-mail desatualizado ou grande

:::example {id="smart-components/mail-canvas/notes" label="Avisos sobre a mensagem"}
:::

## Comportamento

### Dados pessoais

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: 'Computador 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: 'Telefone 375', icon: 'smartphone'},
  {value: '320', label: 'Estreito 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: 'Cabeçalho · Logo'},
  {id: 'b2', label: 'Título'},
];
canvas.actions = [{id: 'up', label: 'Acima.'}, {id: 'remove', label: 'Excluir'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| Personalização | Significado |
|:---|:---|
| `html` | E-mail HTML como string. Defina a propriedade. O atributo é lido até que a propriedade seja atribuída. |
| `mark-attribute` | Atributo marcando um bloco no email. O padrão é `data-block`. Seu valor é o `id` do item. |
| `box-attribute` | Atributo marcando a caixa dentro de um bloco que a sobreposição descreve. Se vazio, a sobreposição descreve o próprio bloco. |
| `paper` | Seletor para o papel de e-mail dentro do quadro. O papel lança uma sombra quando o quadro é mais largo do que o e-mail. |
| `widths`, `width` | Larguras disponíveis `{value, label, icon, frame, icon-only, aria-label}` e a largura atual. Defina `frame` se a largura do quadro difere de `value`. |
| `selected` | Bloco selecionado. Um valor vazio limpa a seleção. |
| `stale` | Mostre o aviso de visualização desatualizado e mantenha a pré-visualização existente. |
| `weight` | Aviso de tamanho: `{bytes, max}` em kilobytes. Um valor vazio esconde o aviso. |
| `items` | Itens de email expostos à sobreposição: `{id, label, kind, parent, editable, rect}`. |
| `actions` | Barra de ferramentas do bloco selecionado: até 16 ações em forma de `{id, label, icon, shortcut, disabled, tone}`. Veja a documentação do `sf-editor-overlay`. |
| `accepts` | Grupos `sf-sortable` separados por espaço cujos itens podem ser deixados cair no e-mail. |
| `overlay-target` | O `id` de uma sobreposição que a aplicação colocou em outro lugar na página. |

A aplicação fornece `widths` e suas etiquetas e decide se um botão de telefone usa apenas um ícone (`icon-only`). O rótulo do quadro, avisos e nomes de sobreposição vêm dos recursos `lang/` do componente no idioma da página.

### Trate o e-mail como conteúdo não confiável

O quadro tem apenas `sandbox="allow-same-origin"`. Os scripts de e-mail não podem ser executados ou chegar à página. A página pode ler o e-mail para medir e marcá-lo. Uma sonda testa esse comportamento. Uma marca conta como um bloco apenas quando seu `id` está no `items`, então o e-mail não pode fornecer uma seleção arbitrária aa aplicação.

A aplicação controla o estilo de e-mail através do `html`, incluindo o fundo e o bloco de preenchimento. O componente adiciona uma folha de estilo ao quadro para o ponteiro sobre um bloco e a sombra de papel. Os contornos de sobreposição marcam o hover e a seleção sem tingir o e-mail ou alterar sua aparência. Selecionar um bloco não recarrega o e-mail.

### Atualizações bloco a bloco

O novo `html` atualiza o documento de quadro no lugar. O componente encontra blocos por `mark-attribute`, move-os conforme necessário e deixa blocos inalterados sozinhos. O quadro mantém sua posição de rolagem sem recarregar ou cintilar, e os blocos movidos animam no lugar. Apenas uma alteração no cabeçalho do documento (doctype, atributos `<html>` ou `<head>`) requer uma reescrita completa. O texto que está sendo editado no e-mail permanece intocado.

### Última pré-visualização bem sucedida

O `html` em branco preserva a última pré-visualização. Durante uma reescrita completa, a pré-visualização anterior permanece visível e o elemento carrega `data-sf-drawing` até que o novo documento seja carregado. `stale` apresenta apenas um aviso. Se a renderização falhar, a aplicação simplesmente omite o novo `html`. O componente preserva a rolagem através de redesenhos e mudanças de largura. Para limpar a tela, passe um documento HTML vazio como uma string.

### Eventos

| Evento | Quando ocorre | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | Clique em um bloco ou no espaço ao redor dele, ou selecione na árvore de sobreposição. Uma `id` vazia limpa a seleção. | `{ids, id}` |
| `sf-mail-canvas-hover` | O ponteiro moveu-se para um bloco diferente. Um vazio `id` não há nenhum bloco sob ele. | `{id}` |
| `change` | O usuário mudou de largura. O componente já aplicou a nova largura. | `{value, previous}` |
| `sf-mail-canvas-apply` | Escolha uma ação da barra de ferramentas. | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | Selecione + no e-mail ou solte um item de um grupo no `accepts`. | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | Mova um nó com a alça de sobreposição. | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | Edite o texto diretamente no email. O cancelamento do evento restaura o texto anterior. | `{id, value, previous}` |
| `sf-mail-canvas-draw` | O novo e-mail foi carregado ou corrigido. O quadro ainda não foi medido. | `{}` |

No `draw`, a aplicação pode ajustar o documento através do `canvas.frameDocument` antes da altura do quadro ser medida. Os próprios eventos da sobreposição continuam a borbulhar. Ouça os eventos do componente de tela.

### Ações

| Ação | Descrição | Resultado |
|:---|:---|:---|
| `select {id}` | Selecione a partir de um clique. Omita `id` para limpar a seleção. | `applied`; `refused unknown` |
| `set-width {value}` | Mude a largura a partir do botão. | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | Traga um bloco à vista. Sem `id`, revele o bloco selecionado. | `applied`; `refused unknown`, `unchanged` |
| `refresh` | Remeça o quadro e atualize a sobreposição, por exemplo, depois de um `transform` em um ancestral. | `applied` |

Os Getters expõem o quadro (`canvas.frame`), seu documento (`canvas.frameDocument`) e a sobreposição (`canvas.overlay`) para `setDropFilter`, `setMessages`, `setInsertionTarget` e `edit`.

### Colocação sobreposição

A sobreposição embutida fica dentro da região de rolagem antes do quadro, de modo que os contornos e a barra de ferramentas rolam com o e-mail. O espaço acima do e-mail permite que a barra de ferramentas fique acima até mesmo do primeiro bloco. Um antepassado com `contain: layout` não interfere.

Uma sobreposição em outro lugar na página rastreia a rolagem através de um script, com um atraso de um quadro. Use `overlay-target` somente se a sobreposição tiver que viver fora do componente.

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="Camada de edição sobre a mensagem.">
  <sf-editor-overlay id="canvas-overlay" label="Pré-visualização"></sf-editor-overlay>
</section>
```

Com o `overlay-target`, o componente omite sua sobreposição embutida. Ele conecta a sobreposição da aplicação ao quadro, fornece seus nós, ações e seleção e encaminha seus eventos como eventos de tela. Se a página não tiver `id` correspondente, o componente registra um aviso e olha novamente na próxima renderização.

## Acessibilidade

O seletor de largura vem primeiro na ordem Tab, depois a árvore de sobreposição. O quadro e os links de email são ignorados. A árvore e a barra de ferramentas usam as teclas `sf-editor-overlay` (veja sua documentação): setas, Casa e Fim, Entre para chegar à barra de ferramentas ou edite e Escape. Depois de clicar no e-mail, essas chaves também funcionam dentro do quadro. O aviso de tamanho é uma região de status. O quadro e a sobreposição têm nomes no idioma da página.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `html` | string | vazio | — | Email renderizado como uma string HTML. Um valor vazio preserva a última visualização bem-sucedida. |
| `selected` | string | vazio | — | Bloco selecionado. Um valor vazio limpa a seleção. |
| `width` | string | vazio | — | Largura atual por valor. Um valor vazio ou desconhecido usa a primeira entrada em larguras. O componente atualiza quando o usuário clica em uma largura. |
| `stale` | booleano | não | — | Marque a pré-visualização como desatualizada. A visualização permanece visível. |
| `accepts` | string | vazio | — | Grupos sf-sortable separados por espaço cujos itens podem ser deixados cair no e-mail (a sobreposição aceita). |
| `mark-attribute` | string | `data-block` | — | Atributo que marca um bloco. Seu valor é o ID do item. O nome deve começar com data-. |
| `box-attribute` | string | vazio | — | Atributo marcando a caixa dentro do bloco que a sobreposição descreve. Se estiver vazio, use o próprio bloco. Use um nome de atributo `data-`. |
| `paper` | string | vazio | — | Seletor para o papel de e-mail dentro do quadro. O papel lança uma sombra quando o quadro é mais largo do que o e-mail. Caso contrário, o quadro lança a sombra. |
| `overlay-target` | string | vazio | — | O id de um sf-editor-overlay a aplicação coloca em outro lugar na página fora de um antepassado com conter (simai/ui-source#58). Se vazia, a sobreposição vive na própria marcação do componente. |
| `widths` | array de objetos | `[]` | — | As larguras propostas no formato `sf-segmented`: `{value, label, icon, icon-only, aria-label}`. `value` — largura da mensagem; `frame` — largura da moldura em pixels, se for diferente de `value`. Vazio — não há interruptor, a moldura ocupa todo o espaço. |
| `weight` | objeto | `{}` | — | E-mail HTML {bytes, max} em kilobytes, para o aviso quando o e-mail se aproxima do limite de recorte. Se vazio, não aparece nenhum aviso. |
| `items` | array de objetos | `[]` | — | Itens de sobreposição que definem quais nós de e-mail são blocos: {id, label, kind, parent, editable, rect}. Uma marca sem um ID correspondente é ignorada. |
| `actions` | array de objetos | `[]` | — | Até 16 ações de barra de ferramentas para o bloco selecionado, cada `{id, label, icon, shortcut, disabled, tone}`. A sobreposição os valida. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
|:---|:---|:---|
| `select(id: any)` | objeto | Selecione um bloco a partir de um clique. Omit id para limpar a seleção. Retorna recusadas não são conhecidas se o bloco está ausente dos itens. |
| `setWidth(value: string)` | objeto | Muda de largura a partir de um botão. Retorna recusadas não são conhecidas se a largura não estiver disponível ou inalterada se já tiver sido selecionada. |
| `reveal(id: any)` | objeto | Traga um bloco à vista, inadimplente para o bloco selecionado quando o id é omitido. Retornos recusados desconhecidos ou inalterados se já visíveis. |
| `refresh()` | objeto | Remeça o quadro e atualize a sobreposição após uma mudança não relatada, como uma transformação em um ancestral. |

### Eventos

Os eventos disparam sobre o elemento e a bolha. Nomes de eventos usam verbos do [Um léxico comum](/pt-br/guide/smart-components/names/). Veja o [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando é disparado |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | Um id vazio significa que não há seleção. |
| `sf-mail-canvas-hover` | `{ id: any }` | Um id vazio significa que nenhum bloco está sob o ponteiro. |
| `change` | `{ value: string, previous: string }` | A largura alterada: {value, previous}. |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | Ação da barra de ferramentas escolhida para o bloco: {action, scope, ids}. |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | Bloco solicitado em uma posição: {parent, slot, index, item, from, mode}. |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | Mova o bloco para uma posição: {ids, id, parent, position, slot}. |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | Texto do nó alterado: {id, value, previous}. Cancelar para restaurar o texto anterior. |
| `sf-mail-canvas-draw` | objeto vazio | O quadro contém um novo e-mail que ainda precisa ser medido. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-mail-canvas>`, contrato `smart.mail-canvas`, versão `1.1.10` |
| Distribuição | Pacote `mail` ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Requer uma aplicaçãa aplicação conectado através de uma porta e pode mudar em futuras versões. |
| Acessibilidade | Anunciado como uma região de página. O componente fornece seu próprio nome. Controles do teclado: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Esc`. |
| Origem | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| Regra da classe | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
