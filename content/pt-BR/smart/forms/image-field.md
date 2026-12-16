---
title: "Campo de imagem"
description: "Selecione uma imagem e consulte a miniatura, o nome e o tamanho do arquivo. O campo permite substituir, remover ou arrastar a imagem."
---

# Campo de imagem

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

Use este campo para receber uma imagem, como um logotipo, uma capa ou uma foto de produto ou de funcionário. Ele mostra a miniatura, o nome e o tamanho do arquivo e permite substituir, remover, arrastar ou colar a imagem. A pessoa também pode recortar a imagem, definir seu ponto focal e descrevê-la. Para vários arquivos, use [Envio de arquivos](/pt-br/smart/forms/file-upload/).

## Exemplo

:::example {id="smart-components/image-field/overview" label="Logotipo com miniatura" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## Marcação

Marcação mínima — elemento com `label`, `name` e, se a imagem já estiver presente, `value`:

```html
<sf-input-image label="Logotipo" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value` representa uma imagem no formato de arquivo `{value, label, mime, size, href}`. `value` é o identificador na aplicação, `label` o nome do arquivo (também usado como `alt` da miniatura), `mime` o tipo, `size` o tamanho em bytes ou texto pronto e `href` o endereço da imagem. Como atributo, aceita o mesmo objeto em JSON ou apenas o endereço.
- O arquivo selecionado sai da forma com o nome `name` através do arquivo interno input.
- `accept` limita o que oferece a janela de seleção e o que é aceito por arraste; por padrão `image/*`.

## Variantes

### Linha ou imagem

`layout` • padrão `row` • [referência](#atributos)

`row` coloca miniatura, nome, tamanho e botões em uma única linha — para formulários, configurações e painéis estreitos. `preview` exibe a imagem em um quadro, e a mesma linha abaixo, com largura igual à imagem: assim são colocadas a capa, avatar, logotipo ou foto de produto. Os botões nunca são colocados sobre a imagem.

:::example {id="smart-components/image-field/layout" label="Linha e imagem em moldura"}
:::

### Formato e borda

`shape`, `aspect`, `fit` • [Referência](#atributos)

`shape="circle"` faz a borda circular — para o ser humano; borda quadrada — para o objeto. `aspect` define a proporção de lado da borda: `16/9`, `1/1`, `1.91/1`. `fit="cover"` preenche a borda, `fit="contain"` insere a imagem inteira — para logotipo e produto em fundo branco. A imagem nunca é esticada.

:::example {id="smart-components/image-field/shape" label="Círculo para a foto de uma pessoa, quadrado para o produto"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`size` escolhe o nível dos campos da forma: `1/2`, `1` ou `2`.

:::example {id="smart-components/image-field/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

## Estados

### Vazio

`empty-text` • [Referência](#atributos)

Sem imagem, o campo mostra `empty-text` (“Nenhuma imagem selecionada” por padrão) e o botão de escolher.

:::example {id="smart-components/image-field/empty" label="Campo de capa vazio"}
:::

### Erro

`invalid`, `error-message`, `required` • [Referência](#atributos)

`invalid` e `error-message` exibem erro em vez de explicação. `required` não permite enviar o formulário sem imagem.

:::example {id="smart-components/image-field/state-error" label="Campo obrigatório com erro"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

`disabled` exibe a imagem com botões inacessíveis; o arraste não é aceito.

:::example {id="smart-components/image-field/state-disabled" label="Campo desabilitado"}
:::

### Somente leitura

`readonly` • [Referência](#atributos)

`readonly` exibe a imagem sem botões; o arraste não é aceito.

:::example {id="smart-components/image-field/state-readonly" label="Campo somente leitura"}
:::

## Comportamento

### Origem da imagem

`sources`, `library-label` • por padrão `device` • [referência](#atributos)

`sources` lista de onde a imagem pode vir: `device` — arquivo do dispositivo, `library` — biblioteca da página, `url` — endereço da imagem. Com um único fonte, "Escolher…" e "Substituir…" levam diretamente lá; com vários, o botão "Substituir ▾" abre o menu. O item da biblioteca envia `sf-input-image-library`: a página abre sua biblioteca e transmite a imagem selecionada por meio de `setValue()`. `library-label` altera o texto do item.

Abra «Substituir ▾» e escolha «Do arquivo do site»: o jornal exibirá o evento, e a página colocará a imagem da biblioteca.

:::example {id="smart-components/image-field/sources" label="Dispositivo, biblioteca e endereço" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### Recorte e ponto focal

`edit` • [Referência](#atributos)

`edit="crop,focus"` adiciona o botão «Alterar». Ele abre uma janela separada sobre a página, no celular — em tela inteira. Na janela, movimenta e amplia a faixa de corte e define o ponto de foco — o que restará no quadro em qualquer corte. «Pronto» grava os valores `crop` e `focus`, «Cancelar», `Escape` e o símbolo de cancelamento mantêm tudo como estava. O original não é cortado: o corte é aplicado pelo que exibe a imagem.

:::example {id="smart-components/image-field/edit" label="Recorte 16:9 e ponto focal" preview=sandbox log="change" log_console=true log_open=false}
:::

### Descrição da imagem

`alt` • padrão `none` • [referência](#atributos)

`alt="field"` exibe dentro do campo «Descrição da imagem» e da marcação «Decorativa» — para a imagem que nada informa. `alt="required"` não permite enviar o formulário enquanto o descrição não for escrita ou a imagem não estiver marcada como decorativa. O valor carrega `alt` e `decorative`.

:::example {id="smart-components/image-field/alt" label="Descrição obrigatória" preview=sandbox log="change" log_console=true log_open=false}
:::

### Validação do arquivo

`accept`, `max-size`, `min-width`, `min-height` • [Referência](#atributos)

O campo recusa tipos incompatíveis, arquivos com mais de `max-size` bytes, imagens com largura inferior a `min-width` ou altura inferior a `min-height` pixels. O motivo aparece abaixo do campo. `sf-input-image-rejected` lista os arquivos recusados com o motivo `type`, `size`, `min-width`, `min-height`, `empty`, `unreadable` ou `count`, este último para os arquivos excedentes ao arrastar vários.

Arraste uma pequena imagem ou documento para o campo: o jornal mostrará a causa.

:::example {id="smart-components/image-field/checks" label="Tipo, tamanho e largura do arquivo" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### Carregamento e eventos

Sem carregador, o campo apenas informa a seleção: `sf-input-image-attach` entrega `file`. A aplicação transfere o arquivo e atribui o valor armazenado por `setValue()`. “Remover” dispara `sf-input-image-detach` com o valor anterior. Cada alteração dispara `input` e `change` com `value`, `file`, `source` e `name`.

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: 'Não foi possível carregar o arquivo'});
  }
});
```

### Carregador

`uploader` • [Referência](#atributos)

A propriedade `uploader` transmite o arquivo para o campo — o mesmo contrato que o [Envio de arquivos](/pt-br/smart/forms/file-upload/): a função recebe o arquivo, `signal` e `onProgress` e responde pelo valor salvo. Enquanto o arquivo está sendo transmitido, na imagem aparece um círculo com fração e "Cancelar", e a forma não é enviada; em caso de erro, abaixo do campo aparece o texto e "Tentar novamente". Após a transmissão chega o `change` com o `source: "upload"`, após cancelamento — com o `source: "cancel"`.

Escolha qualquer imagem no exemplo: a transmissão aqui é ilustrativa e dura duas segundos.

:::example {id="smart-components/image-field/upload" label="Transferência com anel de progresso" preview=sandbox log="change" log_console=true log_open=false}
:::

## Acessibilidade

- Campo — grupo nomeado `label` (sem ele — «Imagem»), com dica ou erro no descrevimento.
- «Substituir…», «Remover» e «Escolher…» — são verdadeiras botões com nomes, indicando o arquivo: «Substituir imagem « logo.png »».
- Janela de recorte — diálogo: o foco passa para ele e volta para "Alterar" quando a janela é fechada. O quadro e o ponto de foco são movimentados com setas, o escalonamento é alterado por `+` e `−`; `Enter` — "Pronto", `Escape` — "Cancelar".
- A área de arrastre não recebe foco. Após a remoção, o foco passa para "Escolher…"; a escolha, a remoção e o arquivo recusado são informados com cortesia.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `name` | texto | vazio | — | Nome, pelo qual o arquivo selecionado sai do formulário através do leitor de tela input. |
| `label` | texto | vazio | — | Rótulo acima da imagem; indica a grupo. Sem ela, o grupo é chamado de "Imagem" / Image. |
| `hint` | texto | vazio | — | Explicação para o campo; slot `hint` aceita formatação em vez de texto. |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): nível abaixo do valor, como o rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio ou sem sublinhada — o sinal não existe. |
| `accept` | texto | `image/*` | — | O que o painel de seleção de arquivo oferece e o que é aceito por arraste: `.ext`, `type/*` ou `type/sub` por vírgula. |
| `max-size` | número | `0` | — | Tamanho máximo do arquivo em bytes; 0 — sem limite. Arquivos maiores não são aceitos, isso é indicado no campo (causa size) — o mesmo nome que o sf-file-upload. |
| `min-width` | número | `0` | — | Largura mínima da imagem em pixels. Zero desativa o limite. A imagem é lida antes de ser aceita. Se for estreita demais, o campo mostra a mensagem abaixo com o motivo min-width. |
| `min-height` | número | `0` | — | Altura mínima da imagem em pixels. Zero desativa o limite. O motivo de rejeição é min-height. |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho na escala dos campos, como sf-input (`1/3`, `1/2`, `1`, `2`, `3`). A linha usa o espaçamento do tamanho, e o nome usa o tamanho de texto correspondente. O rótulo, o botão de ajuda, o tamanho do arquivo e a dica ficam um nível abaixo. A miniatura tem a altura do controle um nível acima (`3` nos tamanhos `2` e `3`). Os botões ficam um nível abaixo do campo. |
| `layout` | texto | `row` | `row`, `preview` | Como está o campo. row: miniatura, nome, tamanho e botões em uma única linha — para formulários, configurações e painéis estreitos. preview: imagem dentro de um quadro e abaixo dela a mesma largura da imagem (não menor do que necessário para o nome e os botões) — para capa, avatar, logotipo ou foto de produto. Botões nunca são colocados sobre a imagem. |
| `shape` | texto | `square` | `square`, `circle` | Formatação da miniatura e da borda: circle — para pessoa, square — para objeto. |
| `aspect` | texto | vazio | — | Relação entre os lados da tela de visualização e da tela de edição: «16/9», «1/1», «1,91/1». Vazio — para o círculo 1/1, caso contrário, a relação própria da imagem (16/9, enquanto ela não estiver carregada). |
| `fit` | texto | `cover` | `cover`, `contain` | cover: a imagem preenche a caixa, o ponto de foco permanece dentro dela (foto, capa); contain: a imagem se encaixa inteiramente (logotipo). A imagem nunca é esticada. |
| `sources` | texto | `device` | — | Origens disponíveis, separadas por vírgula ou espaço: device abre o seletor do sistema, library solicita a biblioteca à página pelo evento library (a página responde por setValue()) e url aceita um endereço digitado. Com uma só origem, escolher e substituir abrem essa origem diretamente. Com várias, “Substituir” abre o menu. |
| `library-label` | texto | vazio | — | Palavras do ponto da biblioteca no menu, «Do e-mail»; por padrão «Da biblioteca». |
| `edit` | texto | vazio | — | Lista de edições permitidas, separadas por vírgula ou espaço: crop define o recorte em `aspect`, com zoom e posição, e focus define o ponto focal. “Editar” abre o editor em um diálogo (sf-modal, em tela cheia abaixo de md). “Concluir” grava crop {aspect, zoom, x, y} e focus {x, y} no valor. “Cancelar”, Escape, clique no fundo ou × preservam o valor. O foco volta a “Editar”. O arquivo original é preservado. |
| `alt` | texto | `none` | `none`, `field`, `required` | Descrição da imagem dentro do campo: field mostra «Descrição da imagem» e «Decorativa»; required também não permite enviar o formulário enquanto a descrição não for escrita ou a imagem não for marcada como decorativa. O valor é carregado por alt e decorative. |
| `meta` | texto | vazio | — | Linha abaixo do nome. Por padrão, mostra as dimensões da imagem carregada e o tamanho do arquivo, por exemplo, “450 × 300 · 2 KB”. |
| `empty-text` | texto | vazio | — | Palavras de campo vazio; padrão «Imagem não selecionada» / No image chosen. |
| `required` | booleano | não | — | No campo deve haver uma imagem: sem ela a forma não é enviada, e um campo vazio exibe abaixo «Escolha uma imagem.» quando o foco sai ou a forma é validada. O campo obrigatório não possui botão de remoção. |
| `disabled` | booleano | não | — | Exibe a imagem sem permitir alterações. O campo fica sem preenchimento e usa a borda e o texto do estado desabilitado, como sf-input. Botões, arrastar e colar ficam desabilitados. |
| `readonly` | booleano | não | — | Exibe sem botões, no canto serve uma linha delimitando a área, como no sf-input apenas para leitura; arrastar e colar são recusados. |
| `invalid` | booleano | não | — | Indica erro pela borda e pela mensagem. O grupo recebe aria-invalid. |
| `error-message` | texto | vazio | — | Erro visível no lugar da explicação, enquanto o campo com erro; o slot `error` recebe formatação em vez de texto. |
| `aria-label` | texto | vazio | — | Nome acessível do grupo quando o rótulo não aparece dentro do campo. Assim, renderizadores do Framework que exibem o rótulo ao lado podem identificar o campo sem duplicar o texto visível. |
| `uploader` | objeto | `null` | — | Envio de arquivo pela página, propriedade — o mesmo contrato do carregador sf-file-upload: async- função (file, {signal, onProgress, value}), responsável pelo valor salvo ({value, href} ou id). Com ela, o campo envia cada arquivo selecionado e exibe a transferência na imagem: um círculo com a parte indicada por onProgress(done, total), e «Cancelar»; em caso de falha — mensagem de erro lançado abaixo do campo e «Repetir». Enquanto a transferência está em andamento, a forma não é enviada. Sem ela, o aplicativo carrega automaticamente File dos eventos e invoca setValue(). |
| `value` | objeto | `null` | — | Imagem no formato de arquivo {value, label, mime, size, href, file?} mais o que o campo sabe sobre a imagem: width, height, alt, decorative, focus {x, y} e crop {aspect, zoom, x, y} — cada um, apenas se houver. null, quando vazio; o atributo recebe o endereço ou a mesma forma em JSON. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `clear()` | objeto | Limpa o campo de código; o mesmo que setValue(null). Retorna o rótulo. |
| `choose()` | booleano | Abre o seletor de arquivos do sistema, como as ações de escolher ou substituir a partir do dispositivo. Retorna false quando o campo estiver desabilitado ou for somente leitura. |
| `removeImage()` | booleano | Remove a imagem, como botão de exclusão: recebem input, change e sf-input-image-detach, o foco passa para «Escolher…»; campo obrigatório, após isso, informa que está vazio. Retorna, havia imagem ou não. |
| `takeFile(args: object)` | booleano | Recebe um File como se a pessoa o tivesse selecionado, com origem input, drop, paste ou outra informada pela aplicação. Valida accept, max-size, min-width e min-height, exibe a miniatura por object URL e dispara input, change e sf-input-image-attach. Se o arquivo for recusado, mostra a mensagem abaixo do campo e informa rejected. Com min-width ou min-height, lê a imagem primeiro e retorna uma promessa com o resultado. |
| `setError(args: object)` | objeto | Mostra o estado e a mensagem de erro. Uma mensagem vazia remove ambos. Define error-message e invalid. Retorna o elemento. |
| `setValue(value: object\|string\|null)` | objeto | Define a imagem do código — na forma de arquivo ou endereço; null limpa o campo. Não envia eventos: o valor do código — não é uma alteração. Retorna o rótulo. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | A imagem foi escolhida, arrastada, inserida, obtida por meio de um endereço, descrita, editada ou removida: uma vez por cada alteração realizada pelo usuário, CustomEvent no componente com valor, File e nome no formulário (source indica como exatamente). Com o carregador change (source upload) chega também após a conclusão da transferência, e nesse caso o valor carrega o id salvo; a transferência cancelada envia source cancel.. Os próprios change campos do sistema e campos internos não saem para fora. |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | Chega com cada alteração feita pelo usuário, antes de change e com o mesmo detail, como um campo de arquivo normal envia input e change juntos; ao digitar a descrição — para cada tecla. |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | Arquivo selecionado ou arrastado: File para carregamento. O aplicativo o carrega e define o valor salvo. |
| `sf-input-image-detach` | `{ value: object, name: string }` | O homem removeu a imagem; detail carrega o valor que era. |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Informa arquivos recusados e mensagens exibidas sob o campo, no formato rejected [{file, name, reason, message}]. reason pode ser type, empty, size, min-width, min-height, unreadable ou count (arquivos após o primeiro ao arrastar vários). O nome anterior sf-image-field:reject envia o mesmo detail até 2026-12-01. |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | O homem escolheu «Da biblioteca» (fonte library): a página abre sua biblioteca — «Arquivos» Larena, imagens de carta — e chama setValue() com a imagem. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-image>`, contrato `smart.input-image`, versão `1.10.8` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Versão de teste: pode mudar nos próximos lançamentos; funciona na Estúdio, ainda não testado nos produtos. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como grupo; recomendável a presença de uma submissão ou `aria-label`; com teclado: `Tab`, `Enter`, `Espaço`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-image` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-image` |

## Veja também

- [Envio de arquivos](/pt-br/smart/forms/file-upload/) — vários arquivos com a lista de transferência e progresso.
