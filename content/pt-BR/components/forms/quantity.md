---
title: "Quantidade"
description: "Digite um número ou ajuste o valor pelos botões com o incremento configurado."
profile: reference
---

# Quantidade

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

O campo de quantidade permite digitar um número ou ajustá-lo com os botões de menos e mais. Use-o para quantidades com limites, como itens, lugares ou participantes. Para texto livre, use um [campo de texto](/pt-br/components/forms/inputs/). Para um número com unidade e sem botões, use `sf-quantity--steppers-none`, com a linha `sf-quantity-row` e `sf-quantity-unit` após o número. O [campo de quantidade inteligente](/pt-br/smart/forms/quantity/) gera essa variante com `steppers="none"`. No modo `removable` para linhas do carrinho, o botão de menos vira uma lixeira no limite inferior e a página oferece a ação Desfazer.

## Exemplo

:::example {id="components/quantity/overview" label="Campo de quantidade de lugares" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

Dentro de `label.sf-quantity`, coloque o rótulo `sf-quantity-label` e o elemento `sf-quantity-wrap` com o botão de diminuir, o campo nativo `<input>` e o botão de aumentar.

- Use `<label class="sf-quantity">` com uma classe de tamanho e os utilitários `flex flex-col`. O script localiza os campos por `.sf-quantity`.
- Coloque `sf-quantity-text` dentro de `sf-quantity-label` para formar o rótulo. O asterisco `sf-quantity-required` indica um campo obrigatório. O script associa o rótulo ao campo por `aria-labelledby`.
- Entre os dois botões `sf-quantity-count`, o primeiro diminui o valor e o segundo o aumenta. Use botões de ícone neutros e discretos: `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant` com `type="button"` e um `aria-label` próprio para cada botão. O fundo só aparece sob o ponteiro. `sf-quantity` dimensiona os botões um nível abaixo do campo, independentemente da classe de tamanho na marcação.
- `<input type="text">` com `inputmode="numeric"` ou `"decimal"` contém o valor e `name`. Defina os limites e o incremento com `min`, `max` e `step`. O tipo `text` permite exibir o número no formato local da página.

## Variantes

### Tamanho

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` • [Referência das classes](#classes)

Os cinco tamanhos têm a mesma altura dos campos de texto: 28, 32, 40, 48 e 56 px no desktop. Rótulo, campo e botões acompanham a escala.

:::example {id="components/quantity/sizes" label="Tamanhos dos campos de quantidade"}
:::

### Largura

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Referência das classes](#classes)

Escolha a largura pelo valor esperado: `short` para 20 caracteres (data, número ou código), `medium` para 28 (nome ou telefone) e `long` para 44 (caminho, e-mail ou endereço). Aplique a classe à raiz (`.sf-quantity`). O campo respeita esse limite e a largura do contêiner. Com texto de 16 px, as larguras são 160, 224 e 352 px. Na densidade compacta e em celulares, são 140, 196 e 308 px. Sem a classe, o campo ocupa toda a largura disponível. O componente inteligente `sf-input-quantity` aplica a mesma classe por `width="short | medium | long"` desde a primeira renderização.

:::example {id="components/quantity/width" label="Largura do campo de quantidade"}
:::

### Aparência

`sf-quantity--filled` • [Referência das classes](#classes)

O campo padrão tem borda fina. Para formulários densos e painéis, `sf-quantity--filled` usa fundo tonal e uma linha inferior, como `sf-input--filled`. Sob o ponteiro, o fundo escurece um tom. Durante a digitação, aparece a borda normal. Os estados de erro e desabilitado têm preenchimentos próprios. Mantenha a mesma aparência em todo o formulário.

:::example {id="components/quantity/variants" label="Campos com borda e com preenchimento"}
:::

### Limites e passo

Defina `min`, `max` e `step` no campo para configurar os limites e o passo dos botões. Cada botão fica desabilitado quando o valor atinge seu limite. Ao sair do campo, um valor digitado fora do intervalo é ajustado ao limite, sem arredondamento para o passo. Um campo vazio permanece vazio. Por padrão, `step` determina o número de casas decimais.

:::example {id="components/quantity/bounds" label="Passos inteiros e fracionados"}
:::

### Formato do número

O campo formata o número conforme a localidade da página. Para escolher outra, defina `data-locale` no formato `Intl.NumberFormat`. Use `data-precision` para as casas decimais e `data-grouping="false"` para desativar o agrupamento de dígitos.

:::example {id="components/quantity/formatting" label="Formatos numéricos russo e inglês"}
:::

### Modo de entrada

Por padrão, o campo remove caracteres que não formam um número. `data-input-mode="strict"` impede digitar ou colar caracteres inválidos. `data-allow-negative="true"` permite o sinal de menos. `data-allow-decimal="true"` permite a parte fracionária. Se esse atributo for omitido, o campo aceita frações quando a precisão for maior que zero. `data-mask="true"` ativa a máscara numérica do Framework, que mantém o valor entre `min` e `max`, com as casas decimais configuradas e sem agrupar os dígitos.

:::example {id="components/quantity/input-modes" label="Entrada estrita e máscara numérica"}
:::

## Estados

Os atributos nativos do campo controlam os estados. Apenas o erro exige uma classe no contêiner. O script habilita ou desabilita cada botão conforme o estado e o valor do campo. O componente trata a passagem do ponteiro automaticamente.

### Nos limites

Ao atingir `min`, o botão de diminuir fica desabilitado. Ao atingir `max`, o botão de aumentar fica desabilitado.

:::example {id="components/quantity/state-boundary" label="Nos limites"}
:::

### Somente leitura

O atributo nativo `readonly` permite focar o campo e copiar o valor, mas desabilita os dois botões.

:::example {id="components/quantity/state-readonly" label="Campo somente leitura"}
:::

### Desabilitado

O atributo nativo `disabled` reduz o destaque do campo inteiro e desabilita os dois botões. O valor é omitido no envio do formulário.

:::example {id="components/quantity/state-disabled" label="Campo desabilitado"}
:::

### Erro

A classe `error` no contêiner destaca a borda do campo na cor de erro. Os botões de menos e mais mantêm suas cores. Abaixo do campo, coloque a mensagem em `sf-quantity-hint-text-wrap` com `data-field-message="error"`. Essa linha também recebe a cor de erro. O script marca o campo com `aria-invalid="true"` e associa a mensagem com `aria-describedby` e `aria-errormessage`. Fora do estado de erro, a mesma linha serve como dica permanente.

:::example {id="components/quantity/state-error" label="Campo com erro"}
:::

### Foco

A moldura do campo ou o botão em foco ganha um contorno tanto ao clicar quanto ao navegar com Tab. Experimente clicar no campo ou usar Tab.

:::example {id="components/quantity/state-focus" label="Campo em foco"}
:::

## Acessibilidade

- Inclua um rótulo visível. Dê a cada botão um `aria-label` que explique o que ele altera, como “Diminuir o número de lugares”.
- Os botões e o campo fazem parte da ordem de foco. O usuário pode digitar o valor ou acionar um botão com a barra de espaço ou Enter.
- O leitor de tela anuncia como indisponível o botão que atingiu seu limite. Informe os limites no rótulo ou na dica.
- Descreva os erros em texto para que seja possível identificá-los independentemente da cor. A aplicação também deve validar o valor no servidor.
- No modo de cores forçadas, o contorno de foco usa uma cor do sistema.

## JavaScript

Acionar um botão altera o valor em um passo e dispara no campo um evento `change` que se propaga. A digitação produz os eventos nativos `input` e `change`. Redefinir o formulário restaura o valor inicial do campo, a menos que um manipulador cancele o evento.

:::example {id="components/quantity/reset" label="Restaurar o formulário"}
:::

No exemplo, a página recalcula o total do pedido ao receber `change`.

:::example {id="components/quantity/total" label="Total do pedido por quantidade" preview=sandbox log="change" log_open=false}
:::

O componente registra a classe `Quantity`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('Quantity', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: 'Número de lugares', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: 'Diminuir o número de lugares', incrementLabel: 'Aumentar o número de lugares'},
  });
  document.querySelector('#order').append(field.render());
}));
```

Os parâmetros incluem `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` ou `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon` e `incrementIcon`. Por padrão, o campo é opcional e não tem rótulo. Defina `label` e, quando o valor for obrigatório, `required`. Os botões recebem os nomes “Diminuir o valor” e “Aumentar o valor” no idioma da página. Use `decrementLabel` e `incrementLabel` para especificar o que muda.

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-quantity` |
| Partes | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| Modificadores | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| Tamanhos | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-quantity` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-quantity-background-color` | Fundo do campo em repouso. O estado de erro tem um preenchimento próprio. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | Borda do campo em repouso. A borda muda sob o ponteiro, durante o pressionamento, com erro ou quando o campo está desabilitado. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | Largura da borda em todos os lados do campo. | `var(--sf-px)` |
| `--sf-quantity-radius` | Raio dos cantos do campo. | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | Cor do número. O campo desabilitado usa uma cor própria. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | Espaçamento interno antes do botão de menos e depois do botão de mais. Por padrão, corresponde à folga vertical, mantendo os botões à mesma distância das bordas. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`, varia de acordo com o tamanho |
| `--sf-quantity-padding-block` | Espaçamento interno acima e abaixo do conteúdo. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varia de acordo com o tamanho |
| `--sf-quantity-gap` | Espaço entre os botões e o número no componente baseado em classes. Em sf-input-quantity, o espaço é zero e os botões ficam junto ao número. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | Raio dos cantos dos botões de menos e mais. | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | Borda do campo no estado de erro. | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-quantity`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-quantity--inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1`: `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`: `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap input`: `transparent` | `background-color` |
| `--sf-quantity-input--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity input`: `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-label`: `transparent` | `background-color` |
| `--sf-quantity-label--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-required`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-text`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`: `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## Veja também

- [Campos de texto](/pt-br/components/forms/inputs/)
- [Botões de ícone](/pt-br/components/actions/icon-buttons/)
