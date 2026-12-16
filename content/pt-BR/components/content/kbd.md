---
title: "Teclas"
description: "Mostre teclas e atalhos de teclado em instruções e dicas de contexto."
profile: reference
---

# Teclas

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Mostre a tecla ou combinação a pressionar com rótulos que reproduzem as teclas do teclado, como em “Pressione `Ctrl` + `S`”. Use-os em instruções, dicas e listas de atalhos.

## Exemplo

:::example {id="components/kbd/overview" label="Tecla no corpo do texto"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: um elemento semântico `<kbd>` contendo o nome da chave. Os estilos de componentes `<kbd>` sem uma classe. Aplicar o `sf-kbd` para a mesma aparência em outro elemento.

- Coloque cada chave em uma combinação no seu próprio `<kbd>`.
- Para atalhos que variam entre plataformas, forneça um único valor em `data-sf-shortcut` (`mod+k`). O componente exibe ⌘ no Mac e Ctrl nas demais plataformas. Escreva o nome de cada tecla como aparece no teclado, por exemplo `Esc` e `Enter`.
- O Loader detecta o `<kbd>` na página e carrega automaticamente os estilos e script.

## Variantes

### Combinação de teclas

`sf-kbd--group` • [Referência](#classes)

Há três formas de representar uma combinação. A mais simples usa elementos `<kbd>` separados pelo sinal “+”. Para representar a combinação com HTML nativo, coloque as teclas dentro de `<kbd>`. O elemento externo perde a borda e organiza as teclas em linha, com um pequeno espaço entre elas. Use `sf-kbd--group` para obter o mesmo efeito em um elemento sem filhos `<kbd>`.

:::example {id="components/kbd/group" label="Formas de escrever uma combinação de teclas"}
:::

### Combinações de teclas no texto

`data-sf-shortcut`

Em textos de ajuda como “Pressione … para pesquisar”, use a mesma sintaxe de `shortcut` dos botões e campos. Informe o atalho em `data-sf-shortcut` em um `<kbd>` vazio. O componente renderiza as teclas: `mod` aparece como ⌘ no Mac e Ctrl nas demais plataformas. No texto, as teclas ficam separadas sem o sinal “+”. Os leitores de tela recebem os nomes das teclas no idioma da página, como “Command K” e “Enter”. Os rótulos visíveis ficam ocultos para leitores de tela, dispensando `aria-label`. O script só carrega nas páginas que contêm esse tipo de `<kbd>`. O `<kbd>` vazio permanece oculto até ser preenchido.

:::example {id="components/kbd/shortcut" label="Atalhos no texto"}
:::

### Tecla quadrada

`sf-kbd--square` • [Referência](#classes)

Uma tecla de um único caractere, seja uma letra, um dígito ou um símbolo como `⌘`, é quadrada. Teclas com palavras (`Esc`, `Enter`) se ajustam ao texto. Para teclas que exibem apenas um símbolo, informe o nome com `aria-label`.

:::example {id="components/kbd/square" label="Teclas com um caractere ou uma palavra"}
:::

### Tamanho contextual

O tamanho das teclas depende do contexto. No texto, elas usam um passo abaixo do tamanho da fonte. Em um botão ou campo, usam um passo abaixo do tamanho do controle. Não há classe de tamanho própria.

| Contexto | Tapa de teclas / letras |
|:---|:---|
| Texto de 16/24 | 20 / 14 |
| Texto 14/20 | 16 / 12 |
| Tamanho 1/3 e 1/2 botões e campos | 16 / 12 |
| Tamanho 1 botões e campos | 20 / 14 |
| Tamanho 2 botões e campos | 24 / 16 |
| Tamanho 3 botões e campos | 28 / 20 |

A mesma regra aplica-se aos telefones e à densidade compacta usando as respectivas escalas. Uma tecla em linha fica no meio da linha de texto sem torná-la mais alta.

:::example {id="components/kbd/sizes" label="Teclas em três tamanhos de texto"}
:::

### Em botões e menus

`sf-kbd-join` • [Referência](#classes)

A aparência depende do contexto.

| Contexto | Aparência | Aparência |
|:---|:---|:---|
| Texto da página | `key` | Tapa com uma borda fina e uma borda inferior definida |
| Botão ou campo | `cap` | Tapa de teclado suave e sem bordas, colorida com a cor do texto do botão, legível mesmo em um botão preenchido |
| Menu, selecione lista ou dica de ferramentas | `plain` | Desembalar símbolos em uma cor silenciada no tamanho do texto da linha |

Sobrepasse a aparência contextual com `appearance="key"`, `"cap"` ou `"plain"` na chave ou grupo. A aparência explícita tem prioridade.

Em botões, coloque o atalho depois do rótulo, na parte `sf-button-shortcut` com `aria-hidden="true"`. O botão expõe o atalho por `aria-keyshortcuts`. Botões exibem as teclas com contorno. Menus, listas de seleção e dicas usam símbolos sem contorno. O sinal “+” pertence a `sf-kbd-join`: aparece em menus e fica oculto entre as teclas de um botão.

:::example {id="components/kbd/places" label="Atalho em um botão e em um menu"}
:::

## Acessibilidade

- O `<kbd>` identifica a entrada de teclado para tecnologia assistiva. A aplicação do `sf-kbd` a um elemento diferente fornece apenas a aparência.
- Os leitores de tela podem anunciar um símbolo como `⌘` ou `⇧` inexatamente. Inclua o nome da chave em palavras nas instruções, por exemplo, configurando o `aria-label="Command"` no elemento chave.
- Verifique se um atalho documentado funciona na plataforma a tampa de instruções.
- No modo de alto contraste, a borda da chave usa a cor do texto do sistema.

## Classes

| Item | Classes |
|:---|:---|
| Bloco | `sf-kbd` |
| Partes | `sf-kbd-join`, `sf-kbd-spoken` |
| Modificadores | `sf-kbd--group`, `sf-kbd--square` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`kbd`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-kbd-size` | Altura e largura mínima da tecla, tirada da altura da linha um passo abaixo do seu contexto. O contexto é o tamanho do botão ou campo, uma classe de texto ou corpo do texto por padrão. | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | Espaçamento interno horizontal em torno da letra em um chip ou teclado. | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | Lacuna entre teclas em uma combinação renderizada como chips ou teclados. | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | Tamanho de letras chave, um passo abaixo do seu contexto. O contexto é o tamanho do botão ou campo, uma classe de texto, ou corpo do texto por padrão. | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | Fonte para fichas e teclados. | `var(--sf-text--family)` |
| `--sf-kbd-radius` | Raio de canto para chips e teclados. | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | Chip preencher dentro de um botão ou campo, misturado com a cor do texto circundante. | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | As letras de tecla dentro de um botão ou campo usam a cor de texto ao redor para pelo menos 4.5:1 contraste com a tecla em cada variante `sf-button`. | `currentColor` |
| `--sf-kbd-border-color` | Borda de teclado e borda inferior no texto. | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | Cor dos símbolos desempalhados em um menu ou selecione a lista. | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-kbd`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-kbd--inline-size` | Sem valor padrão. Definida por modificadores, como `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)`: `var(--sf-kbd--size)` | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | Sem valor padrão. Definida por modificadores, como `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-padding-inline, var(--sf-space-1/4))` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | Sem valor padrão. Definida por modificadores, como `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))` | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | Sem valor padrão. Definida por modificadores, como `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-kbd--step-size` | Sem valor padrão. Definida por modificadores, como `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-height-1/2)` | `--sf-kbd--size`, `line-height` |

## Veja também

- [Dicas de ferramentas](/pt-br/components/overlays-media/tooltip/)
