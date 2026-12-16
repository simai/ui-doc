---
title: "Estado vazio"
description: "Explique por que uma lista, um painel ou uma página está sem conteúdo: faltam dados, a busca não encontrou resultados, o acesso foi negado ou ocorreu um erro."
---

# Estado vazio

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

O estado vazio explica por que uma lista, um painel ou uma página está sem conteúdo. Para cada motivo, apresente um ícone, um título, uma explicação e, se houver um próximo passo, uma ação.

## Exemplo

:::example {id="smart-components/empty-state/overview" label="Quatro motivos"}
:::

## Marcação

Basta informar o motivo. Se `kind` estiver ausente, o componente usa `no-data`.

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

`heading-level` define o nível do título na estrutura da página, de 2 a 6, com padrão 3. Em uma página inteira, normalmente use 2; em um painel, 3 ou 4. O nível não altera a aparência. Adicione ações ao slot `actions` usando `sf-button`.

## Variantes

### Motivo

`kind`, `icon`, `heading` • [referência](#atributos)

| `kind` | Ícone | Título e texto padrão |
| :--- | :--- | :--- |
| `no-data` (padrão) | `inbox` | «Ainda não há nada» / «Aqui aparecerão os registros quando estiverem disponíveis» |
| `nothing-found` | `search_off` | «Nada encontrado» / «Tente alterar a busca ou os filtros» |
| `no-access` | `lock` | «Sem acesso» / «Entre em contato com o administrador» |
| `error` | `error` | «Não foi possível carregar» / «Tente novamente» e o botão «Repetir» |
| `first-use` | `inbox` | seção aberta pela primeira vez: explicação e botão principal «Criar» |
| `offline` | `cloud_off` | «Sem conexão» e «Repetir»; repete automaticamente quando a rede retornar |
| `processing` | indicador de carregamento | O trabalho avança sem envolvimento humano: o que acontece e quanto tempo esperar; a partir do `value` — anel com porcentagem |

Os textos padrão acompanham o idioma da página. Use `icon`, `heading` e `text` para explicar o caso concreto, por exemplo, “Nenhuma máquina cadastrada” e “Cadastre a primeira”. Defina o título em `heading`. O navegador usa o atributo HTML `title` para mostrar uma dica ao passar o ponteiro sobre o bloco.

:::example {id="smart-components/empty-state/kinds" label="Motivos e mensagens personalizadas"}
:::

Veja os exemplos para primeiro uso, falta de conexão e dados em preparação.

:::example {id="smart-components/empty-state/more-kinds" label="first-use, offline e processing"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

- Use `size="1/2"` em uma tabela ou painel.
- `size="1"` é o tamanho padrão.
- Use `size="2"` quando o estado vazio ocupar a página inteira.

O tamanho determina o ícone, o estilo do título, o texto e o espaçamento. A largura máxima é de 28rem. Use `--sf-empty-state-max-inline-size` para alterá-la.

:::example {id="smart-components/empty-state/sizes" label="Tamanhos do estado vazio"}
:::

### Formulário compacto

`layout`, `size`, `text` • [referência](#atributos)

`layout="inline"`, inclusive no contexto `size="1/3"`, coloca um ícone pequeno, o texto (`text` ou o título padrão do motivo) e no máximo um link de ação em uma única linha sem título separado. A linha tem a altura de um controle de tamanho 1/2 e o espaçamento de um item de lista. Dentro de `listbox` ou de um menu, coloque-a fora dos itens selecionáveis.

:::example {id="smart-components/empty-state/inline" label="Formulário compacto"}
:::

## Comportamento

### Ações

Inclua botões `sf-button` no slot `actions` ou configure a propriedade `actions` com a lista `[{id, text, appearance}]`. Os botões da propriedade acompanham o tamanho do componente e disparam `sf-empty-state-action` com `{id}`. Para `kind="error"` sem ações próprias, aparece “Tentar novamente” (`id: retry`). Uma lista vazia em `actions = []` ou botões no slot `actions` também substituem a ação padrão. Para restaurá-la, atribua `actions = null`.

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## Acessibilidade

- Com `live="auto"` (padrão), o leitor de tela anuncia na próxima pausa (`role="status"`) que a busca não encontrou resultados ou que ocorreu um erro. Os outros motivos não geram anúncio. Use `live="alert"` para um erro resultante de ação da pessoa ou `live="off"` quando a aplicação fizer o anúncio.
- O título tem o nível semântico definido por `heading-level` e aparece na estrutura de títulos da página.
- O ícone é decorativo.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `kind` | texto | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | Define ícone, tom, título e texto padrão. first-use oferece a ação “Criar” (id create). error e offline oferecem “Tentar novamente” (id retry). offline repete a tentativa ao recuperar a conexão. processing usa um indicador de carregamento para uma tarefa automática ou, com value, um anel com a porcentagem. |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2` | `1/3` — sempre na forma minúscula; `1/2` — dentro de uma tabela ou panela, `2` — em toda a página: ícone, papel de título e texto seguem o tamanho (intervalos — como no sf-placeholder em qualquer tamanho). |
| `icon` | texto | vazio | — | Ícone da seção, o mesmo do item de menu, para no-data e first-use. O padrão é inbox. Para uma busca filtrada sem resultados, use filter_alt_off. Para os demais motivos, o componente mantém o ícone próprio se este atributo estiver ausente. |
| `heading` | texto | vazio | — | — |
| `value` | número | — | de 0 a 100 | Exclusivo de processing. Porcentagem concluída, um inteiro de 0 a 100. Com o valor definido, exibe sf-progress-ring e a porcentagem dentro do círculo. Sem valor, exibe o indicador giratório. A versão em linha mantém o indicador. O nome do atributo é provisório. |
| `text` | texto | vazio | — | — |
| `heading-level` | inteiro | `3` | a partir de 2; até 6 | Nível do cabeçalho na estrutura da página; seu tipo depende do tamanho. |
| `layout` | texto | `block` | `block`, `inline` | inline — uma linha para uma lista no menu, no menu suspenso ou na busca: um pequeno ícone, texto e não mais uma única ligação, sem título. |
| `live` | texto | `auto` | `auto`, `alert`, `off` | auto — nothing-found e error são anunciados com cortesia, os demais permanecem em silêncio; alert — erro causado por ação humana; off — anuncia o aplicativo. |
| `expressive` | booleano | não | — | Acrescenta um círculo discreto na cor primary atrás do ícone em estados vazios de página inteira (tamanho 2) para ausência de dados ou de resultados. Listas, tabelas e cartões mantêm o estilo simples. O padrão é estrito. Na raiz ou em um contêiner, data-sf-style="expressive" ativa o estilo para os estados internos e data-sf-style="strict" o desativa. |
| `actions` | lista | — | — | — |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

Não há métodos públicos.

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | Disparado ao acionar uma ação: retry para error ou offline sem ações personalizadas e create para first-use. Em offline, o evento online da janela também dispara a ação automaticamente com auto: true quando a conexão retorna. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-empty-state>`, contrato `smart.empty-state`, versão `1.6.10` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Versão de teste: pode mudar nos próximos lançamentos; funciona na Estúdio, ainda não testado nos produtos. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como uma string de estado; o nome do componente define ele mesmo; com teclado: `Tab`, `Enter`, `Barra de espaço`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## Veja também

- [Condições vazas em componentes](/pt-br/guide/smart-components/data/#estado-vazio)

- [Esqueleto de carregamento](/pt-br/smart/feedback/skeleton/)
- [Apresentação de dados](/pt-br/sets/view/table/)
- Receitas: [“Carcado da Admíntia”](/pt-br/recipes/navigate/admin-frame/), [“Na lista”](/pt-br/recipes/find/list-bottom/), [“Os primeiros passos”](/pt-br/recipes/progress/onboarding-checklist/), [“Primeira Página”](/pt-br/recipes/progress/first-paint/), [“Ação e a primeira ação”](/pt-br/recipes/progress/empty-state/), [“Lista de registros”](/pt-br/recipes/find/resource-list/), [Filtros em cortinas](/pt-br/recipes/find/filter-drawer/)
