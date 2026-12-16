---
title: "Cores de fundo de marcas"
description: "Preencha um elemento com uma cor de marca de serviço para botões de compartilhamento ou links de perfil."
---

# Cores de fundo de marcas

O `bg-{service}` preenche um elemento com a cor da marca de uma rede social ou serviço de mensagens. Use-o para botões de compartilhamento e links de perfil onde a cor reconhecível do serviço importa mais do que a cor do tema.

## Exemplo

### Cores da marca de serviço

Cada amostra é rotulada com a sua classe de preenchimento.

:::example {id="utilities/background/background-color-brand" label="Cores da marca"}
:::

### Cor no pairamento

Use o prefixo `hover:` para aplicar a cor do serviço no painel.

:::example {id="utilities/background/background-color-brand-hover" label="hover:bg-whatsapp e hover:bg-telegram"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `bg-fb` | `background-color: #2B74E1` | — |
| `bg-fb-messenger` | `background-color: #e72c83; background-image: linear-gradient(to bottom, #e72c83 0%, #a742c6 100%)` | — |
| `bg-youtube` | `background-color: #F60D00` | — |
| `bg-whatsapp` | `background-color: #30B944` | — |
| `bg-instagram` | `background-color: #d6249f; background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%)` | — |
| `bg-wechat` | `background-color: #2CAD19` | — |
| `bg-tiktok` | `background-color: #000000; .bg-tiktok:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tiktok:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-sinaweibo` | `background-color: #E32429` | — |
| `bg-qq` | `background-color: #000000; .bg-qq:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-qq:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-telegram` | `background-color: #36A7E7` | — |
| `bg-snapchat` | `background-color: #FDFC02` | — |
| `bg-kuaishou` | `background-color: #F74908` | — |
| `bg-qzone` | `background-color: #FACE00` | — |
| `bg-pinterest` | `background-color: #CD0900` | — |
| `bg-twitter` | `background-color: #349AEF` | — |
| `bg-reddit` | `background-color: #F74502` | — |
| `bg-quora` | `background-color: #B92C26` | — |
| `bg-skype` | `background-color: #00aff0; background: linear-gradient(#88d9f8, #00aff0)` | — |
| `bg-msteams` | `background-color: #2C3794` | — |
| `bg-linkedin` | `background-color: #2466C2` | — |
| `bg-vk` | `background-color: #0077FF` | — |
| `bg-viber` | `background-color: #7360F2` | — |
| `bg-vimeo` | `background-color: #1AB7EA` | — |
| `bg-ok` | `background-color: #EE8208` | — |
| `bg-tumblr` | `background-color: #001935; .bg-tumblr:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tumblr:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-behance` | `background-color: #0057FF` | — |
| `bg-soundcloud` | `background-color: #FF5500` | — |

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `hover:`. Exemplo: `hover:bg-fb`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |

## Como usar

As cores da marca permanecem as mesmas entre os temas. Escolha e verifique um texto ou cor de ícone em contraste. Os fundos de luz como `bg-snapchat` e `bg-qzone` precisam de texto escuro. Use o texto de luz nos outros.

```html
<a class="inline-flex items-center gap-1 p-x-3 p-y-2 radius-ui bg-telegram color-on-surface-inverse-fixed"
   href="https://t.me/share/url?url=…">Telegram</a>
```

Para uma linha de botões discreta, use preenchimentos neutros e mostre a cor do serviço no painel:

```html
<a class="p-x-3 p-y-2 radius-ui bg-surface-container color-on-surface hover:bg-vk" href="…">VK</a>
```

## Limitações

- Nesta versão, o `bg-fb-messenger` não preenche o elemento. A classe atribui um gradiente ao `background-color`, e o navegador o descarta.
- `bg-instagram` e `bg-skype` configuram um gradiente usando `background`. Este atalho resgata a imagem de fundo, o tamanho e a posição definidas por outras classes.
- Esta família não tem prefixos de ponto de quebra. Seu único prefixo de estado é `hover:`.

## Veja também

- [Cor de fundo](/pt-br/utilities/background/background-color/)
- [Cor do texto](/pt-br/utilities/text-formatting/text-color/)
