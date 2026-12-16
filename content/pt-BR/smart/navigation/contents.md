---
title: "Sumário"
description: "Crie um sumário que acompanhe a seção visível durante a rolagem, em coluna, linha recolhida, traços ou abas com links para as seções."
---

# Sumário

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

O sumário reúne links para seções da mesma página e destaca a seção atual durante a rolagem. Seus quatro layouts atendem a páginas de documentação e ajuda, artigos longos e formulários de configurações. Para páginas adjacentes, use [Controle de página anterior e seguinte](/pt-br/smart/navigation/pager/). Para seções do site, use [Menu](/pt-br/smart/navigation/menu/).

## Exemplo

:::example {id="smart-components/contents/overview" label="Coluna" preview=sandbox}
:::

## Marcação

Adicionar um único elemento.

```html
<sf-contents target="#article"></sf-contents>
```

Por padrão, o componente coleta títulos `h2` e `h3` da página `<main>`, ou do `<body>` se não existir nenhum elemento principal. Defina o `target` para um seletor CSS para especificar outro contêiner. Coloque o conteúdo ao lado de um artigo em uma cela. Veja o [Dê uma coluna adesiva altura suficiente](#altura-da-coluna-fixa) para o layout.

- O `levels` seleciona um nível de cabeçalho (`2`) ou um intervalo (`2-3` por padrão). Os níveis mais profundos são indentados.
- Uma cabeçalha sem um `id` obtém uma derivada do seu texto. As cabeçalhas dentro do `[hidden]` ou `[data-sf-contents-skip]` são ignoradas.
- O `label` define o título da lista e o nome de navegação. Ele possui o valor padrão “Nesta página” na linguagem da página.

Forneça uma lista preparada através da propriedade `items` ou links dentro do elemento. Veja o [Fontes da seção](#fontes-da-seção).

## Variantes

Use o `layout` para selecionar a apresentação. A lista e seu comportamento são compartilhados entre layouts.

| `layout` | Aparência | Onde usá-lo |
|:---|:---|:---|
| `column` | Título e lista pegajosos ao longo de uma linha, com uma barra marcando a seção atual | Documentação ou ajuda em telas largas |
| `sheet` | Um botão com a seção atual e uma linha de progresso de leitura. Ele abre a lista. | Telefones ou colunas estreitas |
| `rail` | Uma marca de borda para cada seção, mais longa para a atual. As etiquetas aparecem no hover e foco. | Artigos e páginas de landing onde a navegação deve permanecer discreta |
| `bar` | Uma linha adesiva de âncoras de seção com um sublinhado na atual | Páginas de formulários e configurações longos |
| `auto` | `column` no ou acima do ponto de quebra `collapse`, `sheet` abaixo | Documentação em qualquer largura |

Veja o [exemplo](#exemplo) no topo para a disposição da coluna.

### Linha recolhível

`layout` • padrão `auto` • [referência do atributo](#atributos)

Com o `layout="sheet"`, um único botão mostra a seção atual com uma linha de progresso de leitura abaixo. Ative-a para abrir a lista. Selecionando uma seção, pressionando o `Escape`, ou clicando fora fecha-a.

:::example {id="smart-components/contents/sheet" label="Botão"}
:::

### Traços na borda

`layout` • padrão `auto` • [referência do atributo](#atributos)

Com o `layout="rail"`, cada seção tem uma marca curta, e a seção atual tem uma maior. Os nomes aparecem no hover e foco e permanecem sempre disponíveis como nomes de link para leitores de tela.

:::example {id="smart-components/contents/rail" label="Traços na borda"}
:::

### Barra de links internos

`layout` • padrão `auto` • [referência do atributo](#atributos)

Use o `layout="bar"` para uma linha de âncoras acima das seções. A seção atual é sublinhada. A linha fica no topo enquanto rola, o que se adapta a um formulário longo com todas as seções em uma página.

:::example {id="smart-components/contents/bar" label="Barra de links internos"}
:::

Seções que não cabem movem-se, na ordem e sem divisão, para um menu de "Mais (n)" no final. Assim como o [Abas](/pt-br/smart/navigation/tabs/), a seção atual permanece visível. Defina o `overflow="scroll"` para rolagem horizontal.

:::example {id="smart-components/contents/bar-narrow" label="Linha estreita com botão Mais"}
:::

### Disposição responsiva

`layout`, `collapse` • [referência do atributo](#atributos)

O `layout="auto"` padrão usa uma coluna no ou acima do ponto de quebra `collapse` e uma linha recolhível abaixo dele. Escolha um passo da grade SIMAI Framework: `sm` (32rem), `md` (44rem), `lg` (60rem, padrão) ou `xl` (72rem). Uma regra do componente CSS `@media` aplica a disposição correta na primeira pintura sem JavaScript. O exemplo usa o `collapse="sm"`. Encurte o viewport para mudar de uma coluna para um botão.

:::example {id="smart-components/contents/auto" label="Coluna" preview=sandbox}
:::

### Tamanho

`size` • padrão `1/2` • [referência do atributo](#atributos)

A configuração `size` aplica-se ao texto e ao botão da linha recolhível. Use o `1/2` (por padrão) ou o `1`.

:::example {id="smart-components/contents/sizes" label="Dois tamanhos"}
:::

### Linha

`line` • padrão `own` • [referência do atributo](#atributos)

Os itens da coluna ficam sentados ao longo de uma linha fina, com um segmento marcando a seção atual. Com o `own`, o componente desenhar sua própria linha. Com o `edge`, coloque-o em frente ao divisor da coluna para que o marcador a superponha. Com o `none`, apenas a cor marca a seção atual.

:::example {id="smart-components/contents/line" label="Linha do componente, divisor de coluna ou sem linha"}
:::

### Itens aninhados

`expand` • padrão `all` • [referência do atributo](#atributos)

Use o `expand="all"` para mostrar todos os níveis. Use o `expand="current"` para expandir apenas o ramo que está sendo lido e colapsar outras seções para as suas entradas de nível superior. Isto mantém os longos contornos ao alcance. O trilho e a barra sempre mostram todas as entradas.

:::example {id="smart-components/contents/expand" label="Todos os níveis ou apenas o ramo atual"}
:::

## Comportamento

### Altura da coluna fixa

Um elemento pegajoso se move apenas dentro do pai. Para que uma coluna, um trilho ou uma barra de ancoragem permaneçam visível, o seu recipiente deve esticar-se até a altura do conteúdo adjacente. Uma célula de grade faz isso por padrão. Usando o `align-items: start` ou o `align-self: start` reduz a célula à altura da lista e a faz deslocar.

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* Sem align-items: start, o aside ocupa toda a altura do artigo. */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

Em uma linha `flex`, mantenha o `align-self: stretch` no `aside`. A coluna pegajosa para o `--sf-contents-inset-block-start` abaixo do topo da viewport (por padrão `--sf-space-1`). Com um cabeçalho pegajoso, defina isto para a altura do cabeçalho. Desativar aderir com o `sticky="false"`.

### Fontes da seção

A primeira fonte disponível ganha.

1. Use o `items` com o `[{id, text, level?}]` se o servidor já conhecer as seções, como o Docara. Passe a lista como uma propriedade ou uma ilha do JSON dentro do elemento. O atributo não contém listas. O título `level` é padrão para o `2`.
2. Escreva links dentro do elemento como `<a href="#id">text</a>`. Use `data-level="3"` ou `aria-level` para um nível mais profundo. O componente lê estes links uma vez para construir a lista.
3. Caso contrário, ele coleta títulos do `target` dentro do `levels`.

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "Introdução", "level": 2},
    {"id": "cdn", "text": "Via CDN", "level": 3}
  ]}</script>
</sf-contents>
```

A lista renderizada usa links comuns (`<a href="#intro">`), para que o navegador possa navegar para uma seção sem JavaScript. O servidor renderiza o elemento inicial a partir de seu instantâneo (`static/default/*.html`), incluindo a etiqueta, ilha e lista marcada com `data-sf-static`.

### Seção atual

A seção atual é a última cuja parte superior atingiu ou passou pela parte superior da região de rolagem. No final do rolagem, ela é a última seção visível. A região `scroll-padding-top` define essa borda superior. Uma página com um cabeçalho pegajoso configura o `html { scroll-padding-top: … }` para alinhar tanto a navegação como o marcador ativo. Para as rubricas dentro de um bloco de rolagem, o componente segue o ancestral de rolagem mais próximo, como nestes exemplos.

- O link atual tem `aria-current="location"`.
- A propriedade `current` contém o seu `id`.
- A percorrer ou selecionar outra seção emite `sf-contents-change` com `detail: {id, previous}`. Identificar a seção inicial não emite nenhum evento.

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

O exemplo rola seções dentro de seu próprio contêiner e usa `sf-contents-change` para listar as seções visitadas abaixo, como um ouvinte de análise poderia.

:::example {id="smart-components/contents/change" label="Mudanças de seção" preview=sandbox log="sf-contents-change" log_open=false}
:::

### Links para as seções e URL

Selecionar um link rola suavemente para a seção e o concentra, a menos que o movimento reduzido desactive a animação. Uma seção sem `tabindex` recebe `tabindex="-1"`. Com o `hash` habilitado (por padrão), selecionando ou rolando para uma seção escreve seu `#id` para a URL com `history.replaceState`, sem adicionar entradas de histórico. Use o `hash="false"` para preservar a URL, como nesta página. Os cliques modificados mantêm o comportamento normal do navegador.

### Ações

- O `refresh()` coleciona novamente os títulos após as mudanças de conteúdo da página.
- O `toggle()` abre ou fecha a lista de linhas recolhíveis. Ele retorna uma recusa em outros layouts.

### Aparência

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-contents-color` | Cor da ligação | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | Ligação atual, sua barra, marca ou sublinha, e a linha de progresso de leitura | `--sf-primary` |
| `--sf-contents-line-color` | Linha de coluna, borda da barra de ancoragem e faixa de progresso lendo | `--sf-outline-variant` |
| `--sf-contents-background-color` | Preencher a barra de anclagem e abrir o fundo da lista de folhas | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | Indicar níveis mais profundos | `--sf-space-1/2` |
| `--sf-contents-gap` | Espaço entre as links | `0` (columna), `--sf-space-1/2` (carril), `--sf-space-1/4` (anchores) |
| `--sf-contents-inset-block-start` | Desvio superior para a coluna adesiva, barra de trilho e âncora | `--sf-space-1` |
| `--sf-contents-z-index` | Ordem de empilhamento da barra de ancoragem e lista de folhas abertas | `--sf-z-index-5` |

## Acessibilidade

- O elemento torna um ponto de referência `<nav>` chamado `label`. Evite embrulhar em um segundo `<nav>`.
- O `Tab` atinge cada link. A seção atual tem o `aria-current="location"`.
- Em uma linha recolhível, o nome do botão combina o cabeçalho e a seção (“cabeçalho: seção”) e expõe `aria-expanded`. `Enter` ou `Space` abre a lista. `Escape` a fecha e retorna o foco para o botão. A seleção de uma seção ou clique fora também a fecha.
- As etiquetas de ferroviário permanecem visualmente ocultas até que o hover ou foco permaneçam os nomes da ligação.
- A linha de progresso de leitura é decorativa e oculta da tecnologia assistiva.
- Após a navegação, o foco se move para a seção para que `Tab` continue através do seu conteúdo.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `layout` | string | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | Use uma lista lateral com um marcador atual, uma divulgação com progresso de leitura, marcas de borda com etiquetas no hover, foco ou toque, ou uma barra de âncora adesiva com movimentação de sobrecarga. O Auto usa uma regra de mídia CSS para selecionar uma coluna em ou acima do `collapse` e uma folha abaixo dela, incluindo na primeira pintura. Abaixo do `md` (44rem), a divulgação abre uma folha inferior. Para um contorno inline acima de um artigo em um telefone, use uma coluna com o `sticky="false"`. O alias `compact` legado para o `sheet` permanece até 2027-01-01. |
| `collapse` | string | `lg` | `sm`, `md`, `lg`, `xl` | Com o layout auto: o ponto de quebra Framework (sm 32rem, md 44rem, lg 60rem, xl 72rem) abaixo do qual a coluna se transforma na folha |
| `target` | string | vazio | — | Um seletor CSS do conteúdo cujos títulos fazem o conteúdo, quando nenhum item é dado; vazio: o principal da página, ou o seu corpo. Os títulos encontrados recebem um id quando não têm nenhum |
| `levels` | string | `2-3` | — | Os níveis de cabeçalho coletados do alvo: um nível (2) ou um intervalo (2-3). |
| `size` | string | `1/2` | `1/2`, `1` | Nível da escala usado pelo texto e pelos controles no modo de painel. |
| `sticky` | booleano | sim | — | Cada layout fica em visão enquanto a página rola (posição pegajosa, abaixo do `--sf-contents-inset-block-start`): a coluna, o trilho, a barra e o botão da folha, que toma a superfície da página como seu apoio para que nada mostre através dela |
| `line` | string | `own` | `own`, `edge`, `none` | Quem desenha a linha onde os itens estão, na coluna e na barra: própria (o padrão) -- o elemento desenha sua linha de 1 px; edge -- o divisor do host é a linha: o elemento não desenhar nenhum e a marca de 2 px da seção atual está na sua borda de arranque em linha (a barra: a sua borda inferior), sobre o pixel do divisor, por isso o host coloca- o flush contra seu divisor (uma sombra de inserção ou uma borda na coluna, o elemento seu primeiro filho); nenhum -- nenhuma linha e nenhuma marca, a seção atual é apenas a sua tinta e peso. A distância do texto da linha é `--sf-contents-inset-inline` |
| `expand` | string | `all` | `all`, `current` | Na coluna e na lista do painel, `all` exibe todos os níveis. Use `current` em páginas longas para expandir apenas o ramo da seção atual. Os demais ramos mostram apenas a entrada do primeiro nível. Nos modos `rail` e `bar`, todas as entradas ficam disponíveis. |
| `overflow` | string | `more` | `more`, `scroll` | Na barra, `more` transfere as seções que não cabem para o menu “Mais (n)”, na ordem original, e mantém a seção atual visível, como em `sf-tabs`. Use `scroll` para permitir a rolagem horizontal sem exibir a barra de rolagem, como nas versões anteriores à 1.5.0 (registro `behaviour-contents-bar-overflow-more`). |
| `hash` | string | `choose` | `choose`, `scroll`, `false` | Controla quando o componente atualiza o fragmento da URL com `history.replaceState`, sem criar uma entrada no histórico. Com `choose` (padrão), a URL recebe `#id` quando o usuário seleciona uma seção. Com `scroll`, ela também é atualizada quando a rolagem chega a uma seção. Com `false`, a URL é preservada. Antes da versão 1.5.0, o atributo era booleano e, quando ativado, equivalia a `scroll`. Agora `true` e o atributo vazio equivalem a `choose` (registro `behaviour-contents-hash-choose`). |
| `label` | string | — | — | Cabeçalho da lista e nome de navegação. Padroniza-se como o localizado "Nesta página". |
| `heading-level` | inteiro | `2` | 2 a 6 | Nível de esboço da lista (`role="heading"` e `aria-level`). A coluna mostra-a, e nomeia a navegação em cada layout. |
| `items` | array | `[]` | Por exemplo, `[{"id":"intro","text":"Introduction","level":2},{"id":"cdn","text":"Via CDN","level":3,"count":2,"status":"error"}]` | Envie seções como `[{id, text, level?, count?, status?}]` quando o servidor as conhecer. O componente acompanha os IDs fornecidos em vez de coletar títulos. O nível default é 2. Um contador positivo e um status de erro, aviso ou sucesso adiciona um `sf-badge` com `line="text"` à entrada e ao seu nome, por exemplo, “Contatos: 2 erros”. Ao selecionar uma seção de erro, o foco é direcionado para o primeiro campo inválido. Links inline usam `data-count` e `data-status`. |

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
| `refresh()` | objeto | Coleta novamente os títulos do alvo (revisão vocabulária): para uma página cujo conteúdo mudou após o desenho |
| `toggle()` | objeto | Abre a lista da janela quando ela está fechada e a fecha quando está aberta; recusa-a (razão não compata, o nome manteve) enquanto o layout não é a folha |

### Eventos

Eventos disparam no elemento e bolha. Os nomes de eventos usam o [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para eventos de elementos base, consulte o [Interface de base](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `sf-contents-change` | `{ id: any, previous: any }` | A seção atual mudou, por rolo ou por uma seção escolhida: um fato, enviado como sf-content-change, não quando o elemento o encontrar pela primeira vez |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-contents>`, contrato `smart.contents` versão `1.9.0` |
| Distribuição | Release Framework `ui-22467e65a6a9` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Pode mudar em versões futuras. Documentado e testado em sua própria situação, com validação do produto pendente. |
| Antes de carregar o código | O servidor reserva espaço com um esqueleto de blocos (`data-sf-skeleton="block"`). Veja [Espaço reservado antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Marca de navegação nomeada. O `Tab` se move entre links. O `Enter` rola para uma seção e concentra-a. Entrar ou Espaço abre o botão folha. Escape fecha-o e restaura o foco no botão. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/contents` |
| Regra da classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-contents` |

## Veja também

- O [Controle de página anterior e seguinte](/pt-br/smart/navigation/pager/) abre uma página vizinha.
- [Menu](/pt-br/smart/navigation/menu/) navega por seções do site.
- [Abas](/pt-br/smart/navigation/tabs/) alternam entre painéis na mesma página.
