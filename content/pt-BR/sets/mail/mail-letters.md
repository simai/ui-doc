---
title: "Lista de mensagens"
description: "Busque mensagens pelo título, altere a ordem e abra, duplique, renomeie ou exclua um e-mail a partir de sua linha."
---

# Lista de mensagens

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

A lista exibe os e-mails do usuário no editor. É possível buscar por nome, alterar a ordenação e abrir um e-mail pela linha correspondente. O menu ⋯ oferece as opções de copiar, renomear e excluir. A lista informa a escolha. O aplicativo fornece, armazena e atualiza os e-mails. Use a lista na primeira página do editor.

**Componente do conjunto `mail`.** O componente é distribuído em [SIMAI Mail](/pt-br/sets/mail/) (`simai/ui-mail`, pacote npm `@simai-studio/mail`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Mensagens](/pt-br/sets/mail/#versão-do-conjunto) para ver as versões dos componentes.

## Exemplo

:::example {id="smart-components/mail-letters/overview" label="Quatro mensagens, com a primeira aberta no editor"}
:::

## Marcação

A marcação precisa apenas da tag. Passe os e-mails através da propriedade `letters` no seu script.

- A mensagem — `{id, title, at, blocks}`. `at` — é um momento de mudança, e não uma frase: a própria linha indica “5 minutos atrás” na linguagem da página. `blocks` — é o número de blocos, e a própria linha seleciona a forma da palavra: “1 bloco”, “4 blocos”, “7 blocos”.
- Defina `current` para o ID do e-mail aberto no editor.

## Variações

### Ordem

`order` — `changed`, inicialmente modificados, ou `title`, ordenados por idioma da página. O atributo dentro de cada item registra a ordem da lista.

:::example {id="smart-components/mail-letters/by-title" label="Mensagens por título"}
:::

## Estados

### Nenhum resultado

O atributo `query` procura títulos. O campo de pesquisa do componente atualiza-o conforme os tipos de usuário. Se nenhum título corresponder, a lista exibe uma mensagem sem resultados.

:::example {id="smart-components/mail-letters/nothing-found" label="Busca sem resultados"}
:::

### Sem conteúdo

Quando não há e-mails, o componente exibe uma mensagem de lista vazia e mantém o botão Novo e-mail disponível. Os usuários podem distinguir uma lista vazia de uma pesquisa mal sucedida.

:::example {id="smart-components/mail-letters/empty" label="Nenhuma mensagem criada"}
:::

## Comportamento

### Dados e eventos

O componente emite um evento para cada ação do usuário. A aplicação faz a mudança e passa a nova lista de volta através do `letters`.

- `sf-mail-letters-open` — `{id}` quando o usuário seleciona Abrir.
- `sf-mail-letters-copy` — `{id}` quando o usuário seleciona Copiar de ⋯.
- `sf-mail-letters-rename` — `{id}` quando o usuário seleciona Renomear de ⋯. A aplicação solicita o novo título.
- `sf-mail-letters-delete` — `{ids: [id], id}` quando o usuário seleciona Excluir de ⋯. A aplicação confirma e executa a exclusão.
- `sf-mail-letters-create` — o usuário seleciona Novo e-mail.

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### Abrir mensagem

A linha correspondente `current` é marcada como aberta e diz isso em texto, bem como cor. Omite a ação aberta.

### Busca e ordem de classificação

Use o campo de pesquisa existente e controle de classificação. A aplicação pode definir `query` e `order` como atributos ou chamar `search {query}` e `sort {order}`. Uma ordem de classificação não suportada retorna `refused unknown`.

## Acessibilidade

- `Tab` se move através da barra de ferramentas primeiro: busca, ordem de classificação e novo e-mail. Em seguida, ele se move através do botão Abrir de cada linha e... menu.
- O menu de linha usa `sf-menu-context` com seus próprios controles de teclado.
- Nome do botão ⋯ especifica a mensagem: «Ações para a mensagem: &lt;nome&gt;», o que faz com que duas linhas não soem da mesma forma.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `query` | string | vazio | — | Pesquisa por título. O campo de pesquisa do componente atualiza isso conforme os tipos de usuário. |
| `order` | string | `changed` | `changed`, `title` | Utilização `changed` recentemente mudou primeiro ou `title` controle de classificação atualiza o atributo. O controle de classificação atualiza o atributo. |
| `current` | string | vazio | — | O e-mail aberto no editor. Sua linha é marcada como aberta, exibe um status de texto e omite a ação Abrir. |
| `letters` | array de objetos | `[]` | — | Uma série de e-mails com uma linha por `{id, title, at, blocks}`. A linha formata o timestamp de modificação `at` e a contagem de blocos no idioma da página, por exemplo “5 minutos atrás” e “4 blocos”. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
|:---|:---|:---|
| `search(args: object)` | objeto | Defina o `query` como o campo de pesquisa faria. |
| `sort(args: object)` | objeto | Classifique as linhas como o controle de classificação faria. Retorna `refused unknown` para qualquer ordem que não seja `changed` ou `title`. |
| `choose(args: object)` | objeto | Emita `open`, `copy`, `rename`, `delete`, ou `create` a abertura do e-mail atual retorna como a linha ou barra de ferramentas faria `refused current`. |

### Eventos

Os eventos disparam sobre o elemento e a bolha. Nomes de eventos usam verbos do [Um léxico comum](/pt-br/guide/smart-components/names/). Veja o [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando é disparado |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | Pedido de abertura do e-mail identificado pelo `{id}`. O e-mail atual não tem nenhuma ação aberta. |
| `sf-mail-letters-copy` | `{ id: any }` | Solicite uma cópia do e-mail identificado pelo `{id}`. |
| `sf-mail-letters-rename` | `{ id: any }` | Solicitação de renomeação do e-mail identificado pelo `{id}`. O pedido pede o novo título. |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | Pedido para apagar este e-mail: `{ids: [id], id}`. A aplicação confirma e executa a exclusão. |
| `sf-mail-letters-create` | objeto vazio | Foi solicitado um novo e-mail. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-mail-letters>`, contrato `smart.mail-letters`, versão `1.1.3` |
| Distribuição | Pacote `mail` ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Requer uma aplicaçãa aplicação conectado através de uma porta e pode mudar em futuras versões. |
| Acessibilidade | Anunciado como uma lista. O componente fornece seu próprio nome. Controles do teclado: `Tab`, `Enter`, `Espaço`. |
| Origem | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| Regra da classe | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
