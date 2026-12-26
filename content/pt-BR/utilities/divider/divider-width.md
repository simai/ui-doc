---
title: "Largura do divisor"
description: "Desenhe linhas entre itens adjacentes em uma lista ou linha e defina a sua largura."
---

# Largura do divisor

Aplicar `divider-y-{n}` ou `divider-x-{n}` a um contêiner para desenhar linhas entre elementos filhos adjacentes. Use o `divider-y-*` entre itens em uma coluna e o `divider-x-*` entre itens em uma linha. Em listas, menus ou grupos de botão, isto salva adicionando bordas a itens individuais.

## Exemplo

### Entre itens em uma coluna

Cada lista mostra a sua classe de largura do contêiner abaixo. A classe `divider-outline` define a cor.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### Entre itens em uma linha

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### Ordem reversa

Num contêiner com ordem reversa (`flex-col-reverse`), a linha aparece do lado errado, deixando uma linha extra acima do item superior. Use o `divider-y-reverse` para mover as linhas para o lado oposto.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## Como usar

### Escala

| Classe | Largura em `1rem = 16px` |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### Posição da linha

Cada elemento filho visível após o primeiro recebe uma borda no topo com `divider-y-*` ou no início em linha para `divider-x-*`. As elementos filhos com o atributo `hidden` são ignoradas. Use `divider-y-reverse` ou `divider-x-reverse` para colocar a borda no final inferior ou inline, respectivamente.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Perfil</li>
  <li class="p-y-2">Notificações</li>
  <li class="p-y-2">Segurança</li>
</ul>
```

### Cor e estilo

Por padrão, a linha usa a cor do texto. Use as classes [cor do divisor](/pt-br/utilities/divider/divider-color/) para a sua cor e [Estilo de divisor](/pt-br/utilities/divider/divider-style/) para o seu estilo de linha.

Cada classe também tem um nome `divide-`. Por exemplo, o `divide-y-1` é equivalente ao `divider-y-1`. Use o `divider-` no marcador.

### Classes de divisores e divisores Core e não-ninguém

Duas classes ligam ou desligam os divisores sem classes de largura e cor separadas. Como as classes da escala, elas se aplicam ao contêiner e afetam cada elemento filho visível depois do primeiro.

| Classe | CSS para itens após o primeiro |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

O `divider` desenha uma linha de um pixel na cor da borda da superfície. O `divider-none` limpa as larguras do item, removendo os divisores. Estas classes não têm prefixos da janela ou estado.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">Perfil</li>
  <li class="p-y-2">Notificações</li>
</ul>
```

## Limitações

- Nesta versão, o `divider-y-0` e o `divider-x-0` desenham uma linha na largura média do navegador (cerca de 3px) porque o valor sem unidade gerado não é válido. Use o `divider-none` para remover as linhas.
- A classe central `divider` desenha um limite de 1px em cada lado de cada item após o primeiro. Para uma linha apenas entre os itens, use `divider-y-1` ou `divider-x-1` com uma classe de cores.
- O divisor conta para o tamanho do item.
- Esta família não tem prefixos de ponto de quebra ou estado.

## Veja também

- [Cor do divisor](/pt-br/utilities/divider/divider-color/)
- [Estilo do divisor](/pt-br/utilities/divider/divider-style/)
- [Opacidade do divisor](/pt-br/utilities/divider/divider-opacity/)
- [Largura da borda](/pt-br/utilities/border/border-width/)
