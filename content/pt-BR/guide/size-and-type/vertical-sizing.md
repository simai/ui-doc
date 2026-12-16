---
title: "Referência de dimensionamento vertical"
description: "Consulte os valores de tamanho de fonte, altura de linha, espaçamento e controles para dispositivos móveis e computadores."
---

# Referência de dimensionamento vertical

As tabelas apresentam os valores gerados pelo [sistema de dimensionamento responsivo](/pt-br/guide/size-and-type/adaptive-sizing/).

Os valores correspondem aos tokens da distribuição: `--sf-text--size-*` para o tamanho de fonte, `--sf-text--height-*` para a altura de linha e `--sf-space-*` para o espaçamento. Veja a lista completa em [Todas as variáveis](/pt-br/guide/colour/all-tokens/).

## Escala primitiva de A a I

| Gama | Início | Incremento | Passos | Último valor |
| --- | --- | --- | --- | --- |
| A | 0 px | 1 px | 10 | 9 px |
| B | 10 px | 1 px | 10 | 19 px |
| C | 20 px | 2 px | 10 | 38 px |
| D | 40 px | 4 px | 10 | 76 px |
| E | 80 px | 8 px | 10 | 152 px |
| F | 160 px | 16 px | 10 | 304 px |
| G | 320 px | 32 px | 10 | 608 px |
| H | 640 px | 64 px | 10 | 1216 px |
| I | 1280 px | 128 px | 10 | 2432 px |

## Tipografia

Em cada par, o primeiro valor corresponde a dispositivos móveis e o segundo, a computadores.

| Papel | Tamanho da fonte | Altura de linha |
| --- | --- | --- |
| 1/7 | a4 (4 px) / a4 (4 px) | Não atribuído |
| 1/6 | a6 (6 px) / a6 (6 px) | Não atribuído |
| 1/5 | a8 (8 px) / a8 (8 px) | Não atribuído |
| 1/4 | b0 (10 px) / b0 (10 px) | b2 (12 px) / b2 (12 px) |
| 1/3 | b2 (12 px) / b2 (12 px) | b6 (16 px) / b6 (16 px) |
| 1/2 | b2 (12 px) / b4 (14 px) | b6 (16 px) / c0 (20 px) |
| 1 | b4 (14 px) / b6 (16 px) | c0 (20 px) / c2 (24 px) |
| 2 | b6 (16 px) / c0 (20 px) | c2 (24 px) / c4 (28 px) |
| 3 | b8 (18 px) / c2 (24 px) | c2 (24 px) / c8 (36 px) |
| 4 | c0 (20 px) / c4 (28 px) | c4 (28 px) / d0 (40 px) |
| 5 | c1 (22 px) / c6 (32 px) | c6 (32 px) / d2 (48 px) |
| 6 | c2 (24 px) / c8 (36 px) | c8 (36 px) / d3 (52 px) |
| 7 | c4 (28 px) / d0 (40 px) | d0 (40 px) / d5 (60 px) |
| 8 | c6 (32 px) / d2 (48 px) | d2 (48 px) / d8 (72 px) |
| 9 | c8 (36 px) / d4 (56 px) | d3 (52 px) / e0 (80 px) |
| 10 | d0 (40 px) / d6 (64 px) | d5 (60 px) / e2 (96 px) |
| 11 | d1 (44 px) / d8 (72 px) | d6 (64 px) / e3 (104 px) |
| 12 | d2 (48 px) / e0 (80 px) | d8 (72 px) / e5 (120 px) |

## Espaçamento vertical

| Papel | Valor móvel / desktop |
| --- | --- |
| 0 | 0 (0 px) / 0 (0 px) |
| 1/4 | a4 (4 px) / a4 (4 px) |
| 1/3 | a8 (8 px) / a8 (8 px) |
| 1/2 | a8 (8 px) / b2 (12 px) |
| 1 | b2 (12 px) / b6 (16 px) |
| 2 | b6 (16 px) / c0 (20 px) |
| 3 | b6 (16 px) / c2 (24 px) |
| 4 | c2 (24 px) / c6 (32 px) |
| 5 | c6 (32 px) / d0 (40 px) |
| 6 | c6 (32 px) / d2 (48 px) |
| 7 | d0 (40 px) / d6 (64 px) |
| 8 | d2 (48 px) / e0 (80 px) |

## Alturas dos controles

A altura de um controle é a soma da altura de linha com os espaçamentos internos superior e inferior. A borda já cabe nessa altura. O [Configuração `height`](/pt-br/guide/size-and-type/size-ladder/#altura) determina o nível de espaçamento.

| `height` | Tamanho | Espaçamento interno vertical, móvel / desktop | Altura, móvel / desktop |
| --- | --- | --- | --- |
| `low` | 1/3 | a2 (2 px) / a4 (4 px) | 20 px / 24 px |
| `low` | 1/2 | a4 (4 px) / a4 (4 px) | 24 px / 28 px |
| `low` | 1 | a4 (4 px) / a4 (4 px) | 28 px / 32 px |
| `low` | 2 | a6 (6 px) / a6 (6 px) | 36 px / 40 px |
| `low` | 3 | b0 (10 px) / a6 (6 px) | 44 px / 48 px |
| `default` | 1/3 | a4 (4 px) / a6 (6 px) | 24 px / 28 px |
| `default` | 1/2 | a6 (6 px) / a6 (6 px) | 28 px / 32 px |
| `default` | 1 | a8 (8 px) / a8 (8 px) | 36 px / 40 px |
| `default` | 2 | b0 (10 px) / b0 (10 px) | 44 px / 48 px |
| `default` | 3 | b4 (14 px) / b0 (10 px) | 52 px / 56 px |
| `high` | 1/3 | a6 (6 px) / a8 (8 px) | 28 px / 32 px |
| `high` | 1/2 | b0 (10 px) / b0 (10 px) | 36 px / 40 px |
| `high` | 1 | b2 (12 px) / b2 (12 px) | 44 px / 48 px |
| `high` | 2 | b4 (14 px) / b4 (14 px) | 52 px / 56 px |
| `high` | 3 | c0 (20 px) / b6 (16 px) | 64 px / 68 px |
| `highest` | 1/3 | b0 (10 px) / b2 (12 px) | 36 px / 40 px |
| `highest` | 1/2 | b4 (14 px) / b4 (14 px) | 44 px / 48 px |
| `highest` | 1 | b6 (16 px) / b6 (16 px) | 52 px / 56 px |
| `highest` | 2 | c0 (20 px) / c0 (20 px) | 64 px / 68 px |
| `highest` | 3 | c3 (26 px) / c1 (22 px) | 76 px / 80 px |
