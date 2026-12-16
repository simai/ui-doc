---
title: "Galeria"
description: "Exibe imagens em grade ou com miniaturas e abre a imagem selecionada em tela cheia."
---

# Galeria

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

A galeria exibe imagens na página. Selecione uma para abri-la em tela cheia. Para uma faixa de conteúdo rolável, use o [carrossel de conteúdo](/pt-br/smart/content/slider/). Para um formulário ou outro conteúdo personalizado, use um [diálogo modal](/pt-br/smart/overlays/modal/).

## Exemplo

:::example {id="components/gallery/overview" label="Galeria de projetos" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## Marcação

Cada elemento de conteúdo com `slot="slide"` é um item de galeria. `heading` nomeia a galeria:

```html
<sf-gallery heading="Projeto">
  <img slot="slide" src="/photos/1.jpg" alt="Fachada">
  <img slot="slide" src="/photos/2.jpg" alt="Hall">
</sf-gallery>
```

O espaço em branco e os comentários entre os itens são ignorados. Mantenha uma imagem, legenda e link para uma único cartão dentro de um elemento raiz comum, como `figure`. A galeria não combina elementos irmãos em um cartão.

Forneça legendas e texto alternativo com o conteúdo. O componente não os extrai de nomes de arquivos. Dê a cada imagem seu próprio texto `alt`.

## Variantes

### Sem caixa de diálogo

`lightbox`, `inline` • [referência](#atributos)

`lightbox="false"` mantém a galeria na página. Use quando não for preciso ampliar as imagens ou quando o conteúdo já ocupar uma área grande. Com a ampliação habilitada, `inline="false"` oculta a galeria da página e permite abri-la em um diálogo modal por script.

:::example {id="components/gallery/inline" label="Galeria na página sem tela cheia"}
:::

## Comportamento

### Dados de uma fonte

`data-sf-source` • `data-sf-fields`

Com o atributo `data-sf-source`, a galeria lê sozinha as fotos de uma fonte no servidor: a imagem é o campo do papel `image` (sem papéis, o primeiro campo do tipo `file`). Enquanto a primeira porção está a caminho, aparece uma linha com spinner "Carregando fotos". Se a leitura falhar: "Não foi possível carregar as fotos" com "Tentar novamente", "Sem acesso" ou a mensagem do servidor. Com `inline="false"`, a galeria não renderiza nada na página, então nem o carregamento nem o erro aparecem. Sem fonte, o mesmo é ativado pela configuração `loading` e pelo método `loadFailed()`. Mais detalhes em [Dados da página](/pt-br/guide/smart-components/data/#dados-da-página-data-sf-source).

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### Galeria a partir de links

Para reutilizar uma grade de miniaturas, dê os mesmos links `data-sf-gallery` valor. Ativar qualquer ligação abre uma galeria modal do grupo a começar por esse item, sem um `<sf-gallery>` elemento. A fonte vem de `data-sf-src`, `href`, ou uma imagem aninhada. A legenda vem de `data-caption`, `title`, ou a imagem `alt`.

:::example {id="components/gallery/delegated" label="Grade de links"}
:::

No link, defina o título do visualizador com `data-sf-gallery-title`. `data-sf-gallery-loop` controla a passagem entre a última imagem e a primeira.

### Slides e caixa de diálogo

`layout` define a disposição das imagens na página: `grid`, `thumbnails` ou `masonry`. `heading` dá um título ao visualizador e `loop` controla a passagem entre a última imagem e a primeira.

### Posição atual e eventos

As posições começam em 1. `current` define o item inicial, e `goTo(n)`, `next()` e `prev()` mudam o item. `open(n)` abre o diálogo no item indicado, `close()` fecha o diálogo e `toggle()` alterna seu estado. Ao clicar em um item da galeria na página, a janela é aberta nesse item.

Um cambio de item dispara `change`. Abrir ou fechar o modal dispara `sf-gallery-opened` ou `sf-gallery-closed`. Os três propagam e incluem `current` e `total` em `event.detail`. O `change` também fornece `previous` e a fonte em `from`: `inline`, `lightbox` ou `api`.

:::example {id="components/gallery/counter" label="Contador de itens" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

Consulte `gallery.current` para ler a posição, que começa em 1. O evento `change` informa a posição e a quantidade total em `event.detail.current` e `event.detail.total`. Os métodos antigos `getInlineSlider()`, `getLightboxSlider()` e `getModal()` retornam `null`.

### Visualizador sem um elemento de galeria

O visualizador em tela cheia da galeria está disponível através do `SF.Gallery` assim que o script da galeria carregar. Use-o sem um elemento `<sf-gallery>` para abrir uma coleção de imagens, vídeos ou PDFs:

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: 'Planta do andar', caption: '2º andar'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: 'Contrato.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

No exemplo, cada link de arquivo abre o visualizador no item correspondente. O foco volta para o link quando o visualizador é fechado.

:::example {id="components/gallery/viewer" label="Visualização de arquivos" preview=sandbox}
:::

`SF.Gallery.view(items, options)` abre o visualizador ou substitui itens em um visualizador já aberto. Ele retorna `{close(), goTo(n), next(), prev(), current, total, open}`. `SF.Gallery.close()` o fecha. Use `SF.Gallery.current` e `SF.Gallery.open` para ler seu estado. Cada item é uma URL ou `{src, type, alt, caption, name, meta, download, open}`. Defina `type` como `image`, `video` ou `pdf`, ou deixe a URL decidir. Vídeos e PDFs usam os visualizadores nativos do navegador. As opções incluem `start` (posição baseada em um), `opener` (destino de foco de retorno), `label` (nome do visualizador), `counter` (`slash` para “3 / 12” ou `words` para “3 de 12”), `loop`, `zoom`, `onChange` e `onClose`. [Prévia de arquivo](/pt-br/smart/content/file-preview/) usa o mesmo visualizador.

## Acessibilidade

- Defina `heading` para o rótulo do modal e o nome do diálogo acessível. Padroniza para "Galeria".
- Os itens da galeria que abrem o visualizador têm função de botão e entram na ordem de `Tab`. `Enter` ou a barra de espaço abre o visualizador no item. O nome acessível vem do conteúdo: use um `alt` descritivo nas imagens e um rótulo nos cartões.
- O foco permanece no diálogo modal. `Escape` o fecha e os botões de seta, com nomes acessíveis, permitem navegar entre os itens.
- Quando criar uma galeria a partir de links, marque os próprios links para que os usuários possam ativa-los com teclado.
- Os slides mudam sem animação quando o usuário prefere movimento reduzido.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `layout` | string | `grid` | `grid`, `thumbnails`, `masonry` | Como as imagens estão dispostas (decisão do proprietário C150 (1), (11)). grade, padrão: uma grade de tiles de imagens. miniaturas: a imagem principal, inteira dentro de seu quadro, com uma linha de miniaturas abaixo e o espaço "3 / 12" — um cartão de produto. masonry: o número de colunas e espaçamento da grade, nunca menos de duas, cada imagem em sua forma própria, sem cortes (a proporção não se aplica), cada tile organizado na coluna mais curta, assim, o teclado e o botão de navegação percorrem as linhas, da esquerda para a direita e apenas para baixo; o layout do navegador: grid-lanes organiza conforme possui uma, em outros casos o script da galeria calcula a largura e altura de cada imagem — fornece esses valores, ou a imagem permanece quadrada até que chegue. Uma linha que rola é sf-slider (C143), não o aspecto de uma galeria. |
| `loading` | booleano | não | — | Primeira leitura a caminho: no lugar da galeria vazia, sf-empty-state processing inline, spinner e "Carregando fotos" (`loading-text`), com `aria-busy`. É encerrado pelas imagens no slot `slide` e por `load-failed`; a fonte sf.data (`data-sf-source`) o define sozinha. Com `inline false`, a galeria não renderiza nada na página, então nem o carregamento nem o erro aparecem. |
| `tile-size` | string | `m` | `s`, `m`, `l` | O mínimo da grade (C150 (2)): s 6rem (96), m 10rem (160, o padrão), l 15rem (240). Quantas colunas cabem nesse mínimo, nunca menos de três (s), dois (m) ou um (l; dois no olhar de alvenaria), por isso um telefone mantém uma grade. O espaço é de um grupo, --sf-space-1/3 (8; 4 na densidade compacta, C150 (3)). |
| `ratio` | string | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | Proporção de cada miniatura (C150 (4)). Use 1/1 (padrão), 4/3 ou 16/9 para preencher o espaço em torno do ponto focal. O campo de imagem calcula `object-position` com base nas coordenadas `{x, y}` (C94 (3)). Com `auto`, cada imagem mantém sua proporção original, sem cortes. No layout `thumbnails`, a proporção define a área principal (4/3 por padrão), que exibe a imagem inteira. |
| `caption` | string | `viewer` | `viewer`, `under` | Onde a legenda de uma imagem mostra (C150 (5)). visualizador, o padrão: somente no visualizador, sob a imagem. abaixo: também sob cada miniatura, linhas pequenas e silenciosas, inteiras (C92 view 8) -- notícias, uma carteira. A legenda é a figcaption da figura, ou a legenda de dados ou título da criança. |
| `selection` | string | `none` | `none`, `many` | Seleção de imagem para uma biblioteca de mídia (C150 (9)). `many` exibe um checkbox em uma superfície elevada no canto superior de cada tile ao passar o mouse ou focar. Quando um item é selecionado, todos os checkboxes ficam visíveis. Clicar em um tile o seleciona e Shift seleciona um intervalo. Uma barra de ferramentas acima da grade exibe "N selecionados", ações de página no slot `actions` e "Limpar seleção". Um toque prolongado seleciona em celulares. Tecla Escape limpa a seleção. Leia `selected` e ouça `select`. |
| `heading` | string | — | — | Nome acessível para a grade, miniaturas e visualizador. Vazio utiliza o valor padrão localizado, "Gallery" em inglês. |
| `inline` | booleano | sim | — | Mostra as imagens na página (verdadeira, a padrão). false não desenha nada na página: as imagens mostram apenas no visualizador, aberto por open(). |
| `lightbox` | booleano | sim | — | Uma pressão sobre uma imagem abre o visualizador de tela cheia (verdadeiro, o padrão; C150 (7)). false: as miniaturas são apenas imagens. |
| `loop` | booleano | não | — | No visualizador e com o next() / prev(), a última imagem é seguida pela primeira. |
| `open` | booleano | não | — | O visualizador está aberto: configurando o visualizador de tela cheia na imagem atual, removendo-o fecha-a. |
| `current` | inteiro | `1` | 1 ou maior | A imagem baseada em um único, que as miniaturas olham mostra e o visualizador abre-se; a galeria escreve-a de volta como as páginas de pessoa, mantidas dentro de 1 e o número de imagens. |
| `selected` | lista | `[]` | — | Com a seleção de muitos, os números baseados em um das imagens escolhidas em ordem. Uma página pode escrevê-lo (uma lista, ou números separados por vírgulas ou espaços no atributo) para escolher. |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Devolve | Comportamento |
|:---|:---|:---|
| `open(args?: object\|number)` | objeto | Move para a imagem baseada em um dado quando um índice é passado, configura aberto e abre o visualizador de tela cheia ali. Responde a um resultado. |
| `close()` | objeto | Fecha o visualizador e remove o visor; o foco volta para a miniatura da imagem mostrada em último lugar. Responde a um resultado. |
| `toggle(args?: object\|number)` | objeto | close() quando o visualizador estiver aberto, open( index) de outra forma. Responde a um resultado. |
| `goTo(args: object\|number)` | objeto | Move-se para uma imagem baseada em um, apertada à contagem, reflete-a para atual, move o visualizador aberto lá e envia mudanças quando ele se move. Resposta a um resultado. |
| `next()` | objeto | goTo (corrente + 1); pára na última imagem, a menos que o loop. Responda a um resultado. |
| `prev()` | objeto | goTo(current - 1); para na primeira imagem, a menos que o loop. Responda a um resultado. |
| `clearSelection()` | objeto | Limpa a escolha (selecione muitos) e envia selecionado. Responde a um resultado. |
| `loadFailed(args: object)` | objeto | A primeira leitura falhou e não há nada para mostrar: no lugar da galeria vazia, um erro como no sf-list (sf-empty-state). `error`: fonte indisponível, "Não foi possível carregar as fotos" e "Tentar novamente", que envia `retry`; `no-access`: sem acesso; `refused`: mensagem do host (`text`), sem nada para clicar. As imagens no slot `slide` o removem. A fonte sf.data (`data-sf-source`) o chama sozinha. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | — |
| `sf-gallery-opened` | `{ current: number, total: number }` | — |
| `sf-gallery-closed` | `{ current: number, total: number }` | — |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | — |
| `sf-gallery-retry` | objeto vazio | "Tentar novamente" no erro (`load-failed error`; dicionário §5, `retry`): o componente mostra o indicador de carregamento e o host repete a mesma solicitação (a fonte sf.data faz isso sozinha). Cancelar o evento mantém o erro. |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-gallery>`, contrato `smart.gallery`, versão `1.6.0` |
| Distribuição | Release Framework `ui-87018fb0417e` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de blocos ocupa o espaço do componente. O servidor define o `data-sf-skeleton="block"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como uma lista. Forneça um rótulo ou `aria-label`. Teclado: `Tab`, `Enter`, `Space`, `←`, `→`, `Home`, `End`, `Esc`. |
| Origem | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| Regra da classe | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## Veja também

- [Controle deslizante de conteúdo](/pt-br/smart/content/slider/) — percorra os itens diretamente na página.
- [Caixa de diálogo modal](/pt-br/smart/overlays/modal/) — janela para conteúdo personalizado.
