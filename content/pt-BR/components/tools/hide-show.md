---
title: "Mostrar e ocultar"
description: "O componente funciona até 2027-01-01. Para seções expansíveis, use o acordeão; para blocos simples, use details e summary."
profile: reference
---

# Mostrar e ocultar

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

O SIMAI Framework está descontinuando `sf-hide-show`. A aparência e o comportamento permanecem os mesmos até 2027-01-01. O primeiro uso em cada página fica registrado em `SF.deprecations`. Para novas marcações, use as alternativas a seguir.

| Marcação anterior | Substituição |
|:---|:---|
| Seção ou grupo de seções recolhíveis com `sf-hide-show` | [Acordeão](/pt-br/components/content/accordion/) |
| Bloco simples para mostrar ou ocultar conteúdo | Elementos nativos `details` e `summary` |

As seções a seguir documentam a marcação original para páginas que ainda a utilizam.

## Exemplo

:::example {id="components/hide-show/overview" label="Botões Mostrar e Ocultar"}
:::

## Marcação

O exemplo mostra a marcação mínima: uma raiz `sf-hide-show` contém botões com o atributo `data-action` e conteúdo com o atributo `data-content`.

- `data-action` aceita `show`, `hide` ou `toggle`. Mantenha os botões e o conteúdo na mesma raiz. Um `sf-hide-show` aninhado controla apenas os próprios elementos.
- Quando há vários elementos de conteúdo, todos são exibidos ou ocultos juntos. Sem `data-content`, o componente trata todos os descendentes como conteúdo, exceto os botões.
- O script registra o estado atual, `shown` ou `hidden`, no atributo `data-state` da raiz.
- O componente não tem CSS próprio. O atributo nativo `hidden` oculta o conteúdo, e os utilitários controlam o layout.

## Variantes

### Botões

Use botões `show` e `hide` separados quando as ações tiverem rótulos diferentes. O script oculta o botão da ação já executada e move o foco para o outro. Com um único botão `toggle`, o botão permanece no mesmo lugar após a mudança de estado.

:::example {id="components/hide-show/toggle" label="Botão único para alternar a visibilidade"}
:::

## Estados

### Conteúdo oculto

Para iniciar com o conteúdo oculto, defina `data-state="hidden"` na raiz ou `hidden` no conteúdo. Assim, o conteúdo não aparece brevemente antes que o script execute.

:::example {id="components/hide-show/initial-hidden" label="Conteúdo inicialmente oculto"}
:::

## Acessibilidade

- Cada botão recebe `aria-controls` com os valores de `id` dos conteúdos associados e `aria-expanded` com o estado atual. O script atribui `id` aos elementos de conteúdo que ainda não têm identificador.
- O conteúdo oculto recebe o atributo `hidden`, que o retira da tela e da leitura por tecnologias assistivas.
- Quando um dos dois botões desaparece após a ativação, o foco passa ao outro.
- Identifique a ação ou o conteúdo no rótulo do botão. Por exemplo, use “Mostrar condições” em vez de “Mais”.

## JavaScript

O script encontra as raízes `.sf-hide-show` no carregamento inicial e na marcação inserida posteriormente. Antes de cada mudança, a raiz dispara `sf-hide-show:change`, um evento que se propaga. Seu `detail` contém `action` (`show`, `hide` ou `toggle`), além de `hidden` e `shown`, que descrevem o novo estado. Para cancelar a mudança, chame `preventDefault()`.

:::example {id="components/hide-show/cancel" label="Cancelamento da ação de ocultar"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

O componente registra a classe `HideShow`. Para inicializar uma raiz manualmente, chame `new HideShow(root).init()`. Os métodos `show()`, `hide()` e `toggle()` alteram o estado e disparam o mesmo evento. `SF.Loader.ready('HideShow', callback)` passa a classe à função de retorno após `sf-loader-init`. As classes `sf-show`, `sf-hide` e `sf-hide-show-content` são nomes alternativos de `data-action="show"`, `data-action="hide"` e `data-content`, respectivamente.

## Veja também

- [Acordeão](/pt-br/components/content/accordion/)
