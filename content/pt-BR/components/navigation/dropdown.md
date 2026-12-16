---
title: "Menu suspenso"
description: "Permita escolher um ou mais valores em uma lista suspensa."
profile: reference
---

# Menu suspenso

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.5]{variant=outline scheme=on-surface size=1/2}

O menu suspenso economiza espaço mantendo as opções recolhidas até o usuário escolher um valor. Cada opção tem um rótulo visível e um valor separado, usado pelo código. Para poucas opções que cabem na tela, use [botões de rádio](/pt-br/components/forms/radio/) ou [caixas de seleção](/pt-br/components/forms/checkbox/).

## Exemplo

:::example {id="components/dropdown/overview" label="Escolha de uma cidade"}
:::

## Marcação

O exemplo acima mostra a marcação mínima. A raiz `sf-dropdown` contém um `sf-dropdown-label`, um `sf-dropdown-field` e um `sf-list`.

- Dê ao `sf-dropdown` um tamanho (`sf-dropdown--size-{size}`), variante de campo (`sf-dropdown--outlined` ou `sf-dropdown--filled`), exibição de seleção (`sf-dropdown--text` ou `sf-dropdown--tag`) e `flex flex-col`. O atributo `value` define a seleção inicial como valores de máquina separados por vírgulas.
- Coloque o texto da etiqueta no `sf-dropdown-text` dentro do `sf-dropdown-label`.
- Aplicar `cursor-pointer items-cross-center transition flex relative` para `sf-dropdown-field`. Inclua um `input` do tipo `hidden` com `sf-dropdown-hidden-input` e um `name` para enviar a seleção, um texto `input` com um `placeholder`, e um `sf-icon-button … absolute` comutador com um ícone `keyboard_arrow_down`.
- Nest `sf-list-container-wrap`, `sf-list-container` e `sf-list-item` dentro do `sf-list` nessa ordem. Cada opção tem um valor de máquina no `data-value` e uma etiqueta dentro do `sf-list-item-container`.
- O script conecta o botão à lista, define papéis e estados, exibe a seleção no campo e envia eventos automaticamente.

## Variantes

### Aparência do campo

`sf-dropdown--outlined`, `sf-dropdown--filled` • [referência](#classes)

Use o `sf-dropdown--outlined` para um campo bordado ou o `sf-dropdown--filled` para um preenchimento tonal. O campo usa o raio de controle (`--sf-radius--ui`) e o painel usa o raio de superfície grande (`--sf-radius--surface`). Um campo cheio assume a aparência delineada enquanto aberto ou focado. Coincida com os outros campos no formulário.

:::example {id="components/dropdown/variants" label="Campos com contorno e com preenchimento"}
:::

### Exibição da seleção

`sf-dropdown--text`, `sf-dropdown--tag` • [referência](#classes)

O `sf-dropdown--text` mostra etiquetas selecionadas como texto. O `sf-dropdown--tag` mostra etiquetas separadas. O atributo `multiple` habilita múltipla seleção e está ligado por padrão para o `sf-dropdown--tag`. O campo oculto apresenta os valores como uma cadeia separada por vírgula.

Para remover uma tag, use o botão de fechar ou selecione novamente a opção correspondente. Os rótulos longos são abreviados com reticências. As tags passam para a linha seguinte sem cobrir o botão de abertura.

:::example {id="components/dropdown/tags" label="Rótulos de texto e tags"}
:::

### Tamanho

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` • [referência](#classes)

Os três tamanhos correspondem aos campos de formulário: `sf-dropdown--size-1/2`, `sf-dropdown--size-1` e `sf-dropdown--size-2`. O tamanho altera a altura, o espaçamento interno, o texto, as opções de lista e a comutação. Dê os itens da lista que correspondem à classe `sf-list-item--size-…`. A versão trata `1/3` e `3` como `1/2` e `2` e registra um aviso de console.

:::example {id="components/dropdown/sizes" label="Tamanhos 1/2, 1 e 2"}
:::

### Largura

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [referência](#classes)

Escolha a largura do campo para o valor esperado. Na escala de largura baseada em caracteres, o `short` é de 20 caracteres (data, número, código), o `medium` é 28 (nome, telefone), e o `long` é 44 (caminho, e-mail, endereço). Aplique a classe ao `.sf-dropdown` para limitar o campo a essa largura ou a sua largura do recipiente, o que for mais estreita. Com um tamanho de fonte de 16 px, as larguras são 160, 224 e 352 px. Em densidade compacta e nos telefones são 140, 196 e 308 px. Sem uma classe de largura, o campo preenche o seu recipiente. O componente inteligente `sf-dropdown` emite a mesma classe com o `width="short | medium | long"`, por isso a largura corresponde à primeira pintura.

:::example {id="components/dropdown/width" label="Largura do menu suspenso"}
:::

### Densidade

Em densidade compacta (`data-sf-density="compact"` em uma região ou `<html>`), o campo, as linhas de lista e o texto encolhem por um tamanho. Um campo de tamanho 1 torna-se 32 px de altura em vez de 40 px.

:::example {id="components/dropdown/density" label="Densidades normal e compacta"}
:::

### Opções da lista

Uma opção pode conter texto (`sf-list-item--text`), um ícone (`sf-list-item--icon`), uma caixa de seleção (`sf-list-item--checkbox`), um avatar (`sf-list-item--avatar`) ou um relógio de cores (`sf-list-item--color`). Trate os gráficos aninhados como decorativos. A opção inteira recebe foco e seleção. A opção suspensa fornece o papel da opção, a interação com o teclado e o `aria-selected`.

:::example {id="components/dropdown/options" label="Tipos de opção"}
:::

### Bandeiras nas opções

Coloque [bandeira](/pt-br/components/content/flag/) na posição do ícone de `sf-list-item--icon`. Use `sf-flag sf-flag--rect` com o código do país em `data-country` e com `aria-hidden="true"`. A bandeira selecionada também aparece no campo. Escreva o nome do idioma na própria língua e defina `lang` na opção. Como as bandeiras identificam países, especifique a variante regional no rótulo quando necessário, por exemplo “English (UK)”.

:::example {id="components/dropdown/language" label="Seleção de idioma"}
:::

Para oferecer um seletor de idioma pronto, use o componente inteligente [seletor de idioma](/pt-br/smart/navigation/language/) (`sf-language`). Ele exibe o nome de cada idioma na própria língua, aponta para a URL correspondente e troca o idioma da página. O seletor dispensa bandeiras.

### Pesquisa

O cabeçalho sem borda `sf-list-search` alinha o ícone e o texto da busca com os ícones e rótulos das linhas. Um divisor ocupa toda a largura abaixo do cabeçalho. O cabeçalho permanece fixo durante a rolagem. A busca filtra os itens pelo rótulo visível e preserva os valores usados pelo código. Inclua a busca em listas com dez ou mais linhas. Listas curtas dispensam esse recurso. A mesma orientação vale para `<sf-dropdown>`.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="Pesquisar na lista" placeholder="Pesquisar">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="Lista com busca"}
:::

### Grupos

Inicie um grupo com `sf-list-heading` contendo o texto em `sf-list-heading-container`. Os itens abaixo são lidos em conjunto, sem repetir o nome do grupo a cada opção. O título não recebe foco nem pode ser selecionado.

:::example {id="components/dropdown/groups" label="Opções agrupadas"}
:::

### Ativador personalizado

É possível abrir a lista com outro controle, como um botão de ícone no título do grupo ou um botão de adição na barra de ferramentas. Coloque-o em `sf-dropdown-trigger` em vez de `sf-dropdown-field`. O componente trata a ativação e preserva a aparência do controle escolhido. Com `sf-list--free-width`, a largura da lista independe da largura do controle.

O exemplo também usa uma grade. O `sf-list-container--grid` apresenta seis itens por linha por padrão. Defina a contagem de colunas com o `--sf-list-container--columns` e a altura da grade recorrente com o `--sf-dropdown--grid-height`. Cada item da grade mostra uma imagem e mantém a sua etiqueta como nome de pesquisa e dica de ferramentas do `title`.

:::example {id="components/dropdown/trigger" label="Controle de abertura personalizado"}
:::

### Posição da lista

Uma lista aberta usa a camada superior nativa do Popover, por isso, cortar os contêineres e as janelas modais não o obstruem. Ela abre abaixo do campo, vira acima quando o espaço é limitado, se desloca para dentro nas bordas da viewport e limita a sua altura ao espaço disponível. Defina o `portal="false"` para mantê-lo no fluxo da página.

:::example {id="components/dropdown/portal" label="Posicionamento da lista"}
:::

## Estados

### Selecionado, desativado e obrigatório

O script atribui `selected` e `aria-selected="true"` a opções baseadas no atributo `value` ou na seleção do usuário. Defina o `disabled` na raiz (attributo ou classe) para desativar toda a suspensão, ou use a classe `disabled` em uma única opção. Defina o `required` para um campo obrigatório e estilize o asterisco da etiqueta com o `sf-dropdown-required`. Redefinir o formulário restaura o conjunto de seleção na inicialização.

:::example {id="components/dropdown/states" label="Campo obrigatório"}
:::

### Erro

Aplicar o `error` na raiz para o mesmo estilo de erro que um [campo de texto](/pt-br/components/forms/inputs/). O bordar e a etiqueta tomam a cor do erro. Colocar um `sf-dropdown-message` abaixo do campo, um tamanho de texto menor, sem um ícone. Vincular a mensagem com o `aria-describedby` e definir o `aria-invalid="true"` no campo. O erro permanece visível no hover, no foco e enquanto estiver aberto.

:::example {id="components/dropdown/error" label="Erro de seleção"}
:::

## Acessibilidade

- O rótulo visível `sf-dropdown-label` identifica o campo. O script associa o botão e a lista ao rótulo. Use `placeholder` apenas como sugestão de preenchimento.
- O botão recebe `aria-haspopup="listbox"`, `aria-expanded` e `aria-controls`. A lista recebe `role="listbox"` e `aria-multiselectable`. As opções recebem `role="option"`, `aria-selected` e `aria-disabled`.
- Tab leva o foco ao botão. As setas para baixo e para cima, Enter e a barra de espaço abrem a lista. Com a lista aberta, as setas percorrem as opções, Home e End levam à primeira e à última, e Enter ou a barra de espaço seleciona uma opção. Esc fecha a lista. Tab fecha a lista e avança para o próximo elemento da página.
- Oculte ícones, bandeiras e caixas de seleção dentro das opções usando `aria-hidden="true"`.

## JavaScript

O script carrega automaticamente para cada `.sf-dropdown`, incluindo as instâncias adicionadas mais tarde. Ele pula raízes renderizadas pelo componente inteligente `<sf-dropdown>`.

Na seleção, a raiz envia um evento `change` bubulante. O seu `detail` inclui a opção selecionada `value` e `label`, todos os `values` e `item`, `root` e `multiple`. Remover uma etiqueta com o botão fechar envia o mesmo evento com o `value` e `label` e `item: null` vazios.

:::example {id="components/dropdown/change" label="Cidade e prazo de entrega" preview=sandbox log="change" log_open=true}
:::

## Classes

| Elemento | Classes |
|:---|:---|
| Bloco | `sf-dropdown` |
| Peças | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| Modificadores | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| Tamanhos | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

O componente lê estas variáveis internas e os modificadores definem seus valores. Seus nomes e comportamento podem mudar. Use tokens compartilhados para estiloar um projeto e o modelo para personalizar um componente inteligente em profundidade (ver [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra base (`.sf-dropdown`). Apenas os modificadores configuram variáveis sem valores padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-dropdown--band-edge` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band`: `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band`: `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`: `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`: `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-tag-container`: `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-label`: `transparent` | `background-color` |
| `--sf-dropdown-label--gap` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | Desativar. Definir por modificadores como `.sf-dropdown.error .sf-dropdown-message`: `var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-required`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`: `var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-text`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | Desativar. Definir por modificadores como `.sf-dropdown .sf-dropdown-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | Desativar. Definir por modificadores como `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Veja também

- [Menu de contexto](/pt-br/components/navigation/context-menu/)
- [Componente inteligente desplegável](/pt-br/smart/navigation/dropdown/)
- [Componente inteligente do seletor de idioma](/pt-br/smart/navigation/language/)
