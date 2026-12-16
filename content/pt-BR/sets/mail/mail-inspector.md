---
title: "Painel de propriedades do e-mail"
description: "Crie o painel de propriedades do bloco selecionado com título, ações, caminho de navegação, abas, seções e campos definidos pela aplicação."
---

# Painel de propriedades do e-mail

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

O painel de propriedades permite configurar o bloco selecionado. Inclui cabeçalho, ações, trilha de navegação, abas, seções e os campos do editor. O aplicativo fornece o valor, o erro, a dica e o texto de exemplo de cada campo no idioma do usuário. Também gerencia os dados do e-mail, o armazenamento, as regras de endereço e a validação. O painel informa as ações do usuário e exibe o formulário atualizado. Coloque-o à direita da área de edição.

**Componente do conjunto `mail`.** O componente é distribuído em [SIMAI Mail](/pt-br/sets/mail/) (`simai/ui-mail`, pacote npm `@simai-studio/mail`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Mensagens](/pt-br/sets/mail/#versão-do-conjunto) para ver as versões dos componentes.

## Exemplo

:::example {id="smart-components/mail-inspector/overview" label="Botão com todos os tipos de campo"}
:::

## Marcação

A marcação precisa apenas da tag e de seus atributos. Um script fornece dados no idioma do usuário através de propriedades.

## Variações

### Guias de e-mail com campos na primeira guia

:::example {id="smart-components/mail-inspector/letter" label="Abas da mensagem com campos na primeira aba"}
:::

### Caminho da lista e pai

:::example {id="smart-components/mail-inspector/item" label="Item da lista com caminho de navegação e nível superior"}
:::

## Comportamento

### Dados pessoais

```js
panel.setAttribute('heading', 'Botão');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // De quem é esta forma?: id Bloco
panel.headActions = ['duplicate', 'delete']; // ou ['replace'] do cabeçalho e do rodapé
panel.levels = [{text: 'Botão'}, {text: 'Expandido'}];
panel.notice = {text: 'A razão para a obtenção e o link da resposta — estão nos parâmetros do e-mail..', action: 'Abrir as configurações do e-mail.'};
panel.sections = [
  {key: 'button:content', title: 'Conteúdo', fields: [
    {kind: 'text', path: '/text', label: 'Texto', value: 'Mais informações.', required: true},
    {kind: 'link', path: '/url', label: 'Link', value: 'htt', placeholder: 'https://', error: 'Preciso de um endereço. https://'},
  ]},
  {key: 'button:look', title: 'Aparência', fields: [
    {kind: 'select', path: '/tone', label: 'Matiz', value: '', options: [{value: '', text: '— não —'}, {value: 'accent', text: 'Acentuação'}]},
  ]},
];
```

O `path` de um campo identifica isso em eventos. O componente trata o caminho como opaco. Passe uma nova matriz para o formulário de modo que o componente reconheça a resposta da aplicação.

### Campos

Campos partilhados: `kind`, `path`, `label`, `value`, `error`, `hint`, `placeholder`, `required`, `disabled`.

| `kind` | Finalidade | Propriedades adicionais |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`, cresce de duas a doze linhas | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input` para a URL | O mesmo que `text` |
| `number` | `sf-input` com um teclado numérico | O mesmo que `text`. Use `inputmode: 'decimal'` por um preço. |
| `select` | `sf-dropdown` | `options: [{value, text}]`. `value: ''` não seleciona nenhum. |
| `switch` | `sf-switch` | Booleano `value` |
| `group` | Campos sob um rótulo, por exemplo, um preço | `rows: [[campo], [campo]]`. Uma linha de dois campos exibe os campos lado a lado. |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` ou `null`, `accept`, `emptyText`, `ariaLabel`, `choices: [{value, text}]`, `chooseLabel`, `choosePlaceholder` |
| `items` | Uma lista construída com `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint` aparece como texto abaixo do campo, então um leitor de tela também pode anunciar um valor de marca herdado. Use `inheritedValue` para o valor de marca de um campo vazio.

### Texto sendo editado

O elemento não valida o valor: `change` contém o texto digitado. Se a aplicação não aceitar o valor, ela define `error` no campo. Enquanto `error` estiver presente, o campo mantém o que a pessoa digitou. Uma nova renderização preserva o foco e a posição do cursor. O componente não sobrescreve o campo em foco. Quando a pessoa sai de um campo sem erro, ele volta a mostrar o valor fornecido pela aplicação. Não é necessário esperar pelo texto em `value`. Se a aplicação mantiver o rascunho após o encerramento do formulário (por exemplo, ao alternar entre blocos), deve enviá-lo em `value` junto com `error`.

`form-key` identifica o formulário. Mudando-o reconstrói o formulário e limpa o rascunho anterior, de modo que o campo `/title` de um bloco não pode pegar o texto de outro bloco.

### Seções

Uma única seção exibe campos sem um cabeçalho. Para várias seções, o componente gerencia a expansão como um estado de apresentação, emite `toggle` e mantém as chaves fechadas no `closedSections`. Estado segue a chave de seção: `button:look`, por exemplo, lembra o mesmo estado colapsado para cada botão. Um aplicação que persista nessa preferência pode passar a lista de volta.

### Abas e painéis de host

Passe o `tabs: [{id, label, slot}]` e use o `tab` para identificar a guia ativa. O componente atualiza o `tab` e emite um evento quando o usuário seleciona um. A aplicação pode selecionar outra guia. Uma aba sem um `slot` mostra o formulário (`sections`). Uma guia com um `slot` mostra um painel de editor fornecido pela aplicação, como Marca, Imagens ou Versões.

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

Substitua um painel com `panel.setSlot('brand', node)`.

### Breadcrumbs e Escape

`levels` lista a hierarquia de cima para baixo, terminando no local atual. Dois ou mais níveis formam uma trilha de pão. Um único nível usa apenas o título. Na forma, Escape solicita o pai do último nível. Com um nível, `index` é `-1`, ou seja, o pai da hierarquia exibida, por exemplo, de um bloco para configurações de e-mail. Sem níveis, a fuga é ignorada. Um menu suspenso aberto, menu, diálogo ou operação de arrastar manipula Escape primeiro.

### Imagem

O campo de imagem não faz upload. No `attach`, a aplicação armazena o arquivo e devolve o `value` salvo. Se rejeitado, devolva o anterior `value` e `error` para restaurar a imagem antiga. Tentar remover uma imagem necessária restaura-a com uma explicação e não emite nenhum evento. O componente também explica formatos de imagem não suportados. A seleção de `choices` emite `change` com o valor selecionado.

### Eventos

| Evento | Quando ocorre | `detail` |
|:---|:---|:---|
| `change` | Um campo mudou. `typed` indica a entrada do teclado. O componente emite seu evento de nome nativo no elementa aplicação. Os eventos individuais de campos `input` e `change` ficam dentro. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | Um arquivo foi selecionado ou deixado cair no campo de imagem. | `{path, files}` |
| `sf-mail-inspector-detach` | A remoção foi selecionada para uma imagem opcional. | `{path}` |
| `sf-mail-inspector-toggle` | Uma seção aberta ou fechada. | `{key, open}` |
| `sf-mail-inspector-level` | Um pão foi selecionado ou Escape foi pressionado. | `{index}` |
| `sf-mail-inspector-tab` | Uma aba foi selecionada. | `{id}` |
| `sf-mail-inspector-notice-action` | O botão de ação de aviso foi pressionado. | `{}` |
| `sf-mail-inspector-duplicate` | Duplicado ao lado do cabeçalho foi pressionado. | `{}` |
| `sf-mail-inspector-delete` | Apagar ao lado do cabeçalho foi pressionado. | `{}` |
| `sf-mail-inspector-replace` | Variante de mudança ao lado do cabeçalho foi pressionado. | `{}` |
| `sf-mail-inspector-item-toggle` | Um item foi expandido ou entrou em colapso. A aplicação passa o valor `open` atualizado de volta. | `{path, index, open}` |
| `sf-mail-inspector-item-add` | Adicionar item foi selecionado. | `{path}` |
| `sf-mail-inspector-item-move` | Arraste uma linha, use Alt + Arrow ou escolha uma ação de movimento de.... | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | Selecione Duplicar de.... | `{path, index}` |
| `sf-mail-inspector-item-delete` | Selecione Excluir de.... | `{path, index}` |

### Ações

| Ação | Descrição | Resultado |
|:---|:---|:---|
| `duplicate`, `delete`, `replace` | O mesmo que o botão ao lado do cabeçalho. | `applied`; `refused unknown` |
| `level-up` | O mesmo que fuga. | `applied`; `refused top` |
| `go-to-level {index}` | O mesmo que clicar em um pão. | `applied`; `refused unknown` |
| `open-tab {id}` | Solicite uma aba. | `applied`; `refused unknown` |
| `toggle-section {key}` | O mesmo que clicar em um cabeçalho de seção. | `applied`; `refused unknown` |
| `item-toggle {path, index}` | Expandir ou colapsar um item. | `applied`; `refused unknown` |
| `item-add {path}` | O mesmo que Adicionar item. | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}` ou `{path, index, by}` | Solicite um movimento. | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | Solicite uma cópia. | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | Pedido de eliminação. | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | Concentre o item após a renderização. | `applied`; `refused unknown` |

## Acessibilidade

Ao pressionar a tecla Enter e a tecla Espaço, o elemento é exibido. Alt+teclas de seta move o elemento e exibem a posição no estado. Shift+F10 abre ⋯. Após a ação no lista, o foco é movido para o elemento alterado, quando a aplicação retorna a lista. Os elementos ⋯ têm o nome ”Ação no elemento: &lt;nome&gt;”, por isso, dois elementos não parecem iguais.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `heading` | string | vazio | — | Inspector nomeando o objeto que está sendo editado, na linguagem do usuário. |
| `heading-icon` | string | vazio | — | Ícone antes do título. |
| `form-key` | string | vazio | — | Proprietário do formulário, como um ID de bloco. Alterá-lo rende o formulário e descarta o texto inserido para o anterior. |
| `tab` | string | vazio | — | ID da guia ativa. Padrão para a primeira aba. |
| `levels` | array de objetos | `[]` | — | Trilha de Breadcrumb de cima para baixo: [ {text} ]. O último nível é o local atual. Uma trilha é mostrada para dois ou mais níveis. Com um nível, Escape ainda solicita seus pais. |
| `head-actions` | lista | `[]` | — | Ações ordenadas ao lado do título: qualquer uma de duplicar, excluir e substituir. |
| `notice` | objeto | `{}` | — | Observe abaixo o título: {text, action}. A ação de fornecimento adiciona um botão com esse rótulo que emite aviso-ação. |
| `tabs` | array de objetos | `[]` | — | Tabs: {id, label, slot}. Uma guia com slot mostra o painel host nesse slot. Sem um slot, ele mostra o formulário (seções). Se vazio, mostre o formulário sem abas. |
| `sections` | array de objetos | `[]` | — | Seções do formulário: {key, title, fields}. Uma única seção mostra seus campos sem um controle de divulgação. Um campo tem {kind, path, label, value, error, hint, placeholder, required, disabled,...}. Veja x-registry.contracts.field para cada tipo. |
| `closed-sections` | lista | `[]` | — | Chaves de seções que o usuário fechou. O componente atualiza a lista. A aplicação pode persistir e passá-lo de volta. Seções que compartilham uma chave entre formulários compartilham a preferência. |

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
| `duplicate()` | objeto | O mesmo que duplicar. Os retornos recusados não são conhecidos se as ações de cabeça o excluem. |
| `delete()` | objeto | O mesmo que Delete. Os retornos recusados não são conhecidos se as ações de cabeça o excluem. |
| `replace()` | objeto | A mesma variante de mudança. Os retornos recusados não são conhecidos se as ações de cabeça o excluem. |
| `levelUp()` | objeto | O mesmo que fuga. Os retornos são recusados quando não há níveis. |
| `goToLevel(args: object)` | objeto | O mesmo que escolher uma farinha de pão. Pode retornar recusado desconhecido. |
| `openTab(args: object)` | objeto | Emita a aba a partir de um clique da guia. A aplicação passa a guia selecionada para trás. Pode retornar recusado desconhecido. |
| `toggleSection(args: object)` | objeto | Abrir ou fechar uma seção a partir de seu cabeçalho. Pode retornar recusado desconhecido. |
| `itemToggle(args: object)` | objeto | Expandir ou colapsar um item. Pode retornar recusado desconhecido. |
| `itemAdd(args: object)` | objeto | O mesmo que Adicionar item. Pode retornar recusado desconhecido ou cheio. |
| `itemMove(args: object)` | objeto | Solicite uma mudança para uma posição ou por vários passos. Pode retornar recusado desconhecido ou inalterado. |
| `itemDuplicate(args: object)` | objeto | O mesmo que duplicado de... Pode retornar recusado desconhecido ou cheio. |
| `itemDelete(args: object)` | objeto | O mesmo que Delete from... Pode retornar recusado desconhecido ou menos. |
| `focusItem(args: object)` | objeto | Concentre o controle de divulgação do item após a renderização. Retornos recusados desconhecidos sem caminho. |

### Eventos

Os eventos disparam sobre o elemento e a bolha. Nomes de eventos usam verbos do [Um léxico comum](/pt-br/guide/smart-components/names/). Veja o [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando é disparado |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | O campo agora tem esse valor: {path, value, typed}. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | Pedido de armazenamento de arquivos para o campo: {path, files}. |
| `sf-mail-inspector-detach` | `{ path: string }` | Pedido de remoção da imagem do campo: {path}. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | Seção aberta ou fechada: {key, open}. |
| `sf-mail-inspector-level` | `{ index: number }` | Pedido para navegar até um nível de breadcrumb: {index}. |
| `sf-mail-inspector-tab` | `{ id: any }` | Tab selecionado: {id}. |
| `sf-mail-inspector-notice-action` | objeto vazio | O botão de aviso foi pressionado. |
| `sf-mail-inspector-duplicate` | objeto vazio | Solicite uma cópia do objeto que está sendo editado. |
| `sf-mail-inspector-delete` | objeto vazio | Solicitar a exclusão do objeto que está sendo editado. |
| `sf-mail-inspector-replace` | objeto vazio | Solicite uma variante diferente para o objeto que está sendo editado. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | Expanda ou colapse este item: {path, index, open}. |
| `sf-mail-inspector-item-add` | `{ path: string }` | Adicione um item a esta lista: {path}. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | Mova um item dentro da lista: {path, from, to}. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | Solicite uma cópia do item: {path, index}. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | Pedido de eliminação do item: {path, index}. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-mail-inspector>`, contrato `smart.mail-inspector`, versão `1.1.5` |
| Distribuição | Pacote `mail` ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Requer uma aplicaçãa aplicação conectado através de uma porta e pode mudar em futuras versões. |
| Acessibilidade | Usa o papel `form`. O componente fornece seu próprio nome. Controles do teclado: `Tab`, `Esc`, `Enter`, `Espaço`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Shift+F10`. |
| Origem | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| Regra da classe | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
