---
title: "Preenchimento de SVG com cores de marcas"
description: "Preencha um ícone SVG com uma cor da marca de rede social ou serviço."
---

# Preenchimento de SVG com cores de marcas

Estas classes configuram o `fill` para uma cor da marca de serviço, como o `fill-telegram`, `fill-vk` ou `fill-youtube`. Use-as para ícones de link social.

## Exemplo

### Cores

:::example {id="utilities/svg/svg-fill-brand" label="Cores da marca"}
:::

### No pairamento

Passe por cima de um ícone para mudar de uma cor neutra para a sua cor da marca.

:::example {id="utilities/svg/svg-fill-brand-hover" label="Brand color with hover:fill-*"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

[Condições](/pt-br/guide/utilities/conditions/): largura da janela — nenhum; estados — `hover:`. Exemplo: `hover:fill-fb`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Como usar

### Icone neutro com a cor da marca no paira

Mantenha uma linha de ícones sociais neutros no descanso e mostre cada cor da marca no painel:

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Use as classes [cor de fundo da marca](/pt-br/utilities/background/background-color-brand/) para o fundo de um botão social.

## Limitações

- As cores da marca usam valores fixos em diferentes temas. `fill-tiktok` e `fill-qq` são pretos, e `fill-tumblr` é quase preto. Nas superfícies escuras, dê ao ícone um fundo contrastante ou um papel semântico do tema neutro para que permaneça visível.
- Dê a um link apenas com ícones um nome acessível usando o `aria-label` no link.
- Esta família não tem prefixos de visualização.

## Veja também

- [Cor de preenchimento](/pt-br/utilities/svg/svg-fill-color/)
- [Cor de fundo da marca](/pt-br/utilities/background/background-color-brand/)
