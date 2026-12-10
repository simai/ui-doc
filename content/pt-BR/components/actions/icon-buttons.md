---
title: "Botões de ícone"
description: "Ofereça uma ação compacta representada por um único ícone."
profile: reference
---

# Botões de ícone

:badge[sf-icon-button]{variant=outline scheme=on-surface size=1/2} :badge[1.22.0]{variant=outline scheme=on-surface size=1/2}

O botão de ícone executa uma ação sem rótulo visível, como editar, excluir ou abrir configurações. Use-o quando houver pouco espaço e o ícone for fácil de reconhecer. Se a ação não ficar clara pelo desenho, use um [botão](/pt-br/components/actions/buttons/) com texto.

## Exemplo

:::example {id="components/icon-buttons/overview" label="Botão de ícone"}
:::

## Marcação

A marcação mínima contém um `<button type="button">` nativo com as classes de bloco `sf-icon-button`, conteúdo (`sf-icon-button--icon`), aparência (`sf-icon-button--default`), esquema (`sf-icon-button--primary`) e tamanho (`sf-icon-button--size-1`). Coloque o ícone `<i class="sf-icon" aria-hidden="true">` dentro do botão.

- Forneça `aria-label`. Ele dá ao botão seu nome acessível.
- As cores da variante e do esquema dependem da classe de conteúdo `sf-icon-button--icon` ou `sf-icon-button--close`.
- O ícone acompanha o tamanho do botão. Não é preciso aplicar ao ícone uma classe de tamanho separada.

## Variantes

Aparência, esquema de cores, conteúdo, tamanho, raio dos cantos e segmentos são independentes. Escolha um valor por categoria.

### Aparência

`sf-icon-button--default`, `sf-icon-button--tonal`, `sf-icon-button--outline`, `sf-icon-button--ghost` • [Referência das classes](#classes)

A aparência define o destaque da ação, como nos [botões](/pt-br/components/actions/buttons/). Use `default` para a ação principal, `tonal` para uma ação importante mas secundária, `outline` para uma ação secundária e `ghost` para a mais discreta. Nesta última, o fundo aparece apenas ao passar o ponteiro.

:::example {id="components/icon-buttons/variants" label="Estilos de botão de ícone"}
:::

### Simples

`sf-icon-button--plain` • [Referência das classes](#classes)

Use o botão sem fundo para um ícone dentro de outro elemento, como mostrar a senha ou limpar um campo, abrir uma dica junto ao título ou copiar um bloco de código. O fundo permanece transparente. O ícone usa `--sf-on-surface-variant` em repouso, `--sf-on-surface` sob o ponteiro e `--sf-primary` ao pressionar ou quando a opção está ligada. No estado ligado, o ícone também fica preenchido. O contorno de foco e a área clicável têm as mesmas dimensões dos demais botões de ícone do tamanho escolhido. A aparência é sempre neutra, independentemente do esquema. Para ações perigosas ou coloridas, use `ghost` ou `outline`. Em painéis e barras de ferramentas, prefira uma variante com fundo. No componente inteligente, use `appearance="plain"`.

:::example {id="components/icon-buttons/plain" label="Botões de ícone simples"}
:::

### Alternância

`sf-icon-button--toggle` • [Referência das classes](#classes)

Use o botão de alternância discreto em uma linha de controles, por exemplo, para mostrar um painel, mudar a visualização ou marcar um favorito. O ícone mantém o contorno nos dois estados. Quando desligado, o botão não tem fundo nem borda e o ícone usa `--sf-on-surface-icon`. Ao passar o ponteiro, surge um tom de superfície. Quando ligado (`aria-pressed="true"` ou `sf-icon-button--pressed`), o botão recebe fundo suave `--sf-primary-container` e borda interna `--sf-primary` de 1 px, sem mudar de tamanho. O fundo e a borda permitem reconhecer o estado sem depender apenas da cor. Essa variante é sempre neutra. As classes de esquema e de status não a alteram. No componente inteligente, use `appearance="toggle"` em [sf-button-icon](/pt-br/smart/actions/icon-buttons/).

:::example {id="components/icon-buttons/toggle" label="Botões de alternância"}
:::

### Esquema de cores

`sf-icon-button--primary`, `sf-icon-button--on-surface`, `sf-icon-button--on-surface-variant`, `sf-icon-button--danger` • [Referência das classes](#classes)

O esquema define a cor: `primary` para destaque, `on-surface` para ação neutra, `on-surface-variant` para uma versão neutra mais discreta e `danger` para uma ação perigosa ou irreversível, como excluir. O botão apenas inicia o fluxo. Solicite confirmação em uma [janela modal](/pt-br/smart/overlays/modal/) antes de executar a ação. Durante a execução, use a classe `loading` no lugar de `disabled` (consulte [Desativado](#desativado)), para que a janela possa devolver o foco ao botão.

:::example {id="components/icon-buttons/schemes" label="Combinações de aparência e esquema"}
:::

`on-surface-variant` mantém o fundo e a borda de `on-surface` e aplica `--sf-on-surface-variant` ao ícone. Ao passar o ponteiro, o ícone ganha a cor `on-surface`. Combine a classe com `sf-icon-button--on-surface`. Em `default`, o ícone mantém a cor de `on-surface` para preservar o contraste com o fundo escuro.

| Contexto | Aparência e esquema |
|:---|:---|
| Painel do editor ou barra de ferramentas | `ghost` + `on-surface` |
| Linha de tabela ou cabeçalho de janela | `ghost` + `on-surface-variant` |
| Ícone em um campo, junto a um título ou em um bloco de código | `plain` |
| “Adicionar” no cabeçalho de uma lista | `default` + `primary` |
| Excluir um registro | `ghost` ou `outline` + `danger`, seguido de confirmação |

### Conteúdo

`sf-icon-button--icon`, `sf-icon-button--close` • [Referência das classes](#classes)

`sf-icon-button--icon` é um botão com ícone da fonte `sf-icon`. `sf-icon-button--close` é um botão com o [símbolo de fechar](/pt-br/components/actions/close/) `sf-close`. A classe aplica ao símbolo a cor do esquema.

:::example {id="components/icon-buttons/content" label="Ícone e símbolo de fechar"}
:::

### Tamanho

Os tamanhos `1/3`, `1/2`, `1`, `2` e `3` ajustam juntos a área clicável e o ícone. Use o mesmo tamanho dos campos e botões da linha.

:::example {id="components/icon-buttons/sizes" label="Tamanhos dos botões de ícone"}
:::

### Raio dos cantos

O botão usa o raio semântico dos controles (`radius-ui`). `radius-square` remove o arredondamento, e `radius-rounded` cria um botão circular. Botões de ícone não compartilham a variável `--sf-button-radius` dos botões com rótulo. Defina o raio pela classe de cada botão de ícone.

:::example {id="components/icon-buttons/radius" label="Raio do botão de ícone"}
:::

### Segmentos

`segment-start`, `segment-middle` e `segment-end` unem botões vizinhos com cantos internos retos e uma única borda na junção. Isso funciona para escolhas independentes, como negrito, itálico e sublinhado. Dê ao grupo `role="group"` e um nome acessível comum. Em geral, o [grupo de botões](/pt-br/components/actions/button-group/) aplica os segmentos automaticamente. Para escolhas mutuamente exclusivas, como alinhamento ou modo de exibição da lista, use um [controle segmentado](/pt-br/smart/actions/segmented/).

:::example {id="components/icon-buttons/segments" label="Segmentos"}
:::

## Estados

O componente trata a passagem do ponteiro e o pressionamento automaticamente.

### Pressionado

A classe `active` com `aria-pressed="true"` mantém pressionado um botão de alternância. Esse estado se aplica às variantes neutras `outline` ou `ghost` com `on-surface` (ou `on-surface-variant`) e ao botão sem fundo. O botão pressionado recebe fundo primário suave e ícone preenchido (`sf-icon--filled`), para comunicar o estado também pela forma. `aria-pressed` não altera botões preenchidos, tonais, perigosos ou primários. O Framework emite um aviso no console se a variante não servir para alternância. O nome acessível permanece estável. `aria-pressed` informa o estado.

:::example {id="components/icon-buttons/state-active" label="Pressionado"}
:::

### Desativado

O atributo nativo `disabled` reduz o destaque de qualquer variante, impede o foco e bloqueia a ação. A classe `disabled` apenas remove os efeitos de ponteiro, pressionamento e foco. Durante uma operação, use `loading`, `aria-busy="true"` e `aria-disabled="true"` e comunique o resultado em texto. `loading` substitui o ícone por um indicador de carregamento e bloqueia o ponteiro, mas o botão mantém o foco e `Enter` ainda pode acioná-lo. Por isso, ignore novas ativações no manipulador enquanto `aria-busy` estiver presente. Nesse fluxo, o atributo nativo `disabled` retiraria o foco do botão e o moveria para `body`. Ao fechar a janela de confirmação, o foco não voltaria ao botão.

:::example {id="components/icon-buttons/state-disabled" label="Botões de ícone desativados"}
:::

### Foco

Ao navegar com Tab, `:focus-visible` exibe o contorno de foco. Um clique de mouse não o exibe. O exemplo usa a classe `focus-visible` para reproduzir o estilo de `:focus-visible`.

:::example {id="components/icon-buttons/state-focus" label="Botões de ícone com foco"}
:::

### Carregamento

As classes `loading sf-icon-button-state-loading` substituem o ícone por um [indicador de carregamento](/pt-br/components/feedback/spinner/) das mesmas dimensões e bloqueiam o ponteiro. O construtor gera o indicador. Na marcação manual, insira o bloco do indicador no lugar do ícone. O nome acessível definido por `aria-label` permanece disponível, e `aria-busy="true"` informa a operação em andamento. Com `disabled` nativo, o indicador usa a cor do botão desabilitado. Para alterá-la, defina `--sf-loader--color`. [indicador de carregamento](/pt-br/components/feedback/spinner/) é um arco. Quando o usuário solicita movimento reduzido, aparece um anel inteiro com 32% de opacidade.

:::example {id="components/icon-buttons/state-loading" label="Carregamento"}
:::

```html
<button type="button" class="sf-icon-button sf-icon-button--icon sf-icon-button--tonal sf-icon-button--primary sf-icon-button--size-1 loading sf-icon-button-state-loading" disabled aria-busy="true" aria-label="Atualizar">
  <span class="sf-loader-container sf-loader--infinite sf-icon-button-spinner" data-infinite="true" aria-hidden="true"></span>
</button>
```

Consulte [Carregamento](/pt-br/components/actions/buttons/#carregamento) na página sobre botões para comparar o carregamento e o repouso em todos os tamanhos.

## Acessibilidade

- Em `aria-label`, identifique a ação e o objeto. Use “Excluir linha”, por exemplo, em vez do nome do ícone, “Lixeira”.
- O ícone é decorativo e recebe `aria-hidden="true"`.
- Uma dica em `title` não substitui `aria-label`. Ela não é acessível pelo teclado nem em telas sensíveis ao toque.
- Para um botão de alternância, use `aria-pressed` e comunique o estado também por outros meios além da cor.
- Para desabilitar o botão, use o atributo nativo `disabled`.
- Em interfaces da direita para a esquerda, os espaçamentos lógicos e as bordas dos segmentos se invertem.

## JavaScript

A marcação `sf-icon-button` funciona sem script. O componente registra a classe `IconButtons`, que monta o botão com `icon`, `size`, `type` (aparências `default`, `tonal`, `outline`, `ghost` e `plain`), `scheme`, `height` (`low`, `high`, `highest`), `radius`, `disabled` e `loading` (indicador no lugar do ícone, `aria-busy` e `disabled`). Os atributos `attrs` são aplicados ao botão. O componente não emite eventos. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('IconButtons', callback)` entrega a classe ao callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('IconButtons', (IconButtons) => {
  const button = new IconButtons({
    param: {icon: 'edit', type: 'ghost', scheme: 'on-surface', size: '1'},
    attrs: {'aria-label': 'Editar linha'},
  });
  document.querySelector('#row-actions').append(button.render());
}));
```

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-icon-button` |
| Partes | `sf-icon-button-spinner`, `sf-icon-button-state-loading` |
| Modificadores | `sf-icon-button--close`, `sf-icon-button--danger`, `sf-icon-button--default`, `sf-icon-button--ghost`, `sf-icon-button--height-high`, `sf-icon-button--height-highest`, `sf-icon-button--height-low`, `sf-icon-button--icon`, `sf-icon-button--outline`, `sf-icon-button--plain`, `sf-icon-button--pressed`, `sf-icon-button--primary`, `sf-icon-button--toggle`, `sf-icon-button--tonal` |
| Tamanhos | `sf-icon-button--size-1`, `sf-icon-button--size-1/2`, `sf-icon-button--size-1/3`, `sf-icon-button--size-2`, `sf-icon-button--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis. Mudanças de nome ou remoções exigem aviso prévio no histórico de alterações, assim como nos atributos. Por padrão, o Framework não as define. Configure-as em `.sf-icon-button` ou em um ancestral para alterar a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-icon-button-background-color` | Fundo em repouso. Os estados de ponteiro, pressionamento, foco e desabilitado têm preenchimentos próprios. | `var(--sf-primary)`, conforme a aparência e o esquema |
| `--sf-icon-button-color` | Cor do ícone e do × em repouso. O estado desabilitado tem uma cor própria. | `var(--sf-on-primary)`, conforme a aparência e o esquema |
| `--sf-icon-button-border-color` | Cor da borda em repouso, visível quando a largura da borda é maior que zero. | `transparent`, conforme a aparência |
| `--sf-icon-button-border-width` | Espessura da borda em todos os lados. Nas variantes `outline` e `surface`, o valor é `var(--sf-px)`. | `0`, conforme a aparência |
| `--sf-icon-button-radius` | Raio dos cantos. | `var(--sf-radius--ui)` |
| `--sf-icon-button-padding-inline` | Espaçamento interno antes e depois do ícone. | `var(--sf-ui-1--space-y-tightness-default)`, conforme o tamanho e o espaçamento |
| `--sf-icon-button-padding-block` | Espaçamento interno acima e abaixo do ícone. | `var(--sf-ui-1--space-y-tightness-default)`, conforme o tamanho e o espaçamento |
| `--sf-icon-button-pressed-background-color` | Fundo do botão de alternância ligado (`pressed`, `aria-pressed="true"`). Os estados de ponteiro, pressionamento e desabilitado aplicam suas próprias cores. | `var(--sf-primary-container)` |
| `--sf-icon-button-pressed-color` | Cor do ícone do botão de alternância ligado. | `var(--sf-on-primary-container)` |

```css
.sf-icon-button {
  --sf-icon-button-radius: 0;
}
```

### Funcionamento interno

Estas variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de `.sf-icon-button`. Quando não há valor padrão, apenas os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-icon-button--anchor-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.radius-default`: `var(--sf-radius--ui)` | — |
| `--sf-icon-button--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-icon-button--border-bottom-left-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-icon-button--border-bottom-right-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-icon-button--border-bottom-width` | `var(--sf-icon-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-icon-button--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-icon-button--outline.sf-icon-button--primary.sf-icon-button--icon`: `var(--sf-icon-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-icon-button--border-inline-end-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-icon-button--border-inline-start-width` | `var(--sf-icon-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-icon-button--border-style` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `solid` | `border-style` |
| `--sf-icon-button--border-top-left-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-icon-button--border-top-right-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-icon-button--border-top-width` | `var(--sf-icon-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-icon-button--border-width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button--outline:where(:not(.sf-icon-button--close))`: `var(--sf-icon-button-border-width, var(--sf-px))` | `border-width` |
| `--sf-icon-button--box-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button.sf-icon-button--toggle:is(.sf-icon-button--pressed, [aria-pressed=true]):not(:disabled):not([aria-disabled=true]):not(.disabled)`: `inset 0 0 0 var(--sf-px) var(--sf-primary)` | `box-shadow` |
| `--sf-icon-button--focus-ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary:where(:not(.sf-icon-button--close))`: `var(--sf-on-primary)` | `--sf-icon-button--focus-inset` |
| `--sf-icon-button--focus-inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-icon-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-icon-button--join-ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-icon-button--default.sf-icon-button--primary`: `var(--sf-icon-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-icon-button--on-place-ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button.sf-icon-button--default:is(.sf-icon-button--on-surface, .sf-icon-button--on-surface-variant, .sf-icon-button--secondary).sf-icon-button--icon`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-icon--color`, `--sf-icon-button--join-ink` |
| `--sf-icon-button--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom` |
| `--sf-icon-button--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-end` |
| `--sf-icon-button--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-inline, var(--sf-ui-1--space-y-tightness-default))` | `padding-inline-start` |
| `--sf-icon-button--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-icon-button--size-1`: `var(--sf-icon-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top` |
| `--sf-icon-button--radius` | `var(--sf-icon-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-icon-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |

## Veja também

- [Botões](/pt-br/components/actions/buttons/)
- [Botão de fechar](/pt-br/components/actions/close/)
- [Grupo de botões](/pt-br/components/actions/button-group/)
- [Componente inteligente de botão de ícone](/pt-br/smart/actions/icon-buttons/)
