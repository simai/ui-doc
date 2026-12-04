---
title: "Espaçamento entre elementos irmãos"
description: "Estas classes estão obsoletas e continuarão disponíveis até 2027-01-01. Use os utilitários gap na nova marcação."
---

# Espaçamento entre elementos irmãos

O SIMAI Framework está descontinuando as classes `space-x-*` (C212 (4)). Elas continuam funcionando até 2027-01-01. O Loader registra o primeiro uso em cada página em `SF.deprecations`. Evite essas classes em novas marcações.

Defina o `gap-x-N` ou o `gap-y-N` no contêiner flexível ou de grade pai para espaçar os filhos. As classes `space-x-reverse` e `space-y-reverse` se aposentam ao mesmo tempo. Veja o [Espaçamento entre itens](/pt-br/utilities/grid-and-flexbox-utilities/gap/).

## Classes

| Classe | CSS | Valores |
|:---|:---|:---|

Veja o [Nomes de classes anteriores](/pt-br/guide/connection/updating/#nomes-anteriores-de-classes) para nomes antigos e suas substituições.

O [condições](/pt-br/guide/utilities/conditions/) suportado são os prefixos da janela `sm:`, `md:`, `lg:`, `xl:` e `xxl:`, como em `sm:space-x-0`. Esta família não tem variantes de estado.

As classes e variáveis vêm da CSS da versão e são atualizadas com ela.

## Variáveis

Estas classes usam os tokens do tema listados abaixo. Alterar um token afeta todas as classes, componentes e regras do tema que o utilizam. Defina seu valor no tema do projeto. Consulte [Todos os tokens](/pt-br/guide/colour/all-tokens/).

| Variável | Valor padrão |
|:---|:---|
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

Escape de barras em nomes de variáveis CSS, como em `var(--sf-space-1\/4)`.
