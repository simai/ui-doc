---
title: "Espaçamento entre itens"
description: "Defina as lacunas entre itens da grade ou flex usando a escala de espaçamento Framework."
---

# Espaçamento entre itens

As classes `gap-*`, `col-gap-*` e `row-gap-*` estabelecem lacunas entre itens flex ou grid em ambos os eixos ou em um eixo usando a escala de espaçamento. Use-os no lugar das margens de itens para adicionar espaço apenas entre vizinhos e manter as bordas do contêiner claras.

## Exemplo

### Escala

A grade tem quatro colunas e duas linhas. A etiqueta acima de cada exemplo mostra a classe do contêiner.

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### Machados

O `col-gap-*` define o intervalo entre colunas e o `row-gap-*` define o intervalo entre linhas. Combinar com o `gap-*` para sobrepor um eixo. Os intervalos funcionam da mesma forma em um contêiner flexível de quebra de linha.

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4, row-gap-4, gap-1 col-gap-6, and a flex container"}
:::

### Largura da porta de visualização

Um prefixo de largura aplica a classe nessa largura da janela e acima. Redimensione o visor. As lacunas aumentam a partir do `md` e novamente a partir do `lg`.

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## Classes

| Classe | CSS | Valores |
| :--- | :--- | :--- |
| `gap-{value}` | `gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{value}` | `column-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{value}` | `row-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Para nomes de classes anteriores neste módulo e suas substituições, consulte [Atualizar um projeto](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes).

[Condições](/pt-br/guide/utilities/conditions/): larguras da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nenhuma variante de estado. Exemplo: `sm:gap-0`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os seguintes tokens do tema. Mudar um símbolo afeta cada classe, componente e configuração de tema que o usa. Defina o símbolo no seu tema do projeto. Veja o [Todos os tokens](/pt-br/guide/colour/all-tokens/) para a lista completa.

| Variável | Valor padrão |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partir de lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir de lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir de lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir de lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir de lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir de lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir de lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir de lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partir de lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir de lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir de lg: var(--sf-e0)` |

Escapar da barra no seletor de classe CSS como `var(--sf-space-1\/4)`.

## Como usar

### Escala

A escala usa os símbolos `--sf-space-*`. A maioria dos passos aumentam do `lg`.

| Classe | Abaixo do `lg` | A partir do `lg` |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

Os valores mostrados assumem `1rem = 16px`. Abaixo do `lg`, os passos adjacentes têm valores iguais nestes pares: `1/3` e `1/2`, `2` e `3`, `5` e `6`.

### A lacuna global e o eixo sobrepõem-se

Na mesma condição, a classe específica do eixo tem prioridade. Com o `gap-1 col-gap-6`, a lacuna da linha é o passo `1` e a lacuna da coluna é o passo `6`, independentemente da ordem da classe. Evite definir valores diferentes para o mesmo eixo, como no `col-gap-2 col-gap-6`.

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- espaçamento de nível 2 entre colunas e de nível 4 entre linhas -->
</div>
```

### Aliás

- O `g-*` é equivalente ao `gap-*`.
- `gap-x-*` e `g-x-*` são equivalentes a `col-gap-*`.
- `gap-y-*` e `g-y-*` são equivalentes a `row-gap-*`.

Use `gap-*`, `col-gap-*` e `row-gap-*` no marcador.

## Limitações

- As lacunas aparecem apenas entre os itens. Use as classes de espaçamento interno `p-*` para espaço em torno das bordas do contêiner.
- A escala não tem valores negativos. As lacunas permanecem iguais independentemente da direção de escrita, incluindo com o `dir="rtl"`.
- O `col-gap-*` define o `column-gap`, que também controla o espaço entre colunas no texto de várias colunas.

## Veja também

- [Modelo de colunas da grade](/pt-br/utilities/grid/grid-template-columns/)
- [Quebra de linha no flexbox](/pt-br/utilities/flex/flex-wrap/)
- [Espaçamento](/pt-br/guide/size-and-type/spacing/)
