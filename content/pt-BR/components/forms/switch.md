---
title: "Interruptor"
description: "Ative ou desative uma configuração imediatamente, sem enviar o formulário."
profile: reference
---

# Interruptor

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

O interruptor aplica a configuração assim que o usuário o aciona. Se o valor precisar de confirmação e só for enviado com o formulário, use uma [caixa de seleção](/pt-br/components/forms/checkbox/).

## Exemplo

:::example {id="components/switch/overview" label="Interruptor com rótulo"}
:::

## Marcação

Dentro de `label.sf-switch`, coloque `sf-switch-toggler` com `<input type="checkbox">` e `sf-switch-inner`. Em seguida, inclua `sf-switch-container-wrap` com o rótulo e a descrição.

- O contêiner `<label class="sf-switch">` com uma classe de tamanho fornece o nome acessível e a área clicável. O script identifica os interruptores por `label.sf-switch`.
- O campo nativo `<input type="checkbox" role="switch">` dentro de `sf-switch-toggler` recebe `name`, `value`, `checked` e `disabled`, controla o foco e participa do envio do formulário. O CSS o torna transparente e estende sua área por todo o trilho.
- `sf-switch-inner` representa o seletor móvel. Esse elemento decorativo recebe `aria-hidden="true"`.
- Coloque o texto em `sf-switch-container-wrap`, com o rótulo `sf-switch-text` dentro de `sf-switch-container` e `sf-switch-top`. Use `sf-switch-description` para a descrição.
- O interruptor baseado em classes ocupa uma linha de texto. Em listas de configurações, o contêiner define o espaçamento entre linhas. Para obter o espaçamento padrão (40 no tamanho `1`, 60 com descrição ou 32 no modo compacto), disponha [interruptores inteligentes](/pt-br/smart/forms/switch/) (`sf-switch`) em uma coluna sem espaçamento entre os itens.

:::example {id="components/switch/settings-list" label="Lista de configurações"}
:::

## Variantes

### Tamanho

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` • [Referência das classes](#classes)

Os três tamanhos, `sf-switch--size-1/2`, `sf-switch--size-1` e `sf-switch--size-2`, correspondem aos dos campos, caixas de seleção e botões de opção. Em cada tamanho, o trilho tem a altura de uma linha do rótulo. Use o mesmo tamanho dos demais controles do formulário.

:::example {id="components/switch/sizes" label="Tamanhos do interruptor"}
:::

### Comprimento do trilho

`sf-switch--short` • [Referência das classes](#classes)

O trilho padrão tem comprimento igual ao dobro da altura. Para listas de configurações densas, `sf-switch--short` reduz o comprimento para 1,5 vez a altura.

:::example {id="components/switch/track" label="Trilhos padrão e curto"}
:::

### Ícone do seletor

`sf-switch-icon--off`, `sf-switch-icon--on` • [Referência das classes](#classes)

Coloque o ícone em `sf-switch-inner`. Não é necessário modificador. Um único `sf-icon` permanece visível nas duas posições. Para alternar entre dois ícones conforme o estado, aplique a eles `sf-switch-icon--off` e `sf-switch-icon--on`. Os ícones são decorativos. O rótulo identifica a configuração.

:::example {id="components/switch/icons" label="Ícone do seletor"}
:::

### Composição

O rótulo obrigatório dá ao interruptor um nome acessível. Use `sf-switch-description` para a descrição. Para incluir uma dica, coloque um [botão de ajuda](/pt-br/smart/feedback/help-mark/) (`sf-help-mark`) junto ao rótulo em `sf-switch-top`. Esse botão abre a dica sem alterar a configuração. O script associa o rótulo e a descrição ao campo. Para variar a descrição conforme o estado, defina `data-sf-switch-on-text` e `data-sf-switch-off-text` no contêiner. O script escolhe o texto correspondente.

:::example {id="components/switch/composition" label="Composição"}
:::

### Posição

A ordem das partes em `<label>` define a posição do interruptor. Em formulários, ele costuma ficar no início. Para posicioná-lo no fim de uma linha de configurações, coloque `sf-switch-container-wrap` primeiro e acrescente `content-main-between` ao contêiner.

:::example {id="components/switch/position" label="Posição"}
:::

## Estados

O campo nativo controla o estado. O script sincroniza as classes `active` e `disabled` do contêiner com o campo. Com `active`, o seletor se desloca e os ícones mudam. O componente trata os estados de ponteiro e pressionamento automaticamente.

### Ligado

O atributo nativo `checked` preenche o trilho com a cor primária e move o seletor para o fim lógico.

:::example {id="components/switch/state-checked" label="Estados desligado e ligado"}
:::

### Desabilitado

O atributo nativo `disabled` reduz o destaque do trilho, do seletor e do texto em qualquer posição. O interruptor deixa de receber foco e seu valor é omitido no envio.

:::example {id="components/switch/state-disabled" label="Interruptores desabilitados"}
:::

### Foco

Ao navegar até o interruptor com Tab, `:focus-visible` exibe o contorno de foco no trilho. O exemplo aplica `focus-visible` ao campo para reproduzir o estilo de `:focus-visible`.

:::example {id="components/switch/state-focus" label="Interruptor em foco"}
:::

## Acessibilidade

- Defina `role="switch"` no campo para que os leitores de tela o identifiquem como interruptor e anunciem se está ligado ou desligado.
- Nomeie a configuração no rótulo, por exemplo, “Notificações” em vez de “Ativar notificações”. Coloque o rótulo no mesmo `<label>` que o campo.
- O interruptor aplica a configuração imediatamente. Quando a alteração depende de confirmação ou envio do formulário, use uma caixa de seleção.
- A barra de espaço alterna o estado. O componente indica o foco visualmente. No modo de cores forçadas, trilho e seletor usam cores do sistema.
- O seletor e os ícones ficam ocultos para tecnologias assistivas. O campo nativo comunica o estado.
- Com `prefers-reduced-motion`, o seletor muda de posição sem animação. Em layouts da direita para a esquerda, o movimento ocorre na direção oposta.

## JavaScript

`SF.Switch.setState(input, state)` atualiza o estado do interruptor nativo e redesenha o contêiner.

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

A função aceita apenas `<input type="checkbox">` e os campos `checked` e `disabled`. Para outro elemento, retorna `false`. Ela não dispara `change`. O script trata a redefinição do formulário automaticamente.

O componente registra a classe `Switch`, que cria um interruptor a partir dos parâmetros fornecidos. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Depois do registro, `SF.Loader.ready('Switch', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: 'Salvamento automático', on: 'Ativado', off: 'Desativado', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

Os parâmetros incluem `title` (ou `label`), `description`, `help` (nome do ícone da dica), `size` (`1/2`, `1` ou `2`), `name`, `value`, `checked`, `disabled` e o par `on` e `off` (descrições das duas posições). O componente aplica `attrs` ao campo e a classe de `attrs.class` ao contêiner.

## Classes

| Função | Classes |
| :--- | :--- |
| Bloco | `sf-switch` |
| Partes | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| Modificadores | `sf-switch--short` |
| Tamanhos | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Assim como os atributos, só podem ser renomeadas ou removidas mediante aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-switch` ou em um ancestral. Elas afetam a aparência em repouso. Os estilos de foco, erro, desabilitação, pressionamento e passagem do ponteiro têm prioridade para manter cada estado visível.

| Variável | O que controla | Padrão |
| :--- | :--- | :--- |
| `--sf-switch-background-color` | Fundo do trilho quando o interruptor está desligado. Os estados ligado, pressionado e desabilitado têm preenchimentos próprios. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | Borda do trilho em repouso. O trilho usa bordas próprias sob o ponteiro e quando está desabilitado. | `var(--sf-outline)` |
| `--sf-switch-border-width` | Largura da borda do trilho. A posição do seletor é medida a partir da borda externa e permanece estável. | `var(--sf-px)` |
| `--sf-switch-radius` | Raio dos cantos do trilho. | `var(--sf-radius-circle)` |
| `--sf-switch-color` | Cor do rótulo. O interruptor desabilitado usa uma cor própria. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | Espaço entre o trilho e o rótulo. Todos os tamanhos usam --sf-space-1/2 no eixo da linha (12 por padrão ou 8 em layouts compactos e celulares). | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas: os modificadores definem seus valores e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no código do projeto. Os valores padrão vêm das regras de `.sf-switch`. Quando não há valor padrão, apenas os modificadores definem o valor.

| Variável | Padrão | Propriedades afetadas |
| :--- | :--- | :--- |
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch--size-1/2`: `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch.sf-switch--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-container`: `transparent` | `background-color` |
| `--sf-switch-container--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-container`: `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-container`: `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-container-wrap`: `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-container-wrap`: `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-inner`: `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-inner`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | Sem valor inicial. Exemplo de regra que define o valor: `[dir=rtl] .sf-switch .sf-switch-inner`: `-1` | `transform` |
| `--sf-switch-inner--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-inner`: `0px` | `transform` |
| `--sf-switch-inner--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`: `none` | `box-shadow` |
| `--sf-switch-toggler--height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch .sf-switch-top`: `transparent` | `background-color` |
| `--sf-switch-top--gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-switch.sf-switch--size-1/2 .sf-switch-top`: `var(--sf-space-1/4)` | `gap` |

## Veja também

- [Caixa de seleção](/pt-br/components/forms/checkbox/)
- [Componente inteligente de interruptor](/pt-br/smart/forms/switch/)
