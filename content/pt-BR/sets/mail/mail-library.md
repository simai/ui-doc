---
title: "Biblioteca de blocos de e-mail"
description: "Agrupe os blocos por categoria, permita buscá-los e escolha variantes de cabeçalho e rodapé."
---

# Biblioteca de blocos de e-mail

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

A biblioteca agrupa por finalidade os blocos disponíveis para um e-mail. Inclui filtros por categoria, busca por nome e descrição e variações de cabeçalho e rodapé. Cada linha informa a escolha do usuário. O aplicativo decide onde inserir o bloco e atualiza o e-mail. Coloque a biblioteca na coluna esquerda do editor.

**Componente do conjunto `mail`.** O componente é distribuído em [SIMAI Mail](/pt-br/sets/mail/) (`simai/ui-mail`, pacote npm `@simai-studio/mail`), sob a licença [Pro](/pt-br/sets/licence/). Consulte [Mensagens](/pt-br/sets/mail/#versão-do-conjunto) para ver as versões dos componentes.

## Exemplo

:::example {id="smart-components/mail-library/overview" label="Blocos por grupo e variante atual do cabeçalho"}
:::

## Marcação

A marcação precisa apenas da tag. Passe os dados do bloco através de propriedades em um script, usando a linguagem do usuário.

- `groups` — `{id, title}` em ordem de exibição. Uma linha cujo grupo está faltando permanece escondida.
- `items` — `{type, title, purpose, icon, group, sample}` por bloco. O campo `sample` é opcional.
- `places` descreve as posições presentes em todos os e-mails: `{family, title, current, items}`.

## Variações

### Categoria

Defina `category` para `all` ou o `id` de um grupo. Os chips acima da lista atualizam esse valor e rolam em uma única linha quando necessário. A seleção de uma categoria específica esconde a seção de cabeçalho e rodapé porque as categorias filtram os blocos de conteúdo. Um `id` desconhecido mostra todos os grupos, de modo que um filtro desatualizado nunca deixa a lista vazia.

:::example {id="smart-components/mail-library/category" label="Categoria Produtos selecionada"}
:::

### Grupo único

O componente exibe chips somente quando há mais de um grupo.

:::example {id="smart-components/mail-library/one-group" label="Um único grupo, sem filtros de categoria"}
:::

## Estados

### Nenhum resultado

O campo de pesquisa atualiza `query` como os tipos de usuário. Blocos correspondem por título, finalidade ou tipo. Grupos sem linhas iguais estão escondidos. Se não houver blocos correspondentes, o componente mostra uma mensagem sem resultados.

:::example {id="smart-components/mail-library/nothing-found" label="Busca sem resultados"}
:::

## Comportamento

### Dados e eventos

- `sf-mail-library-add` — `{type}` identifica o bloco solicitado de uma linha.
- `sf-mail-library-replace` — `{family, type}` aplicação faz a substituição como uma mudança desfeita e passa a atualização `current` voltar para dentro `places`.

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: 'Base.'}, {id: 'commerce', title: 'Produtos'}];
library.items = [
  {type: 'heading', title: 'Título', purpose: 'A principal ideia do e-mail.', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Preço', purpose: 'Preço e preço antigo', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### Cabeçalho e rodapé

Uma marca de verificação marca a variante `current`. Clicar novamente não emite nenhum evento. A seção é visível apenas na categoria Todos.

### Ações

A aplicação pode executar as mesmas ações que o usuário: `search {query}`, `filter {category}`, `add {type}` e `replace {family, type}`. Um bloco ou variante desconhecido retorna `refused unknown`. Selecionando a variante atual retorna `refused current`.

## Acessibilidade

- `Tab` se move através do campo de pesquisa, chips e, em seguida, cada linha. As linhas são botões padrão. Pressione `Enter` ou `Space` para adicionar um bloco ou escolher uma variante.
- O chip selecionado e a variante atual têm `aria-pressed="true"`.
- Cada grupo tem `role="group"` e um nome. O nome acessível de cada botão inclui suas palavras visíveis em ordem: bloquear título, propósito e ação. Os comandos de voz podem, portanto, resolver o botão pelo título do bloco.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `query` | string | vazio | — | Termos de pesquisa atualizados pelo campo conforme os tipos de usuário. Corresponde ao título, propósito e tipo do bloco. |
| `category` | string | `all` | — | `all` ou o `id` de um grupo, conforme selecionado por seu chip de categoria. Um grupo `id` mostra todos os grupos. |
| `items` | array de objetos | `[]` | — | Blocos disponíveis, uma entrada `{type, title, purpose, icon, group, sample?}` por linha, com texto voltado para o usuário. As linhas fora do `groups` permanecem escondidas. |
| `groups` | array de objetos | `[]` | — | Grupos em ordem de exibição: `{id, title}`. Com mais de um grupo, o seletor de categoria mostra tudo e um segmento para cada grupo. |
| `places` | array de objetos | `[]` | — | Posições presentes em todos os e-mails (cabeçalho e rodapé) e suas variantes: `{family, title, current, items: [{type, title, purpose, icon}]}`. A escolha atual é marcada e não pode ser selecionada novamente. Visível apenas em todos. |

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
| `search(args: object)` | objeto | Defina `query` e filtre imediatamente, como o campo de pesquisa faria. |
| `filter(args: object)` | objeto | Mostrar um grupo ou todos os grupos como o segmento de categoria correspondente faria. |
| `add(args: object)` | objeto | Emita `add {type}` como de uma linha de bloco. Retorna `refused unknown` para um bloco desconhecido. |
| `replace(args: object)` | objeto | Emita `replace {family, type}` a partir de uma linha variante. Retorna `refused current` para a variante já no e-mail. |

### Eventos

Os eventos disparam sobre o elemento e a bolha. Nomes de eventos usam verbos do [Um léxico comum](/pt-br/guide/smart-components/names/). Veja o [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando é disparado |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | Pedido para adicionar o bloco selecionado: `{type}`. A aplicação decide onde inseri-lo. |
| `sf-mail-library-replace` | `{ family: any, type: any }` | Solicite uma variante diferente para uma posição: `{family, type}`. A aplicação substitui o bloco. A seleção da variante atual não emite nenhum evento. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-mail-library>`, contrato `smart.mail-library`, versão `1.0.8` |
| Distribuição | Pacote `mail` ( `SF_BOOT_CONFIG.packages.mail` ) |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Requer uma aplicaçãa aplicação conectado através de uma porta e pode mudar em futuras versões. |
| Acessibilidade | Anunciado como um grupo. O componente fornece seu próprio nome. Controles do teclado: `Tab`, `Enter`, `Espaço`. |
| Origem | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| Regra da classe | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
