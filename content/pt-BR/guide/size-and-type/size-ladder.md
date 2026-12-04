---
title: "Escala de tamanhos"
description: "Use os níveis de 1/3 a 3 da escala compartilhada para alinhar botões, campos, tags e linhas de lista."
---

# Escala de tamanhos

Botões, campos, tags e linhas de lista compartilham uma escala de `1/3` a `3`. No mesmo nível, têm a mesma altura e dimensões correspondentes em suas partes, o que permite alinhá-los sem ajustes.

**Os campos de formulário aceitam três níveis: `1/2`, `1` e `2`.** O campo renderiza `1/3` como `1/2` e `3` como `2` e emite um aviso no console. Para alinhar um botão ao campo, use o mesmo tamanho entre os aceitos. Veja [Tamanhos dos campos de formulário](#tamanhos-dos-campos-de-formulário).

## Regra

O `size` de um componente seleciona **um nível da mesma escala**: `1/3`, `1/2`, `1`, `2` ou `3`. Botões, campos, listas suspensas, tags e linhas de lista no mesmo nível têm a mesma altura de linha. Para campos, isso vale nos três níveis aceitos. Um campo e um botão no tamanho `1` se alinham, e uma linha de lista no tamanho `1` tem a mesma altura de um controle `1`.

- Use a escala compartilhada para cada componente.

## Como calcular a altura dos controles

Adicione a altura de linha e o espaçamento interno vertical em ambos os lados:

```text
control height = line height + 2 × vertical padding
```

A borda cabe **dentro** da altura resultante. Um controle no nível `S` usa a altura de linha do texto daquele nível. Um botão no tamanho `1`, por exemplo, usa a altura de linha do texto de tamanho `1`.

| Nível | Altura da linha (móvel / desktop) | Altura de controle (móvel / desktop) | Toque |
|:---|---:|---:|:---|
| `1/3` | 16 / 16 | 24 / 28 | `--sf-ui-1/3--control-height` |
| `1/2` | 16 / 20 | 28 / 32 | `--sf-ui-1/2--control-height` |
| `1` | 20 / 24 | 36 / 40 | `--sf-ui-1--control-height` |
| `2` | 24 / 28 | 44 / 48 | `--sf-ui-2--control-height` |
| `3` | 24 / 36 | 52 / 56 | `--sf-ui-3--control-height` |

Os valores pressupõem densidade normal e [altura padrão](#altura). O contrato permite uma diferença de até 0,5 pixel CSS na altura dos controles do mesmo nível e densidade. [Verificação da geometria do navegador](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) exigem correspondência exata.

## Altura

O tamanho determina as dimensões do conteúdo. A configuração independente `height` controla o espaço vertical ao redor e aceita quatro valores:

| `height` | Altura do desktop no tamanho `1` |
|:---|---:|
| `low` | 32 px |
| `default` (por omissão) | 40 px |
| `high` | 48 px |
| `highest` | 56 px |

Alterar a altura muda o espaçamento interno vertical e, portanto, a altura total. Texto e ícones conservam as dimensões definidas por `size`.

- **Controles com as mesmas configurações de tamanho e altura têm a mesma altura final.** Eles continuam alinhados.
- Para ampliar também o conteúdo, escolha um tamanho maior. Use `highest` apenas quando quiser mais espaçamento interno.

Use `height` em um controle isolado. Para compactar uma região ou um aplicativo inteiro, use [`data-sf-density="compact"`](/pt-br/guide/size-and-type/density/) e reduza os componentes em um nível.

[botão inteligente](/pt-br/smart/actions/buttons/#altura) aceita o atributo `height`. [botão baseado em classes](/pt-br/components/actions/buttons/#altura) usa `sf-button--height-low`, `sf-button--height-high` ou `sf-button--height-highest`.

## As partes do componente usam o mesmo nível

A escala determina as dimensões de cada peça. Para o passo `S`:

| Parte | Tamanho |
|:---|:---|
| Altura da linha de texto `L` | `--sf-text--height-S` |
| Altura de controle `H` | `--sf-ui-S--control-height` |
| Icone, avatar, ponto de cor, caixa de seleção, seta ou marca de seleção | `L` |
| Bandeira (imagem retangular) | `3/4 · L`, o tamanho óptico de um glifo de ícone |
| Intervalo entre uma imagem e seu rótulo | `--sf-ui-S--text-space-x` |
| Espaçamento interno horizontal | `--sf-ui-S--space-x` |

No desktop, no nível `1`, a linha e as imagens medem 24 px de altura dentro de um controle de 40 px.

- **Mantenha o tamanho especificado para cada parte.** Se uma imagem não couber, confira o espaçamento interno. Reduzi-la pode deixar o mesmo ícone 2 px menor que o vizinho.

## Tamanhos dos campos de formulário

Campos de texto, áreas de texto, listas suspensas, campos de quantidade, códigos de verificação, telefones com código do país, uploads de arquivo e seletores de data aceitam três níveis: `1/2` (32 px), `1` (40 px) e `2` (48 px) no desktop. No nível `1/3`, falta espaço para tags, avatares e botões de limpeza, e os alvos ficam com menos de 24 px.

Um campo com `1/3` é renderizado em `1/2`, e um campo com `3`, em `2`. O componente emite um único aviso no console. Botões comuns e de ícone, tags, emblemas e linhas de lista aceitam a escala completa porque também são usados fora dos campos.

## Veja também

- [Espaçamento interno dos controles e eixos de alinhamento compartilhados](/pt-br/guide/size-and-type/spacing/#espaçamento-interno-dos-controles-e-eixos-de-alinhamento-compartilhados) — espaçamento e alinhamento dentro dos controles.
- [Padrões e verificações de geometria](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) — requisitos de geometria e medições.
- [O que conta como uma configuração](/pt-br/guide/components/settings/#comportamento-atributos-html-e-configurações-específicas) — classes de densidade.
- [Uma escala de tamanhos para todos os componentes](/pt-br/guide/components/settings/#uma-escala-de-tamanhos-para-todos-os-componentes) — como os componentes usam a escala.
- [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/) — alturas de controle e linha em cada passo e densidade.
- [Densidade](/pt-br/guide/size-and-type/density/) — regiões compactas usando `data-sf-density`.
