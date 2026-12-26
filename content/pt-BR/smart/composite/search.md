---
title: "Busca no site"
description: "Abra a busca pelo cabeçalho ou por um atalho de teclado. Filtre os resultados por grupo, consulte a prévia e execute ações rápidas."
---

# Busca no site

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

A busca abre pelo botão do cabeçalho, por `Command/Control+K` ou por `/`. Um campo de busca arredondado e um painel de resultados aparecem sobre um fundo suave. No celular, a busca ocupa a tela inteira, com o campo e a seta de voltar no topo. O site fornece os resultados por meio de um índice JSON estático, de uma função ou de uma fonte conectada.

## Exemplo

:::example {id="smart-components/search/overview" label="Botão de busca"}
:::

## Marcação

Coloque um disparador dentro do `<sf-search>` e forneça os resultados por meio do `index` ou `provider`:

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="Busca" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- Crianças sem atributo `slot` atuam como desencadeadores (o slot `trigger`). A página renderiza o botão próprio, portanto, o cabeçalho parece o mesmo antes e depois que o código do componente é carregado.
- Para usar botões em outros locais da página, defina `for` para o `id` de um botão ou para vários IDs separados por espaços.
- `index` é a URL de índice estático. `provider` é uma função que responde a consultas. Veja [Data](#data).

Um gatilho em outro local da página:

```html
<sf-button-icon id="search-button" icon="search" aria-label="Busca"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## Variantes

### Botão no estilo campo

Um [botão](/pt-br/smart/actions/buttons/) com o esquema `on-surface-variant`, texto inicial (`text-position="start"`) e atalho de teclado final (`shortcut="mod+k"`) parece um campo de busca.

:::example {id="smart-components/search/field" label="Botão de busca no estilo campo"}
:::

### Ícone em telas estreitas

Um botão com ícone ocupa menos espaço em um cabeçalho móvel. Defina `keys="false"` para ocultar as dicas do teclado no rodapé e `popular="false"` para ocultar os termos populares.

:::example {id="smart-components/search/icon" label="Icone de pesquisa"}
:::

### Resultados apenas

Todas as seções do diálogo estão habilitadas por padrão. Para um site pequeno, desative as seções que não precisar. Este exemplo oculta os filtros por grupo (`scopes`), as buscas recentes (`recent`), as ações rápidas (`actions`) e os caminhos de resultado (`path`).

:::example {id="smart-components/search/quiet" label="Diálogo de resultado apenas"}
:::

### Fonte conectada

Uma fonte conectada declara suas próprias capacidades. Este exemplo inclui uma sugestão de "Você quis dizer…?" e uma área de prévia. A área de prévia responde à largura da janela de exemplo. Use o controle de prévia responsivo para redimensioná-la. Consulte [Fonte de resultados personalizada](#fonte-de-resultados-personalizada) para detalhes de integração.

:::example {id="smart-components/search/host" label="Fonte de busca conectada"}
:::

## Comportamento

### Dentro do diálogo

A janela tem cantos arredondados e sombra sobre o fundo compartilhado. No topo, o campo de busca sem bordas tem uma divisória abaixo dele. Em seguida aparecem os filtros e os resultados. As dicas de teclado aparecem depois do primeiro uso de uma tecla de direção. Cada linha tem um ícone de 20 px ou, para pessoas, um [avatares](/pt-br/smart/content/avatars/) de tamanho 1/2. O tipo e o horário aparecem no fim da linha. O trecho correspondente à busca fica em negrito, na cor do texto e sem cor de fundo.

Um campo vazio exibe pesquisas recentes, botões de pesquisas populares e ações rápidas. Ao inserir uma consulta, exibem-se botões de filtro seguidos pelos resultados organizados em cabeçalhos de grupo.

| Configuração | Seção |
|:---|:---|
| `scopes` | Um filtro All seguido por um filtro por grupo de resultado, cada um com um contador |
| `recent` | Pesquisas recentes, cada uma com um botão de remoção, e um botão de Limpar |
| `popular` | Pesquisas populares quando o campo está vazio ou uma consulta não apresentar resultados |
| `actions` | Resultados que executam comandos, com dicas de atalho |
| `path` | Um caminho abaixo do título do resultado |
| `keys` | Dicas no rodapé: ↑↓ para selecionar, ↵ para abrir, Esc para limpar ou fechar |

Enquanto a solicitação está pendente, os resultados anteriores continuam visíveis com contraste reduzido. Se a resposta demorar mais de um segundo, surge acima deles a indicação “Buscando…” com um indicador de carregamento. Uma resposta rápida substitui as linhas imediatamente. Se nada corresponder à consulta, a janela mostra “Nenhum resultado para ‘…’” e as buscas populares. Se a fonte estiver indisponível, aparece um erro com a ação “Tentar novamente”. Uma solicitação recusada exibe o estado de acesso negado.

Abra a busca no exemplo e digite uma palavra: "медленно" responde após três segundos, "пусто" não encontra nada, "ошибка" mostra uma fonte indisponível com "Tentar novamente" e "закрыто" mostra o estado "sem acesso". O registro exibe cada consulta à fonte e sua resposta.

:::example {id="smart-components/search/states" label="Espera, resposta vazia e erro" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

Abaixo de 60rem, em um telefone ou em um contêiner estreito, o diálogo preenche a tela e um botão Voltar aparece no início do campo.

### Data

Defina `index` com a URL de um arquivo JSON. O fonte integrado lê o arquivo uma única vez. Um registro é considerado correspondente se seu título, caminho ou texto conter todos os termos da consulta, ignorando maiúsculas e minúsculas. Os títulos que começam com a consulta são exibidos em primeiro lugar, seguidos pelos que contêm o termo, e depois os demais acordos.

```json
{
  "groups": [
    {"id": "pages", "label": "Páginas"},
    {"id": "components", "label": "Componentes"},
    {"id": "actions", "label": "Ações"}
  ],
  "popular": ["tabela", "tema", "botão"],
  "items": [
    {"group": "pages", "title": "Tabela com moldura", "path": "Utilitários › Tabelas", "href": "/utilities/table/", "icon": "table", "text": "moldura rolagem"},
    {"group": "components", "title": "sf-button", "path": "Componente Smart", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "Alterar tema", "path": "Comandos", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

O índice também pode ser um array de registros. O componente trata `url` como `href`. Se `path` for uma lista, suas partes são unidas com ›.

Alternativamente, defina a propriedade `provider` para uma função, geralmente assíncrona, que responde a uma consulta. Os exemplos nessa página utilizam esse método.

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- Quando o diálogo abrir, a função recebe uma consulta vazia. Retorne ações rápidas (registros com `action`) e sugestões com `popular`.
- Após o usuário parar de digitar, a função é executada com atraso de 120 ms. O chamado anterior é cancelado através do `signal`.
- `scope` identifica o filtro selecionado e atua como uma dica. Retorne todos os grupos para que os totais permaneçam exatos. O componente filtra os resultados localmente.
- Um registro possui `id`, `group`, `title`, `path`, `href` ou `action`, `icon` (nome de símbolo de material), `shortcut` (dica de atalho de ação) e `text` (buscável pelo índice estático, oculto no diálogo).

### Busca a partir de uma fonte de dados

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

Com o atributo `data-sf-source`, a busca consulta sozinha a fonte no servidor se a página não conectou sua própria porta: as palavras são enviadas como consulta de busca, os registros viram resultados pelos papéis da fonte, `data-sf-scope-field` nomeia o campo dos grupos de filtro (se a fonte oferece suporte a `aggregate`) e `data-sf-more` é o endereço da página com todos os resultados. A fonte guarda as buscas recentes nas configurações pessoais, se oferece suporte a `settings`. Essa busca não tem consultas frequentes, correção de erros de digitação, pré-visualização nem comandos. Mais detalhes em [Busca a partir de uma fonte](/pt-br/guide/smart-components/data/#busca-a-partir-de-uma-fonte).

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### Fonte de resultados personalizada

Os resultados das requisições de busca são obtidos através do `simai.search-port` 1.0.0. Os `index` e `provider` são fontes integradas do mesmo porto. Para busca no lado do servidor, utilize o `connectPort`. A fonte conectada tem prioridade sobre ambas as fontes integradas.

Veja o [Exemplo de fonte conectado](#fonte-conectada).

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

O `raise` retorna um único envelope: `{answer, reason?, text?, data?, sequence?}`. O `answer` é `applied`, `refused` ou `unavailable`. As operações de leitura (`query.change`, `result.preview`) fornecem um número `sequence`. O componente descarta respostas expiradas. Cada solicitação e sua resposta são relatados juntos em um evento `sf-search-intent`.

| Intenção | Quando ocorre | Capacidade exigida |
| --- | --- | --- |
| `query.change` | Digitando, alterando um filtro, selecionando uma consulta ou correção, ou abrindo com consulta vazia | Nenhum |
| `result.open` | Selecionar uma página. Se recusado, o diálogo permanece aberto e explica o motivo. | Nenhum |
| `action.run` | Selecionar um comando | `actions` |
| `recent.forget`, `recent.clear` | Remover uma consulta ou limpar a lista | `recent` |
| `result.preview` | Destacando uma linha quando há espaço para um painel de visualização | `preview` |

Uma capacidade descreve o que o fonte suporta. Uma configuração descreve o que a página deseja exibir. Uma seção aparece apenas se sua capacidade estiver disponível e sua configuração estiver habilitada.

A área de visualização e as sugestões de ortografia não possuem configurações de página. O recurso é habilitado pelo declaração de `preview` e `spelling`. A visualização exige uma janela do navegador com largura mínima de 60rem e amplia o diálogo de busca. O usuário pode selecionar uma correção sugerida para executar uma nova consulta. A busca mantém a consulta original inalterada até que o usuário a modifique.

| Origem | Capacidades | Armazenamento de busca recente |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | Preferências do usuário |
| `provider` | `scopes`, `recent`, `popular`, `actions` | Preferências do usuário |
| Nenhum | Nenhum. O campo, os resultados e os controles do teclado permanecem disponíveis. | Nenhum |
| Fonte conectada | Declarado pela fonte | Gerenciado pela fonte. O componente ignora `recent-key`. |

### Selecionar um resultado

Pressione `Enter` para abrir o resultado destacado ou clique diretamente em um resultado. O diálogo será fechado, o query será registrado nos últimos buscados e será emitido `sf-search-navigate` com `{id, href, action, query, group}`. A menos que a página cancele o evento, o navegador seguirá `href`. Um resultado de comando fornece `action` sem `href` e a página executa a ação. Os exemplos cancelam a navegação e exibem a seleção abaixo do disparador.

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### Atalhos do teclado

`shortcut` aceita atalhos separados por espaço. `mod` mapeia para Command no Mac e para Control em outros sistemas, e qualquer um dos modificadores é aceito. Uma tecla imprimível simples, como `/`, funciona apenas fora de um campo de texto. O valor padrão é `mod+k /`. Um valor vazio desativa os atalhos. Atribua atalhos próprios a cada componente de busca se a página possuir vários. Esses exemplos desativam os seus para evitar conflitos com a busca do site de documentação.

### Buscas recentes

Abrir um resultado adiciona a consulta aos últimos buscados. As fontes integradas armazenam os últimos buscados como preferência pessoal através do `SF.Preferences` sob o `sf-search/<recent-key>`. O valor padrão `recent-key` é `site`, atribuindo a tecla `localStorage` ao navegador com a chave `sf-pref:sf-search/site`. Um servidor que gerencia preferências dos usuários armazena o histórico de forma autônoma. Atribua a cada busca no site uma chave distinta. Se `recent-key` estiver vazio ou o navegador bloquear o armazenamento, o histórico persiste apenas pelo tempo de vida da página.

### Diálogo e pilha de sobreposição

A busca utiliza a pilha de sobreposição SIMAI Framework compartilhada, como um [dialogo modal](/pt-br/smart/overlays/modal/) ou um [drawer](/pt-br/smart/overlays/drawer/). Apenas a camada superior trata os `Escape` e `Tab`. O rolagem da página é bloqueada enquanto a busca estiver aberta. Dentro do `[data-sf-overlay-container]`, o diálogo permanece dentro desse contêiner e deixa a página utilizável. Os exemplos nessa página utilizam um contêiner.

Use `open()`, `close({reason})` e `toggle()` para controlar o diálogo a partir do código. Os eventos `sf-search-open` e `sf-search-close` são canceláveis. Os eventos `sf-search-opened` e `sf-search-closed` relatam o término. Fechar fornece um `detail.reason`, como `close`, `escape`, `outside` ou `api`.

### Aparência

| Variável | Controles |
|:---|:---|
| `--sf-search-inline-size` | Largura do diálogo (36rem, ou 48rem com uma área de prévia) |
| `--sf-search-inset-block-start` | Distância desde o topo da janela do navegador (4rem) |
| `--sf-search-background-color` | Superfície de diálogo |
| `--sf-search-scrim-color` | Cor do fundo do efeito (padrão: o fundo do diálogo compartilhado) |
| `--sf-search-mark-color` | Preencher atrás do texto correspondente (sem preenchimento por padrão, apenas texto em negrito) |
| `--sf-search-radius` | Raio de canto do diálogo |
| `--sf-search-list-max-block-size` | Altura máxima da área de resultados |

Os sites SIMAI utilizam os valores padrão do Framework. Essas variáveis atendem às camadas de tema e região do próprio Framework.

## Acessibilidade

- O campo de busca aberto é um diálogo modal nomeado `label`, que por padrão exibe "Busca no site".
- O campo é um `combobox`. As teclas de seta alternam o resultado selecionado, mantendo o foco dentro do campo. Os resultados formam um `listbox` com opções agrupadas por títulos de grupo. Uma região de atualização educada anuncia a quantidade de resultados.
- O disparador recebe `aria-haspopup="dialog"`, `aria-expanded`, `aria-keyshortcuts` e, enquanto o diálogo estiver aberto, `aria-controls`.
- O botão de limpeza do campo funciona como `Escape`: ele limpa um campo não vazio e mantém o foco, ou fecha o diálogo quando o campo estiver vazio. Clicar no fundo também fecha o diálogo.

| Chave | Comportamento |
|:---|:---|
| `Command/Control+K`, `/` | Abra o diálogo ou selecione o texto do campo se ele já estiver aberto |
| `↓` `↑` | Mova a seleção |
| `Enter` | Abra o resultado selecionado ou insira uma consulta recente selecionada no campo |
| `Escape` | Limpar um campo não vazio ou fechar o diálogo vazio e restaurar o foco |
| `Tab` | Alternar entre os botões do diálogo |

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `index` | string | Vazio | — | URL de um índice estático JSON (um array de registros ou `{groups, items, popular}`). A fonte integrada o lê uma vez, realiza a busca de forma insensível a maiúsculas e declara `scopes`, `recent`, `popular` e `actions`. O componente o ignora quando um provedor ou porta conectada fornece resultados. |
| `for` | string | Vazio | — | IDs separados por espaço dos elementos da página que abrem o diálogo quando ativados. Alternativamente, use o slot `trigger`. |
| `shortcut` | string | `mod+k /` | — | Atalhos separados por espaço. O `mod` aceita Command ou Control. Uma tecla imprimível simples, como `/`, funciona fora de campos de texto. Um valor vazio desativa os atalhos. |
| `label` | string | — | — | Nome do diálogo acessível. Padrão: "Busca no site" na linguagem da página. |
| `placeholder` | string | — | — | Campo de dica. Padrão: “Procurar no site” na linguagem da página. |
| `scopes` | booleano | Verdadeiro | — | Exiba um campo de seleção única `sf-tag-group` acima dos resultados, com opção "Todos" e um filtro contável por grupo. O grupo possui um foco de tabulação, navegação esquerda/direita e um marcador de verificação ao realizar a seleção. Requer a capacidade `scopes`. |
| `recent` | booleano | Verdadeiro | — | Quando o campo estiver vazio, exiba até cinco consultas recentes e três páginas recentemente abertas. Cada uma delas possui um botão de remoção. O comando "Limpar" remove ambas as listas (`recent.forget`, `recent.clear`). Requer a capacidade `recent` do hospedeiro. |
| `recent-key` | string | `site` | — | Chave para o histórico armazenado pelas fontes integradas nas preferências do usuário (`sf-search/<recent-key>`, chave do navegador `sf-pref:sf-search/<recent-key>` no `localStorage`). Utilize uma chave distinta para cada busca. Uma chave vazia limita o histórico à página atual. Fontes conectadas gerenciam o histórico por conta própria. |
| `popular` | booleano | Verdadeiro | — | Mostra pesquisas populares do `popular` como botões quando a consulta estiver vazia ou não houver resultados. Requer a capacidade `popular`. |
| `actions` | booleano | Verdadeiro | — | Mostra os resultados do tipo `action` com dicas de atalho opcionais. Ações rápidas aparecem para uma consulta vazia e em seu próprio grupo entre os resultados. A seleção de um item dispara o `action.run`. Exige a capacidade `actions`. |
| `path` | booleano | Verdadeiro | — | Mostre o caminho do resultado abaixo do seu título. Esta configuração de diálogo utiliza os próprios dados do resultado e não exige capacidade de fonte. |
| `keys` | booleano | Verdadeiro | — | Após a primeira pressão de ↑ ou ↓, exiba até três dicas para seleção, Enter e Escape. Oculte a terceira em telas estreitas e todas as dicas em dispositivos com toque. Esta configuração de diálogo não exige capacidade de hospedagem. |
| `provider` | Objeto | `null` | — | Propriedade apenas. Forneça uma função assíncrona `(query, {scope, signal})` retornando `{groups: [{id, label}], items: [{id, group, title, path, href \| action, icon, shortcut}], popular: [text]}`. Ela também trata consultas vazias para ações rápidas e pesquisas populares. O adaptador integrado `simai.search-port` declara `scopes`, `recent`, `popular` e `actions`. Um fonte conectado por meio de `connect-port` tem prioridade. |

#### Atributos de componentes compartilhados

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | Vazio | — | Classes CSS adicionais aplicadas ao elemento renderizado. |
| `root-style` | string | Vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente em camelCase no elemento, como `iconStart` para `icon-start`. A propriedade correspondente a `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `open()` | Objeto | Abra com um campo vazio a menos que a página seja cancelada `sf-search-open`. |
| `close(args: object)` | Objeto | Fechar, a menos que já esteja fechado ou a página anule `sf-search-close`. |
| `toggle()` | Objeto | Abra o diálogo fechado ou feche o já aberto. |

### Eventos

Os eventos são disparados no elemento e propagam (bubblam). Os nomes dos eventos utilizam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Consulte o [Modelo de componente](/pt-br/guide/smart-components/model/#interface-básica) para eventos comum do elemento hospedeiro.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-search-open` | Objeto vazio | Solicitação cancelável para abrir o diálogo. |
| `sf-search-opened` | Objeto vazio | O diálogo foi aberto e o campo possui foco. |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | O diálogo está prestes a ser fechado. A razão identifica o botão de fechar ou voltar (`close`), tecla Escape em um campo vazio (`escape`), clique no fundo (`outside`) ou uma ação programática ou seleção de resultado (`api`). |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | O diálogo foi fechado, com a razão. |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | O usuário selecionou um resultado pressionando Enter ou clicando. O diálogo foi fechado e a consulta foi registrada. Cancelar o evento para gerenciar a navegação ou executar uma ação manual. Caso contrário, o navegador seguirá `href`. Os resultados da ação fornecem `action` sem `href`. |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | Relata todos os pedidos e respostas `simai.search-port`, incluindo `applied`, `refused`, `unavailable`, e as respostas fornecidas pelo diálogo. Os observadores podem monitorar a troca sem intervenção. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-search>`, contrato `smart.search` versão `1.14.0` |
| Distribuição | Framework release `ui-87018fb0417e` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente de teste. Documentado e testado em sua própria cena. Ainda não foi testado em produtos e pode sofrer alterações em versões futuras. |
| Antes do código carregar | No esqueleto. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como um diálogo. O componente fornece seu próprio nome. Use `Ctrl/Cmd+K` ou `/` fora de um campo de texto para abri-lo. Use ↑ e ↓ para selecionar um resultado e Enter para abrir o mesmo. Esc limpa a consulta ou fecha um diálogo vazio e restaura o foco. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| Regra de classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## Veja também

- [Cabeçalho do site](/pt-br/smart/composite/site-header/) — coloque o disparador de busca no seu slot `tools`.
- [Botões](/pt-br/smart/actions/buttons/) — crie um gatilho que exiba seu atalho de teclado.
- Recipe: [Cabeçalho do site](/pt-br/recipes/navigate/site-header/).
