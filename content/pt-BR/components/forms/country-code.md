---
title: "Telefone com DDI"
description: "Digite um telefone com código internacional, bandeira e máscara do país selecionado."
profile: reference
---

# Telefone com DDI

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

O campo aceita um telefone com o código internacional de discagem (DDI). A bandeira identifica o país, a lista permite alterá-lo e a máscara opcional formata o número. Se o formulário aceitar números de apenas um país conhecido, basta um [campo de texto](/pt-br/components/forms/inputs/) com máscara.

## Exemplo

:::example {id="components/country-code/overview" label="Número de telefone com seleção de país"}
:::

## Marcação

Dentro de `label.sf-country-code`, coloque o rótulo `sf-country-code-label`, a moldura `sf-country-code-field` com o seletor de país `sf-country-code-left` e o campo `<input type="tel">`. Use `sf-country-code-hint` para a dica.

- Use `<label class="sf-country-code">` com uma classe de tamanho e os utilitários `flex flex-col`. Coloque os atributos de configuração `data-*` nesse contêiner. O script localiza os campos por `.sf-country-code`.
- Para o seletor de país, use `sf-country-code-left` com `sf-country-code-flag-icon` vazio e a seta `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>`. O script desenha a bandeira e atribui ao seletor o papel `button` e um nome acessível.
- O campo nativo `<input type="tel">` contém o telefone com DDI e recebe `name` e `required`. Ele participa de `FormData`, da validação e da redefinição do formulário. O script mantém o DDI durante a digitação.
- O script monta `sf-country-code-list` a partir de um catálogo de 243 países. Os nomes seguem o idioma de `data-locale` ou o idioma da página.
- Defina o país inicial em `data-iso2` com um código ISO 3166-1, como `RU`. Em `data-max-items`, informe quantos países do catálogo devem aparecer.

## Variantes

### Seleção de país

`sf-country-code--fixed-dial-code` • [Referência das classes](#classes)

Com `data-multi-country="true"` (padrão), clicar na bandeira abre a lista. Para fixar o país, use `data-multi-country="false"` e defina-o por `data-iso2` ou `data-dial-code`. O script remove a seta, acrescenta `sf-country-code--fixed-dial-code` ao contêiner e desativa a interação com a bandeira. Use esse modo se o formulário aceitar números de um único país.

:::example {id="components/country-code/modes" label="Seleção de país"}
:::

Se o código digitado não corresponder a um país, o script acrescenta `sf-country-code--unknown` ao contêiner. Uma moldura vazia substitui a bandeira, e o botão informa que o código é desconhecido.

### Tamanho

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` • [Referência das classes](#classes)

Os cinco tamanhos, de `sf-country-code--size-1/3` a `sf-country-code--size-3`, correspondem aos dos campos de texto. O campo tem a altura de um botão do mesmo tamanho. Rótulo, moldura, bandeira e lista acompanham a escala.

:::example {id="components/country-code/sizes" label="Tamanhos do campo de telefone"}
:::

### Máscara de entrada

Sem máscara, o número fica como foi digitado. `data-use-mask="true"` aplica a máscara do país selecionado. Ao trocar de país, o campo preserva os dígitos já informados e muda a máscara. `data-mask-style="brackets"` coloca o código da operadora ou da região entre parênteses. Para usar uma única máscara personalizada em todos os países, combine `data-mask-pattern` com `data-use-country-masks="false"`.

:::example {id="components/country-code/masks" label="Campo sem máscara e máscara específica do país"}
:::

### Lista de países personalizada

Para limitar as opções, inclua uma lista no contêiner: `sf-country-code-list` com `sf-country-code-items` e itens `sf-country-code-item`. Cada item recebe `data-iso2`, `data-code` e, opcionalmente, uma máscara `data-mask-pattern`. Seu texto visível é o nome acessível. Na máscara, `0` representa um dígito. Use zeros também para o DDI, como no catálogo. Cada zero recebe o próximo dígito do valor. A lista limita as opções de escolha. Valide no servidor se o país é permitido.

:::example {id="components/country-code/countries" label="Lista com dois países"}
:::

## Estados

O campo nativo controla o foco e o estado desabilitado. A classe `error` no contêiner indica erro. O script acrescenta `open` quando a lista é aberta. O componente trata a passagem do ponteiro automaticamente.

### Lista aberta

Para abrir a lista, clique na bandeira ou pressione Enter, a barra de espaço ou uma seta no botão de país. O contêiner recebe `open`. A lista fecha ao selecionar um país, pressionar Escape, clicar fora ou mover o foco. No exemplo, o script abre a lista acionando o botão.

:::example {id="components/country-code/state-open" label="Lista aberta de países"}
:::

### Desabilitado

O atributo nativo `disabled` reduz o destaque da moldura, da bandeira e do texto. O script acrescenta `disabled` ao contêiner e desabilita o botão de país.

:::example {id="components/country-code/state-disabled" label="Campo desabilitado"}
:::

### Erro

A classe `error` no contêiner aplica a cor de erro à moldura e à linha `sf-country-code-hint` abaixo dela. A dica passa a explicar o erro. Associe-a ao campo com `aria-describedby` e defina `aria-invalid="true"` no campo.

:::example {id="components/country-code/state-error" label="Número inválido"}
:::

### Foco

Ao clicar no campo ou acessá-lo com Tab, aparece uma borda interna de 2 px na cor de foco, como nos campos de texto. O botão de país e os itens da lista têm indicadores próprios de foco pelo teclado. Experimente clicar no campo ou usar Tab.

:::example {id="components/country-code/state-focus" label="Campo em foco"}
:::

## Acessibilidade

- O seletor usa `role="button"`, `aria-haspopup="listbox"` e `aria-expanded`. Seu nome acessível informa o país selecionado, por exemplo, “País: Canadá”. A lista usa `role="listbox"`, e cada item usa `role="option"` com `aria-selected`.
- Use as setas, Home e End para mover o foco pela lista. Digite letras para buscar um país pelo nome. Enter ou a barra de espaço confirma a seleção. Escape fecha a lista e devolve o foco ao botão.
- Dê ao campo um rótulo visível. O script associa o rótulo e a dica ao campo.
- Se um campo obrigatório contiver apenas o DDI, o script mantém uma mensagem de validação até que haja dígitos depois do código.
- O asterisco e a seta ficam ocultos para tecnologias assistivas.

## JavaScript

Selecionar um país altera o valor do campo e dispara nele os eventos `input` e `change`, que se propagam. Redefinir o formulário restaura o número e o país iniciais e fecha a lista sem disparar outros eventos.

:::example {id="components/country-code/form" label="Em um formulário" preview=sandbox log="input change" log_console=true log_open=false}
:::

Use `SF.CountryCode.setState(target, state)` para atualizar o campo. Passe o contêiner ou um elemento filho como `target`. O estado aceita `value`, `disabled` e `open`, além de `iso2` ou `dialCode` para selecionar um país. Alterar `value` ou o país dispara `input` e `change`.

:::example {id="components/country-code/set-state" label="Definir o país por código" preview=sandbox log="change" log_open=true}
:::

O componente registra a classe `CountryCode`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('CountryCode', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: 'Telefone', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

Os parâmetros incluem `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` ou `brackets`), `showCode`, `maxItems`, `countries` (lista personalizada com `iso2`, `dialCode`, `maskPattern` e `label`) e `flagBase`. A classe usa `Label` como rótulo padrão e um exemplo de número formatado para +7. Defina explicitamente o rótulo e o exemplo.

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-country-code` |
| Partes | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| Modificadores | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| Tamanhos | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-country-code` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-country-code-background-color` | Preenchimento do campo em repouso. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | Borda do campo em repouso. A borda muda sob o ponteiro, com foco, com erro ou quando o campo está desabilitado. | `var(--sf-outline)` |
| `--sf-country-code-radius` | Raio dos cantos do campo. | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | Cor do número de telefone em repouso. O campo desabilitado usa uma cor própria. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | Fundo da lista de países aberta. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-country-code`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-flag`: `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-flag-icon`: `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`: `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-hint`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-hint`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-hint`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field input`: `transparent` | `background-color` |
| `--sf-country-code-input--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code input`: `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 input`: `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-item`: `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-item`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-label`: `transparent` | `background-color` |
| `--sf-country-code-label--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-left`: `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.open .sf-country-code-list`: `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.open .sf-country-code-list`: `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-required`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-text`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code .sf-country-code-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Veja também

- [Campos de texto](/pt-br/components/forms/inputs/)
- [Bandeira](/pt-br/components/content/flag/)
- [Componente inteligente de DDI](/pt-br/smart/forms/country-code/)
