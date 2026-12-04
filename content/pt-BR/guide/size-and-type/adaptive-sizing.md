---
title: "Dimensionamento responsivo"
description: "Use os valores dos tokens para dispositivos móveis e computadores para dimensionar controles sem consultas de mídia específicas por componente."
---

# Dimensionamento responsivo

Um tamanho responsivo tem dois valores, um para dispositivos móveis e outro para computadores. O token alterna entre eles automaticamente, e o componente usa uma única regra de dimensionamento.

## Dois modos

O framework oferece dois modos, **móvel** e **desktop**. O ponto de interrupção da área de visualização é `60rem`, o mesmo usado pelo [prefixo `lg`](/pt-br/guide/utilities/conditions/#pontos-de-interrupção-da-área-de-visualização). Os tamanhos mudam uma única vez nesse ponto, sem valores intermediários.

Cada nível responsivo armazena um valor para dispositivos móveis e outro para computadores. O componente lê a variável do papel correspondente:

```css
.project-control {
    min-block-size: var(--sf-ui-1--control-height);
}
```

Quando o modo muda, o token assume o outro valor. A regra do componente continua a mesma.

- Evite regras de dimensionamento específicas de um componente em `@media`. Um ponto de interrupção próprio pode desalinhar o componente em relação aos vizinhos.

## O que muda

| Família | Nível | Móvel | Desktop |
|:---|:---|---:|---:|
| Tamanho da fonte | `--sf-text--size-1` | 14 px | 16 px |
| Altura de linha | `--sf-text--height-1` | 20 px | 24 px |
| Espaçamento | `--sf-space-1` | 12 px | 16 px |
| Espaçamento | `--sf-space-4` | 24 px | 32 px |
| Altura do controle | `--sf-ui-1--control-height` | 36 px | 40 px |
| Raio dos cantos | `--sf-radius-3` | 16 px | 24 px |

Nos níveis menores, os dois modos costumam ter o mesmo valor: `--sf-space-1/4` vale 4 px, e `--sf-text--size-1/3` vale 12 px. A diferença tende a crescer nos níveis maiores. Um título pode encolher no celular, mas o rótulo de um controle pode já estar no menor tamanho legível.

Consulte a [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/) para ver todos os pares de valores de dispositivos móveis e computadores. Para os níveis de espaçamento, consulte a [Referência de espaçamento](/pt-br/guide/size-and-type/spacing-scale/).

## Contrato de dimensionamento vertical

O contrato `simai.vertical-sizing` define em formato legível por máquina os valores de texto, espaçamento e altura dos controles em `src/core/contracts/adaptive-sizing.v1.json`, no código-fonte do framework. A compilação gera as variáveis a partir desse arquivo. A verificação `npm run adaptive-sizing:check` confirma que elas correspondem ao contrato.

- Faça as alterações no contrato. A compilação sobrescreve alterações manuais nos arquivos gerados.

O contrato abrange:

- O tamanho de fonte da raiz: `rem` do navegador tem o mesmo valor nos dois modos.
- O ponto de interrupção da área de visualização.
- O tamanho da fonte e a altura de linha.
- A altura e o espaçamento interno vertical dos controles.
- O espaçamento e o ritmo vertical.

As seguintes medidas podem variar entre componentes:

- Recuo dos níveis de um menu aninhado.
- Espaçamento interno horizontal.
- Largura do contêiner e margens da página.

Essas medidas também vêm das escalas. Quando é necessário um alinhamento exato, como entre um campo e sua lista suspensa, o [padrão de geometria](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) define a relação.

## Duas escalas de ícones

O tamanho de um ícone depende de onde ele aparece:

- Um **ícone independente** usa a escala fixa `--sf-icon-size-*`. Seu tamanho é igual nos dois modos.
- Um **ícone dentro de um controle** acompanha a [altura de linha do controle](/pt-br/guide/size-and-type/size-ladder/#as-partes-do-componente-usam-o-mesmo-nível). Em telas estreitas, diminui junto com o texto. Veja a regra e um exemplo em [Tamanhos dos ícones](/pt-br/guide/colour/design-tokens/#tamanhos-dos-ícones).

A escala fixa de ícones coincide com os tamanhos de fonte de desktop. Por exemplo, `--sf-icon-size-1` e `--sf-text--size-1` valem 16 px. Dentro de um controle, o ícone acompanha a altura de linha e fica maior que um ícone independente do mesmo nível. No tamanho `1` no desktop, o ícone do controle mede 24 px.

## Veja também

- [Escala de tamanhos](/pt-br/guide/size-and-type/size-ladder/) — altura dos controles em cada nível.
- [Padrões e verificações de geometria](/pt-br/guide/size-and-type/geometry/#padrões-e-verificações-de-geometria) — requisitos de geometria.
- [Pontos de interrupção da área de visualização](/pt-br/guide/utilities/conditions/#pontos-de-interrupção-da-área-de-visualização) — prefixos de largura da área de visualização.
- [Referência de dimensionamento vertical](/pt-br/guide/size-and-type/vertical-sizing/) — valores de cada nível para dispositivos móveis e computadores.
