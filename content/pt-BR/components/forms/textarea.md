---
title: "Área de texto"
description: "Digite um comentário, uma descrição ou outro texto com várias linhas."
profile: reference
---

# Área de texto

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

A área de texto recebe comentários, descrições e outros textos livres com quebras de linha. Para um valor curto em uma linha, use um [campo de texto](/pt-br/components/forms/inputs/).

## Exemplo

:::example {id="components/textarea/overview" label="Campo de comentários com uma dica"}
:::

## Marcação

Dentro de `label.sf-textarea`, coloque o rótulo `sf-textarea-label`, o elemento nativo `<textarea>` e a dica `sf-textarea-hint-text-wrap`.

- Use `<label class="sf-textarea">` com uma classe de tamanho, uma de aparência (`sf-textarea--bordered` ou `sf-textarea--filled`) e os utilitários `flex flex-col`. O script localiza os campos por `label.sf-textarea`.
- Coloque `sf-textarea-text` dentro de `sf-textarea-label` para compor o rótulo. O script o associa ao campo com `aria-labelledby`, vincula a dica por `aria-describedby` e atribui um `id` ao campo caso ele ainda não tenha um.
- O elemento nativo `<textarea>` contém o valor e recebe `name`, `rows`, `maxlength`, `minlength`, `placeholder`, `autocomplete`, `inputmode`, `spellcheck` e `wrap`. O navegador valida e envia o conteúdo sem código adicional. Defina o número de linhas visíveis com `rows`.
- A dica é opcional. Mantenha um rótulo separado porque o placeholder desaparece durante a digitação.

## Variantes

### Aparência

`sf-textarea--bordered`, `sf-textarea--filled` • [Referência das classes](#classes)

Use `sf-textarea--bordered` para uma borda fina sobre o fundo da página ou `sf-textarea--filled` para um fundo tonal em formulários densos dentro de cartões. Com foco, o campo preenchido usa o mesmo fundo do campo com borda. Os dois se comportam da mesma maneira nos demais estados. Use a mesma aparência em todo o formulário.

:::example {id="components/textarea/variants" label="Campos com borda e com preenchimento"}
:::

### Sem borda

`sf-textarea--flush` • [Referência das classes](#classes)

Use `sf-textarea--flush` dentro de um controle composto, como um editor de mensagens, quando o contêiner externo já fornecer borda, fundo, sombra e indicador de foco. O campo fica sem borda, fundo, sombra, arredondamento, espaçamento interno lateral, alça de redimensionamento ou contorno de foco próprio, inclusive sob o ponteiro ou ao ser pressionado. O espaçamento vertical equivale ao do campo com borda, incluindo a largura da borda. O texto se alinha aos campos e botões do mesmo tamanho. Com uma linha, a altura também coincide. A altura automática (`data-auto-grow`, `data-min-rows`, `data-max-rows`) funciona como nas demais aparências.

Indique o foco no controle composto usando um contorno com `:has(:focus-visible)`, como no exemplo. O campo não desenha seu próprio indicador. Dê a ele um nome acessível por meio de um rótulo visível ou `aria-label`. O contêiner controla o espaçamento ao redor do texto. `--sf-textarea-padding-block` e `--sf-textarea-padding-inline` ainda ajustam o espaçamento interno do campo.

:::example {id="components/textarea/flush" label="Sem borda"}
:::

### Tamanho

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` • [Referência das classes](#classes)

Os cinco tamanhos, `sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2` e `sf-textarea--size-3`, correspondem aos dos campos de texto e botões. Com uma linha, a área de texto tem a mesma altura de um campo de texto do mesmo tamanho: 28, 32, 40, 48 ou 56 px no desktop. Rótulo, texto, dica e espaçamento interno acompanham a escala. Use o mesmo tamanho dos demais controles do formulário.

Em celulares com tela sensível ao toque, o texto do campo tem no mínimo 16 px para evitar que o Safari no iOS amplie a página ao receber foco. A altura da linha e a do campo continuam seguindo o tamanho configurado. A regra vale para todos os campos do Framework e para os elementos `input`, `textarea` e `select` da página.

:::example {id="components/textarea/sizes" label="Tamanhos da área de texto"}
:::

### Largura

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` • [Referência das classes](#classes)

Escolha a largura pelo valor esperado: `short` para 20 caracteres (data, número ou código), `medium` para 28 (nome ou telefone) e `long` para 44 (caminho, e-mail ou endereço). Aplique a classe à raiz (`.sf-textarea`). O campo respeita esse limite e a largura do contêiner. Com texto de 16 px, as larguras são 160, 224 e 352 px. Na densidade compacta e em celulares, são 140, 196 e 308 px. Sem a classe, o campo ocupa toda a largura disponível. O componente inteligente `sf-input-textarea` aplica a mesma classe por `width="short | medium | long"` desde a primeira renderização.

:::example {id="components/textarea/width" label="Largura da área de texto"}
:::

### Composição

Inclua um rótulo. O asterisco `sf-textarea-required` marca visualmente um campo obrigatório e fica oculto para tecnologias assistivas. Defina `required` em `<textarea>` para comunicar a obrigatoriedade. Se houver asterisco no rótulo, o script define `required` automaticamente. Use `sf-textarea-hint-text-wrap` para uma dica sempre visível abaixo do campo.

:::example {id="components/textarea/composition" label="Composição"}
:::

### Redimensionamento

`sf-textarea--resize` • [Referência das classes](#classes)

Por padrão, o campo não exibe alça de redimensionamento. Em formulários, cresce com o texto (consulte “Altura automática”). Use `sf-textarea--resize` somente se um campo de altura fixa precisar de ajuste vertical manual. Em telas sensíveis ao toque, a alça nunca aparece porque o alvo no canto é pequeno demais para o dedo.

:::example {id="components/textarea/resize" label="Modos de redimensionamento"}
:::

### Altura automática

`sf-textarea--auto-grow` • [Referência das classes](#classes)

Defina `data-auto-grow` em `<textarea>` ou aplique a classe `sf-textarea--auto-grow` à raiz para ajustar a altura ao texto. Use `data-min-rows` (padrão 1) e `data-max-rows` (sem máximo por padrão) para limitar o número de linhas. Ao atingir o máximo, o campo passa a ter rolagem interna. Ao remover texto, ele encolhe. Uma linha tem a altura de um campo de texto do mesmo tamanho. Cada linha adicional acrescenta uma altura de linha. O ajuste manual fica indisponível e `Enter` insere uma quebra. No script, use `autoGrow`, `minRows` e `maxRows`.

:::example {id="components/textarea/auto-grow" label="Altura automática"}
:::

### Contagem de caracteres

`sf-textarea--over` • [Referência das classes](#classes)

Coloque o contador no fim da linha abaixo do campo. Use `sf-textarea-message` para a linha, `sf-textarea-hint-text-wrap` para a dica e `sf-textarea-count` para a contagem em algarismos tabulares. Oculte o contador visual dos leitores de tela. Logo após o contêiner, informe a contagem em um `sf-textarea-count-said` invisível com `aria-live="polite"`. Quando o texto ultrapassar o limite, aplique ao contêiner `sf-textarea--over` para colorir o contador e `error` para destacar a borda. O campo inteligente mostra o contador a partir de 80% do limite e aplica as duas classes ao ultrapassá-lo.

:::example {id="components/textarea/counter" label="Contagem de caracteres"}
:::

### Código

`sf-textarea--code` • [Referência das classes](#classes)

`sf-textarea--code` exibe o texto em fonte monoespaçada, sem quebra automática. Linhas longas têm rolagem horizontal. Para desativar a verificação ortográfica, aplique a `<textarea>` o atributo `spellcheck="false"`.

:::example {id="components/textarea/code" label="Campo de código"}
:::

### Máscara de entrada

Use máscara apenas para um formato específico de várias linhas. Para ativá-la, defina `data-mask="true"` e `data-mask-pattern` em `<textarea>`. No padrão, `0` representa um dígito. A máscara insere os demais caracteres, inclusive a quebra de linha `&#10;`. Deixe textos livres sem máscara.

:::example {id="components/textarea/mask" label="Campo com máscara de duas linhas"}
:::

## Estados

Os atributos nativos de `<textarea>` controlam os estados do campo. Apenas o erro exige uma classe no contêiner. O componente trata a passagem do ponteiro automaticamente.

### Desabilitado

O atributo nativo `disabled` reduz o destaque do campo e do texto. O campo deixa de receber foco e seu valor é omitido no envio.

:::example {id="components/textarea/state-disabled" label="Campo desabilitado nas duas variantes"}
:::

### Somente leitura

O atributo nativo `readonly` permite focar o campo, selecionar e copiar o texto. O valor é enviado com o formulário. Nas duas aparências, o fundo é removido e a borda fica mais clara (`--sf-outline-variant`). Passar o ponteiro não muda a aparência.

:::example {id="components/textarea/state-readonly" label="Somente leitura"}
:::

### Erro

Defina `error` no contêiner e em `<textarea>` para aplicar a cor de erro à borda e à dica. Escreva a mensagem na dica com `data-field-message="error"`. O script define `aria-invalid="true"` no campo e associa a mensagem por `aria-errormessage`.

:::example {id="components/textarea/state-error" label="Campo com erro nas duas variantes"}
:::

### Foco

Ao clicar no campo ou acessá-lo com Tab, aparece uma borda interna de 2 px na cor de foco. O campo preenchido em foco usa o mesmo fundo do campo com borda. Experimente clicar no campo ou usar Tab.

:::example {id="components/textarea/state-focus" label="Campo em foco"}
:::

## Acessibilidade

- Inclua um rótulo visível e deixe que o script o associe ao campo. Sem rótulo visível, defina `aria-label` em `<textarea>`.
- O script associa dicas e mensagens de erro ao campo por `aria-describedby`. Explique na mensagem como corrigir o valor.
- Indique o limite de caracteres na dica. Com apenas `maxlength`, o navegador corta silenciosamente a entrada.
- Descreva os erros em texto para que o usuário possa identificá-los independentemente da cor. No modo de cores forçadas, o contorno de foco usa uma cor do sistema.
- Enter insere uma quebra de linha sem enviar o formulário.

## JavaScript

`SF.Textarea.setState(target, state)` altera o estado do campo. Passe o contêiner ou um de seus filhos como `target`. O estado aceita `value`, `disabled`, `error` (ou `invalid`) e `errorMessage`. O script escreve o erro na dica e cria uma se necessário. Uma string vazia limpa a mensagem. Cabe à aplicação restaurar a dica original. Quando `value` muda, o campo recebe o evento `input`.

No exemplo, a página verifica o tamanho do comentário no envio e remove o erro assim que o texto atinge o mínimo.

:::example {id="components/textarea/set-state" label="Definir um erro por código" preview=sandbox}
:::

A função retorna `false` se o contêiner não contiver `<textarea>`.

O componente registra a classe `Textarea`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('Textarea', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'Comentário', name: 'comment', required: false, placeholder: '', hint: 'Até 500 caracteres', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

Os parâmetros incluem `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` ou `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (ou `invalid`) com `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap` e `mask` com `maskPattern` ou `maskOptions`. Sem parâmetros, o campo é opcional e não tem rótulo nem placeholder. Defina `label` e forneça `required` e `placeholder` quando necessário.

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-textarea` |
| Partes | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| Modificadores | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| Tamanhos | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-textarea` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-textarea-background-color` | Fundo do campo em repouso. O preenchimento muda sob o ponteiro, com foco, em modo somente leitura, com erro ou quando o campo está desabilitado. | `var(--sf-transparent)`, varia de acordo com a aparência |
| `--sf-textarea-border-color` | Borda do campo em repouso. | `var(--sf-outline)`, varia de acordo com a aparência |
| `--sf-textarea-color` | Cor do texto digitado. O campo desabilitado usa uma cor própria. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | Raio dos cantos do campo. | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | Espaçamento interno antes e depois do texto no eixo da linha. | `calc(var(--sf-space-1) - var(--sf-px))`, varia de acordo com o tamanho |
| `--sf-textarea-padding-block` | Espaçamento interno acima e abaixo do texto. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`, varia de acordo com o tamanho |
| `--sf-textarea-invalid-border-color` | Borda no estado de erro para a variante com borda. | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-textarea`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea`: `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--auto-grow textarea[rows]`: `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-label`: `transparent` | `background-color` |
| `--sf-textarea-label--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-required`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-text`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea .sf-textarea-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea textarea:not(:disabled):not(.disabled):focus`: `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## Veja também

- [Campos de texto](/pt-br/components/forms/inputs/)
- [Componente inteligente da área de texto](/pt-br/smart/forms/textarea/)
