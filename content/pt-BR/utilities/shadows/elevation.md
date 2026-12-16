---
title: "Elevação"
description: "As classes de elevação serão descontinuadas em 2027-01-01. Substitua cada classe por uma cor de superfície e sua sombra."
---

# Elevação

O SIMAI Framework está a retirar o `elevation-{n}` após **2027-01-01**. Substitua cada classe antiga pelo fundo de superfície e sombra para o seu nível. Por exemplo, use o `bg-surface-popup shadow-overlay` no lugar do `elevation-2` ou do `elevation-3`. Até essa data, a classe antiga renderiza o mesmo resultado que o par. Use o par em novo marcador.

A elevação descreve onde um elemento se encontra: plano na página, levantado, superposto ou modal. A superfície do nível também define a cor de texto secundária. Use um par de superfície e sombra para painéis, menus, modais e outras camadas acima do conteúdo.

## Exemplo

### Superfícies

Cada painel lista o par de classes abaixo. Mude o tema do site: a sombra indica elevação no tema da luz, e superfícies progressivamente mais claras indicam no tema escuro.

:::example {id="utilities/shadows/elevation" label="Quatro papéis de superfície"}
:::

### Sombra sem superfície

Compare o `shadow-overlay` na superfície da página com o `bg-surface-popup shadow-overlay`. Os painéis são semelhantes no tema da luz. No tema escuro, o painel com apenas uma sombra se mistura ao fundo.

:::example {id="utilities/shadows/elevation-compare" label="Sombra sozinha e sombra com uma superfície"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## Como usar

### Escolhendo um utilitário

| Nível | Classes | Superfície | Sombra | Usar |
| :--- | :--- | :--- | :--- | :--- |
| Plano | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | Devolver um elemento ao nível da página |
| Criado | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | Elemento levantado no fluxo |
| Superposição | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | Menu, menu suspenso, popover ou dica de ferramentas |
| Modal | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | Diálogo ou gaveta acima de um scrim |

A superfície configura o `--sf-on-surface-variant` para manter o texto secundário legível em um painel elevado. Dentro de um bloco colorido, o `bg-surface-*` restaura os papéis temáticos dos elementos nessa superfície. A antiga classe `elevation-{n}` não os restaurou. Para o nível de cada componente, veja o [Superfície e sombras](/pt-br/guide/colour/elevation/#posição-dos-componentes).

```html
<!-- antes -->
<div class="elevation-2 radius-surface p-2">Menu</div>
<!-- depois -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">Menu</div>
```

Os nomes antigos funcionam até 2027-01-01. As classes `elevation-{n}` renderizar estes pares: `0` usa `bg-surface-page shadow-flat`, `1` usa `bg-surface-card shadow-raised`, `2` e `3` usam `bg-surface-popup shadow-overlay`, e `4` e `5` usam `bg-surface-popup-nested shadow-modal`. Use o par em novo marcado. Veja a tabela de migração no [Como atualizar um projeto](/pt-br/guide/connection/updating/#novos-nomes-de-sombras). A entrada de changelog é `utility-c20-elevation-former`.

### Elevação em CSS personalizado

Use a superfície e a sombra juntos para cada nível. Uma sombra por si só não mostra elevação no tema escuro.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### Personalização do tema

Personalize as variáveis de nível ou as duas cores da sombra sem alterar os componentes. Por exemplo, remova a sombra de sobreposição no tema escuro, onde a superfície já indica o nível:

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## Limitações

- As classes `elevation-{n}` estão sendo retiradas após 2027-01-01 (`utility-c20-elevation-former`). A ferramenta `sf-upgrade` as identifica e sugere o par. Substitua-as manualmente porque cada substituição leva duas classes.
- O par define `background-color` e `box-shadow`. Outras classes de cor ou sombra de fundo no mesmo elemento competem com essas declarações.

## Veja também

- [Sombra da caixa](/pt-br/utilities/shadows/element-shadow/)
- [Superfície e sombras](/pt-br/guide/colour/elevation/)
- [Cor de fundo](/pt-br/utilities/background/background-color/)
- [Fronteiras](/pt-br/guide/size-and-type/borders-and-radii/#bordas)
