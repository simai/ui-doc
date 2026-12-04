---
title: "Envio de arquivos"
description: "Escolha arquivos no seletor do sistema ou arraste-os até a área de envio e acompanhe o progresso de cada arquivo."
profile: reference
---

# Envio de arquivos

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

O usuário pode escolher um ou mais arquivos no seletor do sistema ou arrastá-los para a área de envio. O componente lista os arquivos e mostra o progresso de cada um. A aplicação envia os arquivos em uma requisição própria.

## Exemplo

:::example {id="components/file-upload/overview" label="Área de envio de imagens" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## Marcação

Dentro de `sf-file-upload`, coloque o ícone `sf-featured-icon` e `sf-file-upload-bottom`. Em `sf-file-upload-bottom`, insira `sf-file-upload-block`, depois `sf-file-upload-block-text` com o link `sf-file-upload-link` e a dica `sf-file-upload-text`. Coloque uma lista `sf-file-upload-files` vazia após a área.

- Use `<div class="sf-file-upload">` com uma classe de tamanho para a área de envio. O script encontra as áreas por `.sf-file-upload`, define `role="button"` e `tabindex="0"` e acrescenta um `<input type="file">` oculto. Acionar a área abre o seletor do sistema.
- A área repassa `accept` e `multiple` (ou `data-accept` e `data-multiple`) ao seletor do sistema. O script verifica `accept` tanto para arquivos escolhidos quanto para arquivos arrastados e rejeita tipos incompatíveis.
- Defina os limites nos atributos da área. `data-max-size` e `data-min-size` indicam os tamanhos máximo e mínimo por arquivo em bytes. `data-max-files` limita a quantidade de arquivos na lista (com `multiple`) e `data-max-total-size` limita o tamanho total em bytes. Se a validação falhar, o script exclui o arquivo da seleção, mostra o motivo abaixo da área em `sf-file-upload-message` (`role="status"`) e dispara `sf-file-upload:reject`. Valide os arquivos também no servidor.
- O texto da área fornece seu nome acessível. Se a área não tiver texto, defina `aria-label`.
- O script preenche a lista `sf-file-upload-files` com itens `sf-upload-progress` que contêm ícone de tipo, nome, tamanho ou status e botões. Forneça os itens em `SF.FileUpload.setItems` (consulte “JavaScript”). Coloque a lista logo após a área ou dentro dela. Se ficar em outro lugar da página, informe o seletor em `data-target`.

## Variantes

### Tamanho

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [Referência das classes](#classes)

Os três tamanhos são `sf-file-upload--size-1/2`, `sf-file-upload--size-1` e `sf-file-upload--size-2`. Os itens da lista herdam o tamanho da área por `sf-upload-progress--size-*`. Use o mesmo tamanho dos demais campos do formulário.

:::example {id="components/file-upload/sizes" label="Tamanhos da área de envio e dos itens da lista"}
:::

### Conteúdo da área de envio

Para a ação principal do formulário, use a área completa, com ícone, link seguido de “ou arraste os arquivos para cá” e uma dica com os tipos aceitos. Em formulários compactos, basta o link `sf-file-upload-link`. A área continua aceitando arquivos arrastados.

:::example {id="components/file-upload/composition" label="Áreas de envio completa e compacta"}
:::

### Um ou vários arquivos

Sem `multiple`, o seletor aceita um arquivo. Se o usuário arrastar vários, a área seleciona o primeiro e exibe abaixo uma mensagem sobre os demais. Com `multiple`, as novas seleções são acrescentadas à lista e os arquivos repetidos são rejeitados. Cancelar o seletor mantém a lista.

:::example {id="components/file-upload/selection" label="Seleção única e múltipla"}
:::

## Estados

A aplicação define o estado dos itens da lista em `state` (consulte “JavaScript”). O atributo nativo `disabled` ou uma classe controla o estado da área. O componente trata a passagem do ponteiro automaticamente.

### Selecionado

`sf-upload-progress--ready` • [Referência das classes](#classes)

Um arquivo recém-selecionado mostra nome, tamanho e botão de remoção, sem barra de progresso. Ele permanece assim até a aplicação iniciar o envio e definir `process`.

:::example {id="components/file-upload/state-ready" label="Arquivo selecionado"}
:::

### Enviando

`sf-upload-progress--process` • [Referência das classes](#classes)

`sf-upload-progress--process` indica um envio em andamento. A barra de progresso aparece abaixo do nome, com um botão de remoção à direita.

:::example {id="components/file-upload/state-process" label="Arquivo em envio"}
:::

### Enviado

`sf-upload-progress--done` • [Referência das classes](#classes)

`sf-upload-progress--done` indica envio concluído. Abaixo do nome aparecem a informação “84 KB · enviado”, uma marca na cor de sucesso e um botão de remoção. A barra de progresso desaparece. Chegar a 100% não confirma o sucesso: a aplicação define `done` ao receber a resposta do servidor.

:::example {id="components/file-upload/state-done" label="Arquivo enviado"}
:::

### Erro

`sf-upload-progress--error` • [Referência das classes](#classes)

`sf-upload-progress--error` indica falha no envio. Um ícone de erro substitui o ícone do tipo de arquivo. Abaixo do nome aparecem “Falha no envio” e o motivo. O item também exibe um botão de remoção e um botão `sf-upload-progress-repeat` para tentar novamente. Informe o motivo em `errorMessage` e o rótulo do botão em `retryText` (por padrão, “Tentar novamente”).

:::example {id="components/file-upload/state-error" label="Erro de envio"}
:::

### Desabilitado

O atributo `disabled` ou a classe `disabled` reduz o destaque da área e impede selecionar ou arrastar arquivos. O script retira a área da ordem de foco e desabilita os botões da lista. A aplicação mantém os arquivos já selecionados.

:::example {id="components/file-upload/state-disabled" label="Área de envio desabilitada"}
:::

### Foco

Ao navegar até a área com Tab, `:focus-visible` exibe o contorno de foco. O exemplo aplica a classe `focus-visible` à área.

:::example {id="components/file-upload/state-focus" label="Área de envio em foco"}
:::

## Acessibilidade

- A área funciona como um botão. Enter e a barra de espaço abrem o seletor do sistema. Descreva a ação no texto da área ou forneça `aria-label` se ela não tiver texto.
- Arrastar e soltar complementa o seletor de arquivos. Todas as ações continuam disponíveis por meio do seletor.
- Sem nomes personalizados, o nome do botão de remoção contém “Remover” e o nome do arquivo. O nome da barra de progresso também inclui o arquivo. Assim, quem usa leitor de tela consegue distinguir os itens.
- Informe os tipos e tamanhos aceitos na dica da área. Descreva o resultado da validação em texto no item da lista.
- Como nos exemplos, você pode anunciar a seleção ou o erro em uma região com `aria-live="polite"`.

## JavaScript

Ao selecionar um arquivo ou agir sobre ele, o componente dispara na área eventos que se propagam.

| Evento | Quando é disparado | `detail` |
| :--- | :--- | :--- |
| `sf-file-upload:select` | Arquivos selecionados ou soltos na área. | `files` contém os itens da lista, `source` pode ser `input` ou `drop` e `multiple` indica se a seleção múltipla está habilitada. |
| `sf-file-upload:file-add` | Uma vez para cada arquivo selecionado. | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | O usuário acionou o botão de remoção. | `item`, `index`, `items` |
| `sf-file-upload:retry` | O usuário acionou o botão para tentar novamente. | `item`, `index`, `items` |
| `sf-file-upload:file-error` | Um item passou para `error`. | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | Um item passou para `done`. | `item`, `index`, `items` |
| `sf-file-upload:complete` | Todos os itens estão em `done`. | `items` |
| `sf-file-upload:reject` | Um arquivo foi excluído por falha na validação. | `files` contém os objetos `File` rejeitados. `rejected` contém um registro por arquivo, com `file`, `name`, `reason` (um dos valores `type`, `empty`, `size`, `min-size`, `count`, `total` ou `duplicate`) e `message` com a mensagem exibida abaixo da área. O evento também inclui `accept` e `source`. |

Cada item tem `name`, `fileSize` (tamanho em texto), `progress` (0 a 100), `state` (`ready`, `process`, `done` ou `error`), `errorMessage` (motivo do erro na segunda linha), `retryText` (rótulo para tentar novamente) e `file` (o `File` selecionado). Remover um item o retira da lista. Tentar novamente o devolve ao estado `process` com progresso zero. Cabe à aplicação cancelar ou repetir a requisição.

Defina `state` e `progress` para cada item. Na ausência deles, a marcação exibe o item como enviado (`done`, progresso 100), mas os eventos o tratam como envio em andamento (`process`) e nunca produzem `sf-file-upload:file-complete`. Valores de progresso fora de 0 a 100 são limitados a esse intervalo. Valores não numéricos equivalem a zero.

:::example {id="components/file-upload/actions" label="Remoção"}
:::

Use `SF.FileUpload` para gerenciar a lista. Passe a área ou um de seus filhos como `target`.

| Função | Comportamento |
| :--- | :--- |
| `SF.FileUpload.getItems(target)` | Retorna os itens da lista. |
| `SF.FileUpload.setItems(target, items)` | Substitui os itens e redesenha a lista. |
| `SF.FileUpload.removeItem(target, index)` | Remove um item e dispara `sf-file-upload:remove`. |
| `SF.FileUpload.clear(target)` | Limpa a lista. |

O componente limpa o campo de arquivo oculto após a seleção. Por isso, os arquivos não entram no `FormData` nativo nem no envio padrão do formulário. A aplicação lê cada `File` na propriedade `file` do item por meio de `detail` nos eventos `sf-file-upload:select` e `sf-file-upload:file-add` ou por `SF.FileUpload.getItems(target)`. A própria aplicação envia os arquivos e atualiza os itens com `setItems`.

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: 'O servidor não respondeu'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## Classes

**`sf-file-upload`**

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-file-upload` |
| Partes | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| Tamanhos | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-upload-progress` |
| Partes | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| Modificadores | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| Tamanhos | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-file-upload` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-file-upload-background-color` | Fundo da área em repouso. O fundo muda sob o ponteiro, com foco, durante o arraste de arquivos ou quando a área está desabilitada. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | Borda da área em repouso. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | Raio dos cantos da área. Valores definidos para cantos individuais têm prioridade. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | Cor do texto que abre o seletor de arquivos. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | Cor do texto após o link. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | Fundo da área enquanto o usuário arrasta arquivos sobre ela. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | Borda da área enquanto o usuário arrasta arquivos sobre ela. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-file-upload`, `.sf-upload-progress`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1`: `var(--sf-space-1/3)` | `gap` |
| `--sf-file-upload--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1`: `var(--sf-space-3)` | `padding-inline-start` |
| `--sf-file-upload--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1`: `var(--sf-space-1)` | `padding-top` |
| `--sf-file-upload-block--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-block`: `transparent` | `background-color` |
| `--sf-file-upload-block--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-block`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-block-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-file-upload-block-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-block-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-block-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-block-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-block-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1 .sf-file-upload-block-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-bottom--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-bottom`: `transparent` | `background-color` |
| `--sf-file-upload-bottom--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-bottom`: `var(--sf-space-1/4)` | `gap` |
| `--sf-file-upload-label--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload-label--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-file-upload-label--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload-label--size-1/3`: `var(--sf-text-height-1/3)` | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-link`: `var(--sf-file-upload-link-color, var(--sf-primary))` | `color` |
| `--sf-file-upload-link--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-link--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-link--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-link`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-file-upload-link--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1 .sf-file-upload-link`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-file-upload-link--margin-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-link`: `var(--sf-text--margin)` | `margin-bottom` |
| `--sf-file-upload-message--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload-message`: `var(--sf-error)` | `color` |
| `--sf-file-upload-message--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload-message`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-file-upload-message--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload-message`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-file-upload-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-file-upload-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-file-upload-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-file-upload-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload .sf-file-upload-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-file-upload-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-file-upload--size-1 .sf-file-upload-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--size-1`: `var(--sf-space-1/2)` | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-content`: `transparent` | `background-color` |
| `--sf-upload-progress-content--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--size-1 .sf-upload-progress-content`: `var(--sf-space-1/4)` | `gap` |
| `--sf-upload-progress-left--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-left`: `transparent` | `background-color` |
| `--sf-upload-progress-name--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-name--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-name--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-upload-progress-name--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-name`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-upload-progress-name--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--size-1 .sf-upload-progress-name`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-upload-progress-repeat--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-on-surface)` | `color` |
| `--sf-upload-progress-repeat--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-repeat--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--error .sf-upload-progress-repeat`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-repeat--inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-repeat`: `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))` | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`: `var(--sf-ui-1--space-x)` | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-repeat`: `var(--sf-radius--ui)` | `border-radius` |
| `--sf-upload-progress-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress--ready .sf-upload-progress-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-upload-progress-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-upload-progress-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-upload-progress-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-upload-progress-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-upload-progress-top--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress .sf-upload-progress-top`: `transparent` | `background-color` |
| `--sf-upload-progress-top--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`: `var(--sf-space-1/3)` | `gap` |

## Veja também

- [Barra de progresso](/pt-br/components/feedback/progress-bar/)
- [Componente inteligente de envio de arquivos](/pt-br/smart/forms/file-upload/)
