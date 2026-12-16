---
title: "Base do menu administrativo"
description: "Monte a navegação lateral de uma aplicação administrativa com painéis, itens de menu e modo compacto."
profile: reference
---

# Base do menu administrativo

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

A navegação lateral permite percorrer as seções de um aplicativo administrativo pelos ícones, abrir painéis internos, localizar itens pelo nome, recolher o menu em uma faixa estreita e revelar itens que não cabem na tela. Para um menu completo com busca e configurações, use [Administrar o componente inteligente do menu](/pt-br/sets/admin/admin-menu/). Para a navegação de um site, use [Menu](/pt-br/components/navigation/menu/).

## Exemplo

:::example {id="components/admin-menu/overview" label="Menu administrativo"}
:::

## Marcação

O exemplo mostra a marcação mínima. A raiz `<aside class="sf-admin-menu">` contém `sf-admin-menu-panel`. O painel reúne o cabeçalho `sf-admin-menu-head`, a área de busca `sf-admin-menu-search`, a seção de navegação `sf-admin-menu-section sf-admin-menu-main` e o rodapé `sf-admin-menu-bottom`.

- Aplique o utilitário `flex` à raiz `sf-admin-menu` e identifique-a com `aria-label`. Use `flex flex-col` no painel. O componente define sua largura.
- Dentro do cabeçalho `sf-admin-menu-head`, coloque o ícone e o título em `sf-admin-menu-head-container`.
- Use `<nav>` com `aria-label` para cada seção. Organize os itens em uma lista `<ul class="p-0 m-0">`, cada um dentro de `<li class="sf-admin-menu-item-wrap flex flex-col">`.
- Em cada item, use um link ou botão com `sf-admin-menu-item flex items-cross-center`. Dentro de `sf-admin-menu-item-container`, coloque `sf-icon` e o rótulo em `<span>`. Para exibir uma contagem, acrescente [distintivo](/pt-br/components/feedback/badges/) após o contêiner.
- Use `sf-admin-menu-bottom` para manter itens como as configurações na parte inferior do painel.

## Variantes

### Painel interno

Para criar um painel interno, acrescente outro `sf-admin-menu-panel` com a classe `sf-admin-menu-panel-sub`, uma seção `sf-admin-menu-main-sub` e um `sf-admin-menu-back-button` no cabeçalho. Quando fechado, o painel fica fora da área visível do menu. O aplicativo acrescenta `open` para exibi-lo e remove a classe para ocultá-lo. Um `button[data-menu="name"]` abre o `section[data-panel="name"]` correspondente. Ao ativá-lo, o script alterna o painel entre `inline-end-full` e `inline-end-0`.

:::example {id="components/admin-menu/submenu" label="Painel interno de uma seção"}
:::

### Modo compacto

A classe `small` reduz o painel a uma coluna de ícones, oculta os rótulos dos itens e centraliza o cabeçalho. Um botão com o atributo `data-admin-menu-toggle` alterna o modo compacto. Dê a cada item um `aria-label` para preservar seu nome acessível quando o rótulo visível estiver oculto.

:::example {id="components/admin-menu/compact" label="Painel padrão e painel compacto"}
:::

### Altura limitada

Se o layout limitar a altura do menu, aplique `h-full` à raiz e ao painel. O script mantém os itens que cabem e reúne os restantes no controle “Expandir”. Ao ativá-lo, todos os itens aparecem em um painel com rolagem e o rótulo muda para “Recolher”. Se o contêiner crescer com o conteúdo, todos os itens permanecerão visíveis.

:::example {id="components/admin-menu/overflow" label="Menu com altura limitada"}
:::

## Estados

Os itens ganham destaque ao passar o ponteiro ou pressionar. A classe ou o atributo `disabled` remove o destaque sob o ponteiro, mas preserva a cor do item. Prefira ocultar os itens indisponíveis.

### Seção atual

A classe `active` destaca a seção atual com uma cor de fundo. Acrescente `aria-current="page"` ao link.

:::example {id="components/admin-menu/state-current" label="Seção atual"}
:::

## Acessibilidade

- Use `<aside>` com `aria-label` na raiz e `<nav>` com `aria-label` em cada seção.
- Aplique `aria-current="page"` e a classe `active` ao item atual.
- Oculte os ícones das tecnologias assistivas com `aria-hidden="true"`. No modo compacto, dê a cada item um nome acessível com `aria-label`.
- Identifique o botão de abertura pelo nome da seção que ele abre. Identifique o botão de voltar pelo destino.
- Use links e botões nativos para os itens. Tab percorre os itens e Enter os ativa.

## JavaScript

O script trata automaticamente cada `.sf-admin-menu`, inclusive os menus inseridos depois. Ele ignora raízes dentro do componente inteligente `<sf-admin-menu>`, associa os itens aos respectivos painéis, alterna o modo compacto e recalcula os itens visíveis quando a altura muda. O script não dispara eventos.

`SF.AdminMenu.init(scope)` inicializa os menus dentro de `scope`. O componente registra a classe `AdminMenu`. `SF.Loader` já está disponível quando `window` recebe `sf-loader-init`. Use `SF.Loader.ready('AdminMenu', callback)` para executar `callback` depois que o script carregar.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## Classes

| Parte | Classes |
|:---|:---|
| Bloco | `sf-admin-menu` |
| Peças | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas que o componente utiliza. A tabela mostra como elas controlam a aparência. Os nomes e a implementação podem mudar. Use os tokens compartilhados para personalizar o projeto. Para alterar a apresentação de um componente inteligente, edite seu template (consulte [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-admin-menu`). Apenas os modificadores definem as variáveis sem padrão.

| Variável | Valor padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | Definida apenas pelos modificadores, como `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`: `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | Definida apenas pelos modificadores, como `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`: `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | Definida apenas pelos modificadores, como `.sf-admin-menu-item.segment-start`: `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | Definida apenas pelos modificadores, como `.sf-admin-menu-item.segment-middle`: `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | Definida apenas pelos modificadores, como `.sf-admin-menu-item.segment-start`: `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | Definida apenas pelos modificadores, como `.sf-admin-menu-item.segment-middle`: `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | Definida apenas pelos modificadores, como `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`: `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | Definida apenas pelos modificadores, como `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`: `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | Definida apenas pelos modificadores, como `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | Definida apenas pelos modificadores, como `.sf-admin-menu-main.open`: `0` | `margin-inline-end`, `padding-inline-end` |

## Veja também

- [Menu](/pt-br/components/navigation/menu/)
- [Administrar o componente inteligente do menu](/pt-br/sets/admin/admin-menu/)
