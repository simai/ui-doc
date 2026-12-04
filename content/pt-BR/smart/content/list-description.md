---
title: "Lista de descrição"
description: "Organize informações em pares de rótulo e valor, como dados de um servidor, informações de um registro ou parâmetros de uma tarefa."
---

# Lista de descrição

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

Use pares de rótulo e valor para apresentar um resumo do site, dados do servidor, o cabeçalho de um registro ou detalhes de uma tarefa ou licença. O valor pode ser um link ou um caminho em fonte monoespaçada com botão de cópia. Também pode incluir um ícone de status e uma linha de apoio. A página fornece os dados. O componente os exibe sem buscá-los nem salvá-los.

Para edição no próprio campo, consulte [Gravar propriedades](/pt-br/sets/view/properties/).

## Exemplo

:::example {id="smart-components/list-description/overview" label="Dados do site" preview=sandbox log_console=true log_open=false}
:::

## Marcação

Passe linhas em um bloco JSON renderizado no servidor ou via a propriedade `items`:

```html
<sf-list-description label="Informações sobre o site">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "Endereço", "value": "posuda.ru", "href": "https://posuda.ru/"},
      {"label": "Raiz do site", "value": "/var/www/posuda/public", "mono": true, "copy": true},
      {"label": "Certificado", "value": "Válido até 12 de dezembro", "status": "success",
       "hint": "Let's Encrypt, renovação automática"}
    ]}
  </script>
</sf-list-description>
```

Campos da linha:

| Campo | | Valor |
|:---|:---|:---|
| `label` | obrigatório | Label. As linhas sem uma etiqueta são omitidas. |
| `value` | | Valor como texto simples. Os números mostram diretamente e as listas são separadas por vírgula. |
| `id` | | ID da linha incluído no evento de navegação. |
| `mono` | | Fonte monoespaçada para um caminho, hash ou chave. |
| `copy` | | Copiar o botão após o valor. |
| `href` | | Faz do valor um link. |
| `status` | | `success`, `warning`, `error` ou `info` mostra um ícone de status antes do valor. `neutral` ou um valor vazio omite o ícone. |
| `hint` | | Suportando texto abaixo do valor. |

Rótulos compartilham uma coluna com o mesmo tamanho que o rótulo mais longo, até `--sf-list-description-label-width` (40%), os valores alinham-se na coluna adjacente. Defina o elemento `label` para nomear a lista para leitores de tela, caso não tenha um título. Uma lista vazia exibe nada.

## Variantes

### Layout

`layout` • padrão `auto` • [referência](#atributos)

O `columns` sempre utiliza duas colunas. O `stacked` coloca cada rótulo acima do seu valor. O `auto` alterna de colunas para rótulos empilhados quando o contêiner é mais estreito que 24rem, como em um telefone ou em um lado lateral estreito.

:::example {id="smart-components/list-description/layout" label="Layout" preview=sandbox}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Use `1/2` em um lado do menu, `1` para tamanho regular e `2` para tamanho grande. O tamanho se aplica ao rótulo, valor, texto de apoio e altura da linha. Uma linha simples corresponde a um campo do mesmo tamanho.

:::example {id="smart-components/list-description/sizes" label="Tamanhos 1/2, 1 e 2" preview=sandbox}
:::

### Divisores de linhas

`dividers` • desativado por padrão • [referência](#atributos)

Adicione linhas finas entre as linhas para uma longa lista ou uma tabela de configurações.

:::example {id="smart-components/list-description/dividers" label="Com e sem divisores" preview=sandbox}
:::

### Valores longos

`overflow` • padrão `wrap` • [referência](#atributos)

O `wrap` permite que valores longos, incluindo caminhos e hashes, sejam embutidos na página. O `truncate` mantém cada valor em uma única linha com um elipsis. Um tooltip exibe o valor completo. Clicando ou usando o teclado para acessá-lo expande-o no local enquanto estiver em foco.

:::example {id="smart-components/list-description/overflow" label="Quebra de linha e reticências" preview=sandbox}
:::

## Estados

### Valor vazio

`empty-text` • padrão “—” • [referência](#atributos)

Uma linha com valor vazio exibe `empty-text` sem link ou botão de cópia.

:::example {id="smart-components/list-description/empty" label="Valores vazios" preview=sandbox}
:::

## Comportamento

### Links e cópia

Ativar um valor vinculado envia primeiro `sf-list-description-navigate` com `{id, href}`. Um router de página pode cancelar essa solicitação e gerenciar a navegação por conta própria. Caso contrário, o navegador segue `href`. Um clique modificado ou de meio utiliza a navegação alternativa do navegador sem disparar a solicitação. O primeiro exemplo cancela o evento e o registra.

O [Botão copiar](/pt-br/smart/actions/copy-button/) é um tamanho menor do que a lista e centralizado na primeira linha do valor. Ele preserva a altura da linha.

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## Acessibilidade

- A lista de descrição interna utiliza `dl`, com `dt` para cada rótulo e `dd` para o seu valor. Navegadores de tela associam cada valor ao rótulo e anunciam a quantidade de pares.
- Com `label`, a lista é um grupo com esse nome acessível.
- O status é anunciado como uma palavra antes do valor. Seu ícone é decorativo.
- O nome do botão de cópia é “Copiar: rótulo”.
- A lista em si não recebe o foco. `Tab` navega entre links, botões de cópia e valores truncados. `Enter` segue um link ou copia.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `label` | string | vazio | — | O nome acessível da lista, quando a página não tem nenhum título acima dela que o nomeia |
| `size` | string | `1` | `1/2`, `1`, `2` | Nível da escala de tamanhos. O rótulo e o valor usam a fonte e a altura de linha desse nível. A dica e o rótulo acima do valor usam o nível imediatamente menor. Uma linha simples tem a altura de um controle do nível escolhido. Use 1/2 em um painel lateral. |
| `layout` | string | `auto` | `auto`, `columns`, `stacked`, `grid` | Colunas: as etiquetas em uma coluna de suas próprias (até a maior etiqueta, até -- sf-list-description-label-width), os valores ao lado delas; empilhadas: cada etiqueta sobre o seu valor; auto: colunas, empilhadas em uma coluna de 20 rem ou mais estreita (um painel lateral de 20 rem) e em um telefone (abaixo do md), ao lado de um painel lateral de 24 rem para cima (decisão do proprietário C180 (3)); grade: o resumo sob o título de um registro -- cada etiqueta sobre o seu valor, quantas colunas cabem em 11 rem cada uma e na maioria das colunas, cada valor em uma linha com reticências e todo o seu texto como título |
| `columns` | string | `4` | `1`, `2`, `3`, `4` | grid de layout: no máximo, muitas colunas (quantas se encaixam em 11 rem cada uma) |
| `dividers` | booleano | não | — | Uma linha de cabelo entre linhas |
| `overflow` | string | `wrap` | `wrap`, `truncate` | Um valor maior do que a sua coluna: wrap o quebra sobre linhas (onde quer que seja, por isso um caminho ou um hash também se enrola); trunca-o mantém em uma linha com reticências, o valor completo mostrado sob o ponteiro (título) e enquanto o valor tem foco (uma pressionada ou uma Aba) |
| `empty-text` | string | — | — | Exibe o texto para um valor vazio quando a linha não fornecer texto `empty`. O valor padrão é “Sem valor definido.” |
| `heading-level` | inteiro | `3` | 2 a 6 | O nível dos títulos da seção no contorno da página |
| `items` | lista | `[]` | — | Uma lista ordenada de `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}` itens e `{type: "section", label, id?, action?}` cabeçalhos de seção. Defina a propriedade ou renderize um JSON ilha no servidor. A `value` pode ser texto ou um número (displayed with tabular dgites). Através da propriedade, também pode ser um resultado de um nó DOM ou renderização de letras de um slot de exibição do modelo de campo, renderizado dentro da célula de valor. A cópia usa o seu texto. `slot` nomeia um slot de componente para o conteúdo de valor personalizado. Com conteúdo slotted, `value` ainda fornece o texto da cópia e a dica de ferramentas de truncação, e `href` não aplica. Uma fenda vazia volta ao texto. Quando não há texto nem distintivo, a linha mostra o seu `empty` string ou `empty-text` e omite o link, o botão de cópia e o status. `mono` habilita uma fonte monoespaçada para caminhos, hashes ou chaves. `numeric` usa dígitos de tabulação para quantidades. `copy` adiciona um botão de cópia sempre visível. `href` liga o valor. `status` adiciona um ícone antes dele (`success`, `warning`, `error`, `info`). `neutral` e `none` adicionar nenhum ícone, deixando um distintivo como único indicador se for fornecido `none`. `badge` torna um `sf-badge` na linha de valor (`{text, status \| scheme, icon?}`). `hint` adiciona uma linha abaixo do valor. `help` coloca um `sf-help-mark` após a etiqueta. `action` adiciona um botão estilo link após o valor, incluindo uma ação . Set. para um valor vazio (`{label, event?, href?}`). Ativando os pedidos `apply`, ou `navigate` com `href`. Uma seção é uma linha de comando em `heading-level` com a sua ação no final do cabeçalho. As etiquetas em todas as seções compartilham uma coluna. Os itens sem etiquetas são ignorados. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

O componente não expõe métodos públicos.

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-list-description-navigate` | `{ id: string, href: string }` | Uma pessoa pressionou um link de valor ou um link de ação (uma ação com href) (vocabulário §5 navega {id, href}). Um pedido: uma página o cancela para ir lá (um router); não cancelado, o navegador segue href. Uma pressione com uma tecla modificadora ou um botão do meio abre o link em outro lugar e não pergunta nada |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | Uma pessoa pressionou o botão de ação de um item ou de uma seção, um sem href (vocabulário §5 aplica {ação, escopo: entrada, ids}): ação é o evento da ação (“editar” quando não for especificado), ids e id são os ids do item ou da seção, tipo item ou seção. A página realiza isso (abre um formulário, um diálogo) e atualiza a lista novamente |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-list-description>`, contrato `smart.list-description`, versão `1.4.1` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Não há esqueleto. Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como um grupo. Forneça uma etiqueta ou `aria-label`. A aba segue a ordem de leitura através de ações de seção, marcas de ajuda, links de valor, botões de cópia, ações de itens e, com `overflow="truncate"`, valores truncados. Digite segue o link, copia ou executa a ação. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-description` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-description` |

## Veja também

- [Lista](/pt-br/smart/content/list/) — linhas interativas com seleção, ações e renomeação.
- [Indicador de atenção](/pt-br/smart/feedback/list-attention/) — problemas que exigem atenção.
- Receitas: [Cartão de registro](/pt-br/recipes/edit/record-card/) e [Confirmar](/pt-br/recipes/edit/checkout/).
