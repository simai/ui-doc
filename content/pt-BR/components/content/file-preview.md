---
title: "Prévia de arquivo"
description: "Apresente o ícone ou a miniatura de um arquivo junto ao nome, tamanho e ações disponíveis."
profile: reference
---

# Prévia de arquivo

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Uma visualização de arquivo mostra um arquivo selecionado ou anexado em uma linha com seu ícone de tipo ou miniatura, nome, tamanho e ações. Use-o em listas de anexos ou antes de uma submissão de formulário. Use o [Arquivo carregado](/pt-br/components/forms/file-upload/) para carregar progressos e tentar replicar.

## Exemplo

:::example {id="components/file-preview/overview" label="Prévia de arquivo"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. Arranje as partes do `sf-file-preview` em uma linha: um contêiner `sf-file-preview-holder` com um ícone `sf-icon`, uma seção `sf-file-preview-main` com o nome `sf-file-preview-name` e tamanho `sf-file-preview-size`, em seguida, `sf-file-preview-actions` para ações.

- Mostrar o nome do arquivo como texto. O marcador baseado em classes envolve um nome longo em duas linhas e trunca o fim com uma elipse. O componente inteligente trunca o meio para manter a extensão visível.
- Escolha um ícone adequado ao arquivo: `picture_as_pdf` para PDF, `table_chart` para planilhas ou `image` para imagens. Abaixo do nome, separe o tipo, o tamanho e a data com “ · ”.
- Se o arquivo foi selecionado, mas o formulário ainda não foi enviado, use um X com o rótulo “Remover”. Para um arquivo já salvo, use um botão “Excluir” e solicite confirmação.
- Use [botões de ícones](/pt-br/components/actions/icon-buttons/) nativo para ações e inclua o nome do arquivo em cada botão.
- O bloco de ações é opcional. Sem ele, a visualização mostra o recipiente e nome do ícone.
- O componente não tem nenhum JavaScript próprio. O aplicativo lida com a exclusão e downloads.
- O Loader detecta marcação `sf-file-preview` e carrega os estilos de componentes.

## Variantes

### Aparência

`sf-file-preview--chip`, `sf-file-preview--tile` • [Referência](#classes)

Por padrão, a prévia ocupa uma linha na lista. Use `sf-file-preview--chip` para anexos de mensagens: uma etiqueta com borda de 48 px de altura (44 px em celulares) e até 18rem de largura, com ícone em um contêiner de 32 px, nome em uma linha, tipo e tamanho abaixo e um botão de remoção de tamanho 1/2. Use `sf-file-preview--tile` para itens de uma biblioteca de mídia: uma imagem 4:3 acima do nome em uma linha, seguida por uma linha com o tipo e botões de tamanho 1/2.

:::example {id="components/file-preview/looks" label="Anexo e miniatura"}
:::

### Miniatura

Use um ícone do tipo de arquivo ou, para imagens, uma miniatura `<img class="sf-file-preview-thumbnail">` que preencha o recipiente e as culturas nas bordas.

:::example {id="components/file-preview/thumbnail" label="Ícone de tipo e miniatura"}
:::

### Superfície

`sf-file-preview--surface` • [Referência](#classes)

A linha padrão é transparente para que possa se sentar dentro de uma lista ou campo. Use o `sf-file-preview--surface` para adicionar um preenchimento e um espaçamento interno para um arquivo independente em uma página.

:::example {id="components/file-preview/surface" label="Superfície"}
:::

### Vista compacta

`sf-file-preview--compact` • [Referência](#classes)

A vista compacta mostra apenas o contêiner tipo arquivo `sf-file-preview-extension`, adequado para uma grade densa de anexos ou campo de entrada. O nome está oculto visualmente, por isso dê o contêiner `role="img"` e defina o `aria-label` ao nome do arquivo.

:::example {id="components/file-preview/compact" label="Prévias compactas de três arquivos"}
:::

## Estados

### Desabilitado

Use o `disabled` ou o `aria-disabled="true"` para silenciar toda a linha. Adicione também o atributo nativo `disabled` a cada botão de ação. A classe de linha só deixa os botões ativos.

:::example {id="components/file-preview/disabled" label="Arquivo desativado"}
:::

### Enviando

Durante o carregamento, coloque um [indicador de progresso](/pt-br/components/feedback/progress-bar/) (`sf-file-preview-progress`) com a percentagem abaixo do nome. Adicione o `aria-busy="true"` à linha e deixe apenas a ação de cancelação disponível.

:::example {id="components/file-preview/uploading" label="Envio de arquivo em andamento"}
:::

### Erro

`sf-file-preview--error` • [Referência](#classes)

Se o envio falhar, aplique `sf-file-preview--error` à linha e explique o motivo em `sf-file-preview-error` abaixo do nome. Ofereça as ações “Tentar novamente” (`sf-file-preview-retry`) e “Excluir”. Descreva o erro com palavras além da cor.

:::example {id="components/file-preview/error" label="Falha no envio do arquivo"}
:::

## Acessibilidade

- Inclua a ação e o nome do arquivo no nome acessível de cada botão, como “Excluir Relatório.pdf”.
- Esconda o ícone de tipo (`aria-hidden="true"`) e dê uma miniatura ao lado de um nome visível `alt=""`.
- Marque uma lista de arquivos com os itens `<ul>` e `<li>`.
- Após remover um arquivo, mova o foco para um arquivo adjacente ou para o botão de seleção de arquivos. Anunce o resultado em uma região de status.
- No modo de contraste alto, o recipiente de ícones e a superfície têm uma borda na cor do texto.

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-file-preview` |
| Partes | `sf-file-preview-actions`, `sf-file-preview-badge`, `sf-file-preview-error`, `sf-file-preview-extension`, `sf-file-preview-fit`, `sf-file-preview-full`, `sf-file-preview-holder`, `sf-file-preview-holder--picture`, `sf-file-preview-list`, `sf-file-preview-list-add`, `sf-file-preview-list-hint`, `sf-file-preview-list-input`, `sf-file-preview-list-message`, `sf-file-preview-main`, `sf-file-preview-name`, `sf-file-preview-play`, `sf-file-preview-progress`, `sf-file-preview-question`, `sf-file-preview-retry`, `sf-file-preview-retry-icon`, `sf-file-preview-said`, `sf-file-preview-size`, `sf-file-preview-thumbnail` |
| Modificadores | `sf-file-preview--chip`, `sf-file-preview--compact`, `sf-file-preview--error`, `sf-file-preview--surface`, `sf-file-preview--tile` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-file-preview`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-file-preview-background-color` | Preencher a linha. Transparente em repouso, ou a cor do recipiente com `surface`. | `transparent`, dependendo da variante de superfície |
| `--sf-file-preview-padding` | Recolhimento de linhas. Nenhuma em repouso, ou um passo de espaçamento com `surface`. | `var(--sf-space-0)`, dependendo da variante de superfície |
| `--sf-file-preview-radius` | Raio de canto da fila. | `var(--sf-radius--ui)` |
| `--sf-file-preview-gap` | Lacuna entre miniatura, nome e ações. | `var(--sf-space-1/2)` |
| `--sf-file-preview-holder-size` | Tamanho quadrado da thumbnail. | `var(--sf-ui-2--control-height)` |
| `--sf-file-preview-holder-background-color` | Miniatura preencher atrás do ícone. | `var(--sf-surface-container)` |
| `--sf-file-preview-holder-color` | Icone de arquivo na miniatura. | `var(--sf-on-surface-variant)` |

```css
.sf-file-preview {
  --sf-file-preview-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-file-preview`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-file-preview--background-color` | `var(--sf-file-preview-background-color, transparent)` | `background-color` |
| `--sf-file-preview--gap` | `var(--sf-file-preview-gap, var(--sf-space-1/2))` | `grid-gap`, `gap` |
| `--sf-file-preview--inset` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview.sf-file-preview--chip`: `calc((var(--sf-ui-2--control-height) - var(--sf-ui-1/2--control-height)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding` |
| `--sf-file-preview--padding` | `var(--sf-file-preview-padding, var(--sf-space-0))` | `--sf-file-preview--padding-block`, `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `padding-inline-start`, `padding-inline-end` |
| `--sf-file-preview--padding-block` | `var(--sf-file-preview--padding)` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end` |
| `--sf-file-preview--radius` | `var(--sf-file-preview-radius, var(--sf-radius--ui))` | `border-start-start-radius`, `border-start-end-radius`, `border-end-start-radius`, `border-end-end-radius` |
| `--sf-file-preview-holder--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-file-preview-holder--color` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-preview-holder--radius` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-holder`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-file-preview-holder--size` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-holder`: `var(--sf-file-preview-holder-size, var(--sf-ui-2--control-height))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-file-preview-list--inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-preview-list`: `calc((var(--sf-file-preview-list--rung) - var(--sf-file-preview-list--tile)) / 2)` | `--sf-file-preview--gap`, `--sf-file-preview--padding`, `gap`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-file-preview-list--rung` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-preview-list`: `var(--sf-ui-3--control-height)` | `--sf-file-preview-list--inset`, `height`, `block-size`, `min-height`, `min-block-size` |
| `--sf-file-preview-list--tile` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-preview-list`: `var(--sf-ui-1--control-height)` | `--sf-file-preview-list--inset`, `--sf-file-preview-holder--size`, `margin-inline-start` |
| `--sf-file-preview-name--color` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-name`: `var(--sf-on-surface)` | `color` |
| `--sf-file-preview-name--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-name--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-preview-name--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-name`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-name--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-preview-size--color` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-size`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-preview-size--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-size`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-preview-size--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-preview-size--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-size`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-preview-size--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-file-preview .sf-file-preview-size`: `var(--sf-text-height-1/2)` | `line-height` |

## Veja também

- [Baixe de arquivo](/pt-br/components/actions/download-file/)
- [Arquivo carregado](/pt-br/components/forms/file-upload/)
- [Arquivo visualização do componente inteligente](/pt-br/smart/content/file-preview/)
