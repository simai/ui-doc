---
title: "Referência de espaçamento"
description: "Consulte os valores de cada nível de --sf-space-* em dispositivos móveis e computadores, expressos em primitivas da escala e em pixels."
---

# Referência de espaçamento

A escala de espaçamento é responsiva. Um nível pode ter valor menor em telas estreitas do que em telas largas. Todos os valores vêm da [escala de tamanho primitiva](/pt-br/guide/size-and-type/scales/#unidade-básica-e-escala-primitiva).

No desktop, o espaçamento de nível `1` e o tamanho de fonte padrão são de 16 px. No celular, o espaçamento é de 12 px e a fonte é de 14 px. Os nomes dos níveis inferiores usam frações, e os dos superiores usam números inteiros.

## Quando usar

Consulte a distância correspondente a um nível ou encontre o nível que equivale a uma medida do design.

## Exemplo

`--sf-space-1` mede 12 pixels em telas estreitas e 16 em telas largas. São os níveis `b2` e `b6` da mesma escala primitiva.

```css
.card {
    padding: var(--sf-space-1);
}
```

## Valores

Os valores em pixels pressupõem `1rem = 16px`. As colunas mudam no ponto de interrupção `lg` (60rem).

| Nível | Abaixo do `lg` | | Em ou acima do `lg` | |
| :--- | :--- | ---: | :--- | ---: |
| `--sf-space-0` | `0` | 0px | `0` | 0px |
| `--sf-space-1/4` | `var(--sf-a4)` | 4px | `var(--sf-a4)` | 4px |
| `--sf-space-1/3` | `var(--sf-a8)` | 8px | `var(--sf-a8)` | 8px |
| `--sf-space-1/2` | `var(--sf-a8)` | 8px | `var(--sf-b2)` | 12px |
| `--sf-space-1` | `var(--sf-b2)` | 12px | `var(--sf-b6)` | 16px |
| `--sf-space-2` | `var(--sf-b6)` | 16px | `var(--sf-c0)` | 20px |
| `--sf-space-3` | `var(--sf-b6)` | 16px | `var(--sf-c2)` | 24px |
| `--sf-space-4` | `var(--sf-c2)` | 24px | `var(--sf-c6)` | 32px |
| `--sf-space-5` | `var(--sf-c6)` | 32px | `var(--sf-d0)` | 40px |
| `--sf-space-6` | `var(--sf-c6)` | 32px | `var(--sf-d2)` | 48px |
| `--sf-space-7` | `var(--sf-d0)` | 40px | `var(--sf-d6)` | 64px |
| `--sf-space-8` | `var(--sf-d2)` | 48px | `var(--sf-e0)` | 80px |

## Erros comuns

Use o próprio nível nos estilos. Valores fixos em pixels não acompanham a mudança de largura da tela. Adicionar uma escala numérica própria obriga o projeto a manter duas escalas de espaçamento sincronizadas.
