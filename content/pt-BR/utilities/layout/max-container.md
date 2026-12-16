---
title: "Largura máxima do contêiner"
description: "Defina uma largura máxima para contêineres aninhados em telas largas, substituindo os limites dos pontos de quebra."
---

# Largura máxima do contêiner

Aplique `max-container-{1–8}` a um elemento ancestral para alterar a largura máxima dos elementos [`container`](/pt-br/utilities/layout/container/) que ele contém. Isso permite que uma página ou seção fique mais estreita ou mais larga que o contêiner padrão em telas grandes.

## Exemplo

O contorno marcado marca o elemento `max-container-*`. O preenchimento marca o `container m-inline-auto` ninhado. Alivie o visor para `lg` ou acima para ver o limite entrar em vigor. Abaixo do `lg`, os três contêineres têm a mesma largura.

:::example {id="utilities/layout/max-container" label="container inside max-container-1 e max-container-8"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; a partir de lg: max-width: var(--sf-container-8--size-max)` | — |

[Condições](/pt-br/guide/utilities/conditions/). Estas classes não aceitam prefixos de largura da janela nem de estado.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-container-1--size-max` | `a partir de lg: var(--sf-h5)` |
| `--sf-container-2--size-max` | `a partir de lg: var(--sf-h6)` |
| `--sf-container-3--size-max` | `a partir de lg: var(--sf-h8)` |
| `--sf-container-4--size-max` | `a partir de lg: var(--sf-i0)` |
| `--sf-container-5--size-max` | `a partir de lg: var(--sf-i1)` |
| `--sf-container-6--size-max` | `a partir de lg: var(--sf-i2)` |
| `--sf-container-7--size-max` | `a partir de lg: var(--sf-i3)` |
| `--sf-container-8--size-max` | `a partir de lg: var(--sf-i4)` |

## Como usar

### Como a classe funciona

O `max-container-{N}` atua em cada elemento aninhado com a classe `container`. Deixa o elemento que carrega a classe inalterada:

- Em cada largura da janela, ele define o `width: 100%`.
- De `lg` para cima, ele define o `max-width: var(--sf-container-{N}--size-max)` no lugar do limite do ponto de quebra do contêiner.

O contêiner mantém o seu espaçamento interno. Abaixo do `lg`, segue o tamanho habitual do ponto de quebra.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### Escolha um valor

Números mais elevados permitem contêineres mais amplos. Um limite abaixo da largura do ponto de quebra do contêiner reduz-o. Um limite mais alto permite que ele cresça além dessa largura. O `max-container-1` corresponde ao limite `lg`, o `max-container-3` corresponde ao `xl`, e o `max-container-4` corresponde ao `xxl`. Os limites padrão são 60 rem para `1`, 64 rem para `2`, 72 rem para `3`, 80rem para `4`, 88rem para `5`, 96rem para `6`, 104rem para `7`, e 112rem para `8`. Para alterar estes tamanhos em todo o projeto, ajuste as variáveis `--sf-container-{N}--size-max` da tabela acima no seu tema.

## Limitações

- A classe alvo elementos com a classe simples `container`. Não tem efeito sobre os contêineres prefixos como o `md:container`.
- Esta classe não tem nenhum ponto de paragem ou variantes de estado. Por exemplo, não existe `md:max-container-4`.
- O ponto de quebra `lg` refere-se à largura da janela, independentemente da largura do antepassado.

## Veja também

- [Contêiner](/pt-br/utilities/layout/container/)
- [Largura máxima](/pt-br/utilities/sizes/max-width/)
