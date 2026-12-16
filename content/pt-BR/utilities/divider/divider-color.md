---
title: "Cor do divisor"
description: "Escolha uma cor semântica do tema para as divisórias entre elementos filhos adjacentes."
---

# Cor do divisor

Aplicar o `divider-{color}` a um contêiner para colorir as linhas desenhadas pelas classes [largura do divisor](/pt-br/utilities/divider/divider-width/). Use o `divider-outline-variant` para divisores sutis de listas, o `divider-outline` para linhas mais proeminentes e papéis de acento ou status quando a linha transmitir significado.

## Exemplo

### Papéis

Cada lista usa o `divider-y-2` e mostra a sua classe de cores abaixo.

:::example {id="utilities/divider/divider-color" label="Papéis de cor do divisor"}
:::

### Histórico

Com o prefixo `hover:`, a cor muda quando o ponteiro passa sobre o contêiner. Passe por cima da lista para tentar.

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

Consulte [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para ver as classes antigas e suas substitutas.

Condições ([como as condições funcionam](/pt-br/guide/utilities/conditions/)): largura da janela: nenhum; estados: `hover:`. Exemplo: `hover:divider-transparent`.

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Como usar

| Usar o caso | Classe |
| :--- | :--- |
| Divisores de listas ou menus sutilmente | `divider-outline-variant` |
| Linhas prominentes | `divider-outline` |
| Acentuação | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| Estado | `divider-error`, `divider-warning`, `divider-success` |
| Cor do texto do contêiner | `divider-current` |
| Linha invisível | `divider-transparent` |

Pare uma classe de cor com uma classe de largura para desenhar a linha.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Caixa de entrada</li>
  <li class="p-y-2">Enviados</li>
</ul>
```

Cada classe tem um nome `divide-`. Por exemplo, o `divide-primary` é equivalente ao `divider-primary`. Use o `divider-` no marcador.

## Limitações

- O `hover:` responde a passar por cima do contêiner como um todo.
- Esta família não tem prefixos da janela- width.

## Veja também

- [Largura do divisor](/pt-br/utilities/divider/divider-width/)
- [Opacidade do divisor](/pt-br/utilities/divider/divider-opacity/)
- [Cor da borda](/pt-br/utilities/border/border-color/)
