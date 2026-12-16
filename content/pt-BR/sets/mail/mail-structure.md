---
title: "Estrutura da mensagem"
description: "Mostre as configurações da mensagem e os blocos na ordem do e-mail. A aplicação processa as alterações solicitadas."
---

# Estrutura da mensagem

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

O painel de estrutura mostra as configurações do e-mail, uma linha por bloco na ordem do e-mail e um controle para adicionar blocos. O painel informa o que o usuário solicitou. O aplicativo atualiza o e-mail e devolve as linhas atualizadas. Coloque o painel na coluna esquerda do editor, junto à biblioteca.

**Componente do conjunto `mail`.** O componente é distribuído em [SIMAI Mail](/pt-br/sets/mail/) (`simai/ui-mail`, pacote npm `@simai-studio/mail`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Mensagens](/pt-br/sets/mail/#versão-do-conjunto) para ver as versões dos componentes.

## Exemplo

:::example {id="smart-components/mail-structure/overview" label="Título selecionado"}
:::

## Marcação

A marcação precisa apenas da tag e de seus atributos. Um script fornece dados no idioma do usuário através de propriedades.

## Variações

### Configurações de e-mail selecionadas

:::example {id="smart-components/mail-structure/settings" label="Configurações da mensagem selecionadas"}
:::

## Estados

### E-mail sem blocos

:::example {id="smart-components/mail-structure/empty" label="Mensagem sem blocos"}
:::

## Comportamento

### Dados pessoais

```js
structure.rows = [
  {id: 'b1', title: 'Cabeçalho · Logo', icon: 'image', family: 'header'},
  {id: 'b2', title: 'Título', summary: 'Correspondência de outono', icon: 'title'},
  {id: 'b5', title: 'Rodapé · Simples.', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: 'Base.'}, {value: 'text', label: 'Texto', icon: 'notes'}];
```

Um `selected` vazio significa que as configurações de e-mail são selecionadas. Se o `inserterItems` estiver ausente, não há pontos de inserção entre as linhas.

### Cabeçalho e rodapé

Uma fila com `family` é fixada. Um pino substitui a alça de arrasto e a linha não pode ser movida, copiada ou excluída. Essas ações retornam `refused pinned` e exibem uma mensagem de status. Os blocos ficam entre o cabeçalho e o rodapé. Se um drag ou inserção visar uma posição fora desses limites, o `index` do evento é a posição permitida mais próxima. Se não houver outros blocos, um cartão ”Adicionar seu primeiro bloco” aparece antes do rodapé e a linha separada Add block é omitida.

### Eventos

| Evento | Quando ocorre | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | Selecione uma linha ou configurações de e-mail. Um `id` vazio significa configurações. `keyboard` indica uma seleção de teclado. | `{id, keyboard}` |
| `sf-mail-structure-move` | Arraste uma linha, use Alt + Arrow ou escolha uma ação de movimento de.... | `{id, index}` |
| `sf-mail-structure-insert` | Escolha um ponto de inserção entre linhas. | `{type, index}` |
| `sf-mail-structure-add` | Selecione Adicionar bloco. A aplicação escolhe a posição. | `{}` |
| `sf-mail-structure-duplicate` | Selecione Duplicar de.... | `{id}` |
| `sf-mail-structure-delete` | Selecione Delete de... ou pressione Delete. | `{ids: [id], id}` |
| `sf-mail-structure-replace` | Selecione Alterar variante do cabeçalho ou do rodapé... menu. | `{family}` |

### Ações

| Ação | Descrição | Resultado |
|:---|:---|:---|
| `select {id}` | Selecione a partir de uma linha. | `applied`; `refused unknown` |
| `move {id, index}` ou `{id, by}` | Solicite um movimento. | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | Solicite um novo bloco. | `applied`; `refused unknown` |
| `add` | O mesmo que adicionar bloco. | `applied` |
| `duplicate {id}` | Solicite uma cópia. | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | Pedido de eliminação. | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | Solicite outra variante para uma posição fixa. | `applied`; `refused unknown`, `not-pinned` |

## Acessibilidade

Primeiro, uma linha de parâmetros, depois uma lista – uma parada “Tab” na linha selecionada. As setas, Home e End movem-se pelas linhas; Enter e espaço selecionam; Alt+setas movem; Delete apaga; Shift+F10 abre ⋯. O botão ⋯ tem o nome «Ações com o bloco: &lt;Título&gt;». Assim, os nomes distinguem as linhas. A linha selecionada é indicada por `aria-current` e pela cor.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `selected` | string | vazio | — | Bloco selecionado. Um valor vazio seleciona as configurações de e-mail. |
| `rows` | array de objetos | `[]` | — | Uma linha por bloco na ordem de e-mail: {id, title, summary, icon, family}. A família identifica uma posição presente em cada e-mail (cabeçalho ou rodapé). Essas posições permanecem fixas e os blocos não podem se mover fora delas. |
| `inserter-items` | array de objetos | `[]` | — | Tipos de blocos oferecidos em pontos de inserção entre linhas, em sf-sortable formato: {value, label, icon, caption, keywords} e {type: ’heading’, label}. Uma matriz vazia esconde os pontos de inserção. |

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
| `select(id: any)` | objeto | Selecione o bloco a partir de sua linha ou selecione configurações de e-mail sem um ID. Retorna recusadas desconhecidas para um bloco ausente dos dados. |
| `move(id: any, index: number, by: number)` | objeto | Solicite um movimento para indexar ou por um número de posições entre as linhas fixadas. Retornos recusados fixados para uma posição fixa, ou inalterados se o bloco permanecer no lugar. |
| `insert(type: any, index: number)` | objeto | Solicite um novo bloco a partir de um ponto de inserção. Retorna recusadas não são conhecidas se o tipo não for oferecido. |
| `add()` | objeto | Solicite um bloco a partir de Adicionar bloco. |
| `duplicate(id: any)` | objeto | Solicite uma cópia. Retorna recusadas fixadas para uma posição fixa. |
| `delete(id: any)` | objeto | Emite delete para solicitar a remoção. Retorna recusadas fixadas para uma posição fixa. |
| `replace(id: any)` | objeto | Solicite outra variante para uma posição fixa. Os retornos não foram recusados para um bloco comum. |

### Eventos

Os eventos disparam sobre o elemento e a bolha. Nomes de eventos usam verbos do [Um léxico comum](/pt-br/guide/smart-components/names/). Veja o [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando é disparado |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | Bloco selecionado: {id, keyboard}. Um ID vazio seleciona as configurações de e-mail. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | Mova este bloco para esta posição: {id, index}. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | Insira um novo bloco deste tipo nesta posição: {type, index}. |
| `sf-mail-structure-add` | objeto vazio | Um bloco foi solicitado. A aplicação escolhe a sua posição. |
| `sf-mail-structure-duplicate` | `{ id: any }` | Solicite uma cópia deste bloco: {id}. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | Pedido de eliminação deste bloco: {ids: [id], id}. |
| `sf-mail-structure-replace` | `{ family: any }` | Solicite outra variante para esta posição: {family}. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-mail-structure>`, contrato `smart.mail-structure`, versão `1.1.2` |
| Distribuição | Pacote `mail` ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Requer uma aplicaçãa aplicação conectado através de uma porta e pode mudar em futuras versões. |
| Acessibilidade | Anunciado como uma lista. O componente fornece seu próprio nome. Controles do teclado: `Tab`, `Enter`, `Espaço`, `↑`, `↓`, `Home`, `End`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Delete`, `Shift+F10`. |
| Origem | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| Regra da classe | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
