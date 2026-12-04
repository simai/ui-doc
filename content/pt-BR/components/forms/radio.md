---
title: "Botões de opção"
description: "Selecione uma entre várias opções mutuamente exclusivas."
profile: reference
---

# Botões de opção

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

Use botões de opção quando todas as alternativas precisam ficar visíveis e o usuário pode selecionar somente uma. Para opções independentes, use [caixas de seleção](/pt-br/components/forms/checkbox/). Para listas longas, use uma lista suspensa.

## Exemplo

:::example {id="components/radio/overview" label="Grupo de botões de opção"}
:::

## Marcação

Dentro de `label.sf-radio-button`, coloque `sf-radio-button-box` com `<input type="radio">` e `sf-radio-button-mark`. Em seguida, inclua `sf-radio-button-container` com o rótulo.

- O contêiner `<label class="sf-radio-button">` com uma classe de tamanho fornece o nome acessível e a área clicável. O script localiza os botões por `label.sf-radio-button`.
- O campo nativo `<input type="radio">` fornece `name`, `value`, `checked` e `disabled`, recebe foco e participa do envio do formulário. Todos os botões do grupo devem compartilhar `name`. Coloque o campo como filho direto de `sf-radio-button-box`: só nessa posição o CSS oculta o controle nativo.
- `sf-radio-button-mark` desenha o ponto do botão selecionado. Esse elemento decorativo recebe `aria-hidden="true"`.
- Coloque o texto em `sf-radio-button-container`. Insira o rótulo `sf-radio-button-text` dentro de `sf-radio-button-top` ou diretamente no contêiner e a descrição em `sf-radio-button-description`.
- O botão baseado em classes ocupa uma linha de texto. O contêiner define o espaçamento entre linhas. Para usar o espaçamento padrão (40 no tamanho `1`, 60 com descrição ou 32 no modo compacto), use o [componente de escolha](/pt-br/smart/forms/input-choice/) `sf-input-choice` com `appearance="list"` ou os botões de opção inteligentes.

## Variantes

### Tamanho

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` • [Referência das classes](#classes)

Os três tamanhos, `sf-radio-button--size-1/2`, `sf-radio-button--size-1` e `sf-radio-button--size-2`, correspondem aos dos campos, caixas de seleção e interruptores. Indicador, rótulo e descrição acompanham a escala. Use o mesmo tamanho dos demais controles do formulário.

:::example {id="components/radio/sizes" label="Tamanhos dos botões de opção"}
:::

### Composição

O rótulo obrigatório dá ao botão um nome acessível. Acrescente a descrição em `sf-radio-button-description`. Para oferecer uma dica, coloque um [botão de ajuda](/pt-br/smart/feedback/help-mark/) (`sf-help-mark`) junto ao rótulo em `sf-radio-button-top`. Esse botão abre a dica sem alterar a seleção. O script associa o rótulo e a descrição ao campo.

:::example {id="components/radio/composition" label="Rótulo, descrição e ícone"}
:::

### Posição do indicador

A ordem das partes em `<label>` define a posição do indicador. Em formulários, ele costuma ficar no início. Para posicioná-lo no fim de uma linha de configurações, coloque `sf-radio-button-container` primeiro e acrescente `content-main-between` ao contêiner.

:::example {id="components/radio/position" label="Posição do indicador"}
:::

## Estados

O campo nativo controla todos os estados. Apenas o erro exige uma classe no contêiner. O script sincroniza `active` e `disabled` no contêiner com o estado do campo. O componente trata a passagem do ponteiro automaticamente.

### Selecionado

O atributo nativo `checked` colore o anel com a cor primária e exibe um ponto. Selecionar um botão desmarca todos os outros que têm o mesmo `name`.

:::example {id="components/radio/state-checked" label="Não selecionado e selecionado"}
:::

### Desabilitado

O atributo nativo `disabled` reduz o destaque do indicador e do texto mesmo quando o botão está selecionado. O botão deixa de receber foco e seu valor é omitido no envio.

:::example {id="components/radio/state-disabled" label="Botões de opção desabilitados"}
:::

### Erro

Aplique `error` ao contêiner para destacar a borda do indicador. Escreva a mensagem de erro na descrição. O script a associa ao campo e define `aria-invalid="true"`.

:::example {id="components/radio/state-error" label="Botão de opção com erro"}
:::

### Foco

Ao navegar até o botão com Tab, `:focus-visible` exibe o contorno de foco no indicador. O exemplo aplica `focus-visible` ao campo para reproduzir o estilo de `:focus-visible`.

:::example {id="components/radio/state-focus" label="Botão de opção em foco"}
:::

## Acessibilidade

- Envolva o grupo em `<fieldset>` e use `<legend>` para apresentar a pergunta comum às alternativas, como no exemplo acima.
- Coloque o rótulo visível e o campo dentro do mesmo `<label>`.
- Tab leva o foco ao botão selecionado do grupo. As setas mudam a seleção dentro dele. Esse é o comportamento nativo do navegador para campos com o mesmo `name`.
- Descreva o erro em texto para que seja possível identificá-lo independentemente da cor.
- O indicador no início da linha acompanha a direção da escrita e muda de lado em layouts da direita para a esquerda. No modo de cores forçadas, usa as cores do sistema.

## JavaScript

`SF.Radio.setState(input, state)` atualiza `checked` e `disabled` no botão nativo e redesenha todo o grupo.

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

A função aceita apenas `<input type="radio">` e retorna `false` para outro elemento. Ela não dispara `change`. O script trata a redefinição do formulário automaticamente.

O componente registra a classe `Radio`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('Radio', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: 'Entregador', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

Os parâmetros incluem `title`, `description`, `help` (nome do ícone da dica), `size` (`1/2`, `1` ou `2`), `name`, `value`, `checked` e `disabled`. Com `type: 'font'`, a classe cria um grupo de cartões a partir de um modelo. Informe a quantidade em `count`, o modelo em `text`, as listas de valores e descrições em `value` e `description` e o número do cartão selecionado em `checked`. O componente aplica `attrs` ao campo e a classe de `attrs.class` ao contêiner.

## Classes

**`sf-radio-button`**

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-radio-button` |
| Partes | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| Tamanhos | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| Função | Classes |
| :--- | :--- |

**`sf-radio-group`**

| Função | Classes |
| :--- | :--- |

**`sf-radio-text`**

| Função | Classes |
| :--- | :--- |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-radio-button` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-radio-button-background-color` | Fundo do anel. O estado de foco tem preenchimento próprio. | `transparent` |
| `--sf-radio-button-border-color` | Cor do anel sem seleção. A cor muda sob o ponteiro ou quando o botão está selecionado, com erro ou desabilitado. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | Espessura do anel. | `var(--sf-px)` |
| `--sf-radio-button-color` | Cor do rótulo em repouso. O botão desabilitado usa uma cor própria. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | Largura e altura do anel. | `var(--sf-text-height-1)`, varia de acordo com o tamanho |
| `--sf-radio-button-gap` | Espaço entre o círculo e o rótulo. Todos os tamanhos usam --sf-space-1/2 no eixo da linha (12 por padrão ou 8 em layouts compactos e celulares). | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | Borda do anel e preenchimento do ponto quando o botão está selecionado. O botão desabilitado usa cores próprias. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | Anel do botão no estado de erro. | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-radio-button`, `.sf-radio-wrap`, `.sf-radio-group`, `.sf-radio-text`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-radio-button--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-wrap--type-font:hover`: `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button--size-1/2`: `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`: `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-box`: `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-container`: `transparent` | `background-color` |
| `--sf-radio-button-description--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`: `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-mark`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-text`: `transparent` | `background-color` |
| `--sf-radio-button-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-text`: `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button .sf-radio-button-top`: `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`: `var(--sf-space-1/4)` | `gap` |

## Veja também

- [Controle segmentado](/pt-br/smart/actions/segmented/) para escolher um estilo tipo ou outras opções curtas usando telhas.
- [Caixa de seleção](/pt-br/components/forms/checkbox/)
- [Interruptor](/pt-br/components/forms/switch/)
- [Componente inteligente do botão de opção](/pt-br/smart/forms/radio/)
