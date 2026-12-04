---
title: "Caixa de seleção"
description: "Marque uma opção independente ou selecione vários valores em uma lista."
profile: reference
---

# Caixa de seleção

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

A caixa de seleção permite marcar uma opção independente ou várias opções de uma lista. Para escolhas mutuamente exclusivas, use [botões de opção](/pt-br/components/forms/radio/). Para aplicar uma configuração imediatamente, use um [interruptor](/pt-br/components/forms/switch/).

## Exemplo

:::example {id="components/checkbox/overview" label="Caixa de seleção com um rótulo"}
:::

## Marcação

Dentro de `label.sf-checkbox`, coloque `sf-checkbox-box` com `<input type="checkbox">` e `sf-icon`. Em seguida, inclua `sf-checkbox-container` com o rótulo.

- O elemento `<label class="sf-checkbox">` fornece o nome acessível e a área clicável. O script identifica as caixas pelo seletor `label.sf-checkbox`.
- O elemento nativo `<input type="checkbox">` fornece `name`, `value`, `checked` e `disabled`, recebe foco e participa do envio do formulário. Coloque-o como filho direto de `sf-checkbox-box` para que o CSS oculte a caixa nativa. Em outra posição, aparece a caixa padrão do navegador.
- O `sf-icon` após o campo exibe a marca. O script insere `check` quando a caixa está marcada e `remove` no estado indeterminado. Sem o ícone, o indicador fica vazio.
- Coloque o texto em `sf-checkbox-container`. Insira o rótulo `sf-checkbox-label` dentro de `sf-checkbox-top` ou diretamente no contêiner e a descrição em `sf-checkbox-description`.

## Variantes

### Tamanho

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` • [Referência das classes](#classes)

Os três tamanhos, `sf-checkbox--size-1/2`, `sf-checkbox--size-1` e `sf-checkbox--size-2`, correspondem aos dos campos, botões de opção e interruptores. Indicador, rótulo e descrição mudam de tamanho juntos. Use o mesmo tamanho dos demais controles do formulário ou dos itens da lista.

:::example {id="components/checkbox/sizes" label="Tamanhos da caixa de seleção"}
:::

### Composição

O rótulo dá um nome acessível à caixa. Use `sf-checkbox-description` para a descrição. Para oferecer uma dica, coloque um [botão de ajuda](/pt-br/smart/feedback/help-mark/) (`sf-help-mark`) junto ao rótulo em `sf-checkbox-top`. Esse botão abre a dica sem marcar ou desmarcar a caixa. Um `sf-icon` isolado não abre a dica. O script associa rótulo e descrição ao campo por meio de `aria-labelledby` e `aria-describedby` e preserva os valores de `id` existentes.

:::example {id="components/checkbox/composition" label="Rótulo, descrição e ícone"}
:::

### Posição do indicador

A ordem das duas partes em `<label>` define a posição do indicador. Em formulários, ele costuma ficar no início da linha. Em listas de configurações, pode ficar no fim, desde que o padrão seja consistente.

:::example {id="components/checkbox/position" label="Posição do indicador"}
:::

## Estados

O campo nativo controla os estados. Apenas o erro exige uma classe no contêiner. O componente já trata os estados de ponteiro e de pressionamento.

### Marcado

O atributo nativo `checked` preenche o indicador com a cor primária e exibe uma marca de seleção.

:::example {id="components/checkbox/state-checked" label="Estados desmarcado e marcado" preview=sandbox}
:::

### Indeterminado

Use o estado indeterminado quando apenas parte das opções do grupo estiver marcada. O indicador exibe um traço. Esse estado não tem atributo HTML nativo nem acrescenta um terceiro valor ao envio. Defina `input.indeterminate = true` ou informe `data-indeterminate` para que o script copie o valor uma vez, na inicialização. Para mudanças posteriores, use JavaScript.

:::example {id="components/checkbox/state-indeterminate" label="Estado indeterminado"}
:::

### Desabilitado

O atributo nativo `disabled` reduz o destaque do indicador e do texto, inclusive no estado indeterminado. A caixa deixa de receber foco e seu valor é omitido no envio do formulário.

:::example {id="components/checkbox/state-disabled" label="Caixas de seleção desabilitadas"}
:::

### Erro

Aplique `error` ao contêiner para destacar a borda do indicador. Escreva a mensagem de erro na descrição. O script a associa ao campo e define `aria-invalid="true"`.

:::example {id="components/checkbox/state-error" label="Caixa de seleção com erro"}
:::

### Foco

Ao navegar com Tab, `:focus-visible` exibe um contorno de foco ao redor do indicador. O exemplo aplica `focus-visible` ao campo para reproduzir o estilo de `:focus-visible`.

:::example {id="components/checkbox/state-focus" label="Caixa de seleção em foco"}
:::

## Acessibilidade

- Coloque o rótulo visível e o campo dentro do mesmo `<label>`.
- Agrupe opções relacionadas em `<fieldset>` e use `<legend>` para apresentar a pergunta e informar que é possível marcar várias opções. Cada caixa envia seu próprio valor.
- Descreva o erro em texto para que seja possível identificá-lo independentemente da cor.
- Só deixe uma opção marcada de antemão quando houver um motivo específico para isso.
- A barra de espaço marca ou desmarca a caixa. O componente indica o foco visualmente.
- No início da linha, o indicador acompanha a direção da escrita e muda de lado em layouts da direita para a esquerda.

:::example {id="components/checkbox/group" label="Grupo de caixas de seleção"}
:::

A caixa baseada em classes ocupa uma linha de texto. Seu contêiner define o espaçamento entre linhas. Para usar o espaçamento padrão (40 no tamanho `1`, 60 com descrição ou 32 no modo compacto), use o [componente de escolha](/pt-br/smart/forms/input-choice/) `sf-input-choice` com `appearance="list"` ou as caixas de seleção inteligentes.

## JavaScript

`SF.Checkbox.setState(input, state)` altera o estado da caixa nativa e redesenha o indicador.

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

A função aceita apenas `<input type="checkbox">` e os campos `checked`, `indeterminate` e `disabled`. Para outro elemento, retorna `false`. Ela não dispara `change`. Após alterar o valor, a aplicação dispara o evento apropriado e atualiza seu modelo de dados.

O componente registra a classe `Checkbox`, que cria a caixa a partir dos parâmetros fornecidos. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Depois do registro, `SF.Loader.ready('Checkbox', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: 'Receber atualizações', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

Os parâmetros incluem `title`, `description`, `help` (nome do ícone da dica), `size` (`1/2`, `1` ou `2`), `name`, `value`, `checked`, `disabled` e `indeterminate`. O componente aplica `attrs` ao campo e a classe de `attrs.class` ao contêiner.

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-checkbox` |
| Partes | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| Tamanhos | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-checkbox` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-checkbox-background-color` | Preenchimento da caixa desmarcada. Os estados marcado, de erro e desabilitado têm preenchimentos próprios. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | Borda da caixa desmarcada. A borda muda quando a caixa está marcada, sob o ponteiro, com erro ou desabilitada. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | Largura da borda nos quatro lados da caixa. | `var(--sf-px)` |
| `--sf-checkbox-radius` | Raio dos cantos da caixa. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | Largura e altura da caixa. | `var(--sf-text-height-1)`, varia de acordo com o tamanho |
| `--sf-checkbox-gap` | Espaço entre a caixa e o rótulo. Todos os tamanhos usam --sf-space-1/2 no eixo da linha (12 por padrão ou 8 em layouts compactos e celulares). | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | Preenchimento e borda da caixa quando marcada, indeterminada ou pressionada. Os estados de erro e desabilitado têm estilos próprios. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | Borda da caixa no estado de erro. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-checkbox`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox--size-1/2`: `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`: `none` | `box-shadow` |
| `--sf-checkbox-box--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-container`: `transparent` | `background-color` |
| `--sf-checkbox-description--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-label`: `transparent` | `background-color` |
| `--sf-checkbox-label--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-label`: `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-label`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-label`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-top`: `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-checkbox .sf-checkbox-top`: `var(--sf-space-1/4)` | `gap` |

## Veja também

- [Botões de opção](/pt-br/components/forms/radio/)
- [Interruptor](/pt-br/components/forms/switch/)
- [Componente inteligente da caixa de seleção](/pt-br/smart/forms/checkbox/)
