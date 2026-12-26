---
title: "Espaço de trabalho"
description: "Monte uma tela de aplicativo com barra de navegação, lista, conteúdo principal e painel. A disposição acompanha a largura do contêiner."
---

# Espaço de trabalho

A **área de trabalho** organiza a tela de um aplicativo em uma barra de navegação, uma lista, uma área principal e um painel. Por exemplo, ela pode reunir a lista de conversas, a conversa aberta e um painel para consultar a fonte. A disposição acompanha a largura do próprio contêiner, independentemente da janela do navegador. Assim, a área também funciona dentro de outra página ou em uma barra lateral. Os estilos estão em `core.css` e o script em `core.js`, sem arquivos adicionais para carregar.

## Exemplo

:::example {id="guide/workspace/overview" label="Lista, conversa e painel"}
:::

## Marcação

As regiões são filhas diretas de `.sf-workspace` na ordem indicada abaixo. Todas são opcionais. A marcação determina a ordem de leitura e de navegação com `Tab`. A área de trabalho ocupa a altura do elemento pai e cada região tem sua própria rolagem.

- `.sf-workspace-rail` é a barra de navegação;
- `.sf-workspace-list` é a lista;
- `.sf-workspace-main` é a área principal e contém o botão `.sf-workspace-back`;
- `.sf-workspace-panel` é o painel.

## Como o layout se adapta à largura

| Largura do contêiner | O que aparece na tela |
|:---|:---|
| A partir do limite largo (64rem) | Barra de navegação, lista, área principal e painel aberto lado a lado |
| A partir do limite médio (40rem) | Barra de navegação, lista e área principal. O painel aberto se sobrepõe ao conteúdo |
| Abaixo do limite médio | Lista com a barra de navegação ou área principal. O painel aberto se sobrepõe ao conteúdo |

As classes definem os limites porque a consulta de contêiner não lê variáveis. Para o limite médio, use `sf-workspace--split-g6`, `-h0`, `-h2` ou `-h4` (32, 40, 48 ou 56rem, com `h0` como padrão). Para o limite largo, use `sf-workspace--wide-h4`, `-h6`, `-h8`, `-i0` ou `-i2` (56, 64, 72, 80 ou 96rem, com `h6` como padrão). O limite médio deve ser menor que o largo.

As variáveis públicas controlam as larguras e a apresentação das regiões:

| Variável | Padrão | O que define |
|:---|:---|:---|
| `--sf-workspace-rail` | `auto` | Largura da barra de navegação. Por padrão, acompanha o conteúdo |
| `--sf-workspace-list` | `var(--sf-g0)`, 20rem | Largura da lista ao lado da área principal |
| `--sf-workspace-panel` | `var(--sf-g1)`, 22rem | Largura do painel, tanto em coluna quanto sobreposto |
| `--sf-workspace-gap` | `var(--sf-0)` | Espaçamento entre as regiões |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | Cor da linha divisória entre as regiões |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | Cor de fundo do painel sobreposto |

A área principal ocupa o espaço restante. Em um documento com escrita da direita para a esquerda, a barra de navegação fica à direita e o painel entra pela esquerda.

## Estado

Os atributos de `.sf-workspace` definem o estado:

- `data-sf-workspace-view="list"` ou `"main"` escolhe qual região aparece no contêiner estreito. O padrão é a lista. A partir da largura média, o atributo não tem efeito.
- `data-sf-workspace-panel="open"` abre o painel. Sem esse atributo, o painel fica oculto em todas as larguras. Se o painel estiver aberto, continuará aberto quando a largura mudar.
- `data-sf-workspace-list="hidden"` oculta a lista em todas as larguras. Use-o, por exemplo, para mostrar uma única conversa em um painel lateral. Nesse caso, o botão Voltar também fica oculto.

## Layout estreito e botão Voltar

`.sf-workspace-back` só aparece em um contêiner estreito quando a área principal está visível e é possível voltar. O clique exibe a lista automaticamente. Para tratar o clique no seu código, chame `preventDefault()`.

Marque a linha da lista que está aberta com `aria-current`. Ao voltar à lista, o foco irá para essa linha. Ao abrir a área principal, o foco irá para o botão Voltar. O foco só muda quando a região que o continha fica oculta.

## Painel sobreposto

Abaixo do limite largo, o painel aberto desliza sobre a área principal e o restante da área de trabalho fica escurecido. Enquanto está sobreposto, ele se comporta como um [painel deslizante](/pt-br/smart/overlays/drawer/):

- o foco se move para dentro do painel;
- as outras regiões ficam inativas (`inert`) e a tecla `Tab` mantém o foco no painel;
- clicar no fundo escurecido fecha o painel. `Escape` também o fecha quando ele ocupa a camada superior;
- ao fechar o painel, o foco volta ao elemento que o abriu.

Com `prefers-reduced-motion: reduce`, o painel aparece sem animação.

## Uso em um script

```js
const workspace = SF.workspace(element);
workspace.show('main');   // ou 'list'
workspace.panel(true);    // abrir; panel(false) fecha e panel() alterna
workspace.view;           // 'list' ou 'main'
workspace.panelOpen;      // true ou false
workspace.layout;         // 'narrow', 'split' ou 'wide'
```

Os atributos têm o mesmo efeito. O núcleo observa as mudanças em cada `.sf-workspace`. Se uma área de trabalho for inserida posteriormente com o painel já aberto, o núcleo a detectará na primeira mudança de atributo, no primeiro clique ou na primeira chamada a `SF.workspace(element)`. Nessa situação, chame a função ao inserir a área. O núcleo não monitora áreas de trabalho dentro de um DOM de sombra.

Os eventos abaixo se propagam a partir do elemento, independentemente de como o estado mudou:

- `sf-workspace-view` envia `detail: {view}` quando a visualização muda;
- `sf-workspace-panel` envia `detail: {open}` quando o painel abre ou fecha. Alternar entre a coluna e o painel sobreposto, por si só, não dispara o evento.

No exemplo, os botões chamam `show()` e `panel()`. A linha sob a área de trabalho lê `view`, `panelOpen` e `layout`, e o log mostra os eventos. Reduza a largura com o botão de tamanho: na versão estreita, apenas uma tela fica visível por vez e o painel se abre sobre ela.

:::example {id="guide/workspace/script" label="Controlar o espaço de trabalho por script" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
