---
title: "Indicador de status"
description: "Indique disponibilidade, atividade ou resultado com um ponto colorido."
profile: reference
---

# Indicador de status

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Um ponto colorido indica a disponibilidade de uma pessoa ou serviço, uma operação em andamento ou seu resultado. Use-o em linhas de listas e em outros locais onde um [distintivo](/pt-br/components/feedback/badges/) com texto ocuparia espaço demais.

## Exemplo

:::example {id="components/dot/basic" label="Ponto ao lado do rótulo"}
:::

## Marcação

A marcação mínima do exemplo consiste em um bloco `sf-dot` com um `sf-dot-item`.

- `sf-dot` é um contêiner em linha com as dimensões do círculo, sem espaçamento adicional. Defina nele o tamanho, o status e a forma.
- Coloque o rótulo em `sf-dot` depois de `sf-dot-item`. A distância entre eles é de 12 px, ou 8 px em áreas compactas e em celulares. Oculte `sf-dot-item` dos leitores de tela para que anunciem o rótulo.
- `sf-dot-item` desenha o ponto. Sem ele, o bloco fica vazio.
- Sem uma classe de status, o ponto usa a cor primária. O tamanho padrão é `1`.

## Variantes

### Status

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` • [referência da classe](#classes)

Defina a cor do ponto com `sf-dot--info`, `sf-dot--success`, `sf-dot--warning` ou `sf-dot--error` conforme o estado real do item. Use `sf-dot--neutral` na ausência de um status. Sem modificador, o ponto usa a cor primária do tema (`sf-dot--primary`). No tema padrão, essa cor é o mesmo azul de `info`. Por isso, declare `info` quando a finalidade for indicar o status.

:::example {id="components/dot/tones" label="Estados do indicador"}
:::

### Tamanho

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` • [referência da classe](#classes)

Os seis passos de tamanho controlam o diâmetro. Escolha o passo do texto ao lado. O ponto colorido sempre tem pelo menos 6 px de largura.

| Passo de tamanho | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
|:---|:---|:---|:---|:---|:---|:---|
| Diâmetro, px | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="Tamanhos do ponto"}
:::

### Formato

`sf-dot--ring`, `sf-dot--hollow` • [referência da classe](#classes)

A forma reforça o significado da cor. O ponto sólido padrão indica um item pronto, habilitado ou em um estado geral. Para marcar o item atual, use `sf-dot--ring`: um anel da mesma cor envolve o ponto, separado dele por uma faixa da cor de fundo. Use `sf-dot--hollow` para um item futuro ou para indicar ausência. Ele desenha um anel vazio com o mesmo diâmetro. Sem uma classe de status, o anel vazio é cinza.

:::example {id="components/dot/forms" label="Três formas de ponto"}
:::

## Acessibilidade

- Acrescente um rótulo visível ao lado do ponto para que o status possa ser entendido sem depender da cor. Marque o ponto decorativo com `aria-hidden="true"`.
- Se não houver rótulo visível, dê ao bloco `role="img"` e um nome acessível com `aria-label`. Oculte `sf-dot-item` com `aria-hidden="true"`.
- No modo de cores forçadas, o ponto usa a cor de texto do sistema e um contorno contrastante.

:::example {id="components/dot/label" label="Indicadores com nomes acessíveis"}
:::

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-dot` |
| Peças | `sf-dot-item` |
| Modificadores | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| Tamanhos | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

Os modificadores definem as variáveis internas usadas pelo componente. A tabela mostra como elas controlam sua aparência. Os nomes e a implementação podem mudar. Para personalizar um projeto, use os tokens compartilhados. Para ajustes internos, edite o template do componente inteligente (consulte [Variáveis de componentes](/pt-br/guide/components/what-is/#variáveis-do-componente)). Os valores padrão vêm da regra de base (`.sf-dot`). As variáveis sem padrão são definidas apenas pelos modificadores.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | Sem valor padrão. Definida por modificadores, como `.sf-dot .sf-dot-item`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## Veja também

- [Selos](/pt-br/components/feedback/badges/)
