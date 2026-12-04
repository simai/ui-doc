---
title: "Gradientes"
description: "Aplique seis efeitos de gradiente a elementos da página, incluindo brilhos, fundos suaves, banners, capas, legendas e bordas esmaecidas."
---

# Gradientes

Use gradientes para destacar partes de uma página enquanto mantém o texto legível. Adicione um brilho atrás de um bloco de destaque, um tinte sutil sob um cabeçalho de seção, um banner colorido de preços, uma capa de textos de exemplo, um grim atrás de uma legenda de foto ou uma borda desvanecida em texto longo. Cada tratamento leva uma classe `gradient-<type>`. Seus tons de paleta e passos de opacidade adaptam-se a temas claros e escuros. O gradiente fica sobre o fundo sólido do elemento.

Para gradientes com paradas personalizadas, consulte [Tipo de gradiente](/pt-br/utilities/background/background-gradient-type/) e [Pontos de cor do gradiente](/pt-br/utilities/background/background-gradient-stops/).

## Exemplo

### Seis tipos

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### Cor e direção

Defina a cor principal com `gradient-color-<hue>`, a segunda cor com `gradient-to-<hue>`, e a direção com `gradient-dir-<side>`. As cores padrão são as cores primárias e terciárias do tema.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### Força

Os tratamentos translúcidos (`gradient-glow` e `gradient-tint`) têm quatro níveis de opacidade: 8, 12, 16 (o padrão), e 24. Use 8 ou 12 atrás do texto.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### Legenda sobre uma imagem

O `gradient-scrim` escurece gradualmente o fundo de uma foto para manter uma legenda branca lígível. O `gradient-scrim-plate` fornece um fundo escuro sólido para uma legenda curta.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim e gradient-scrim-plate"}
:::

## Classes

| Classe | Comportamento |
|:---|:---|
| `gradient-glow` | Dois parches de cor suaves e translúcidos nos cantos superiores para heróis e estados vazios |
| `gradient-glow-spot` | Com o `gradient-glow`, desenhar um ponto redondo (`--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size`) |
| `gradient-tint` | Teor translúcido que começa em uma borda e desvanece mais de `--sf-gradient--tint-size` |
| `gradient-duo` | gradiente opaco entre dois tons. Texto, ícones e botões dentro usam automaticamente branco |
| `gradient-cover` | Gradiente de um único matiz com texto em um tom correspondente para as capas dos textos de exemplo. Luz no tema da luz e escuridão no tema escuro |
| `gradient-scrim` | Escura a área atrás de uma legenda branca em uma imagem |
| `gradient-scrim-plate` | Com o `gradient-scrim`, desenhar uma placa escura sólida no lugar do gradiente |
| `gradient-fade` | Máscara que desvanece um elemento borda acima do `--sf-gradient--fade-size` |
| `gradient-text` | Preenche o texto com um gradiente |
| `gradient-color-<hue>` | Cor principal: `primary`, `secondary`, `tertiary`, ou um tono de paleta (`red` a `gray`). Equivalente a `sf-hue-<hue>` |
| `gradient-to-<hue>` | Cor do segundo gradiente |
| `gradient-strength-8`, `-12`, `-16`, `-24` | Força dos tratamentos translúcidos |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Direção do gradiente |

## Variáveis

| Variável | Controles |
|:---|:---|
| `--sf-gradient--angle` | ângulo de gradiente. As classes `gradient-dir-*` mudam este valor |
| `--sf-gradient--strength` | Força dos tratamentos translúcidos, padrão 16 |
| `--sf-gradient--tint-size` | Distância sobre a qual o `gradient-tint` desvanece |
| `--sf-gradient--fade-size` | Largura da borda de desvanecimento para `gradient-fade` |
| `--sf-gradient--scrim-ramp` | Altura da transição gradual em `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | Posição e tamanho do patch `gradient-glow-spot` |

## Como usar

| Usar o caso | Classe |
|:---|:---|
| Herói ou estado vazio | `gradient-glow` |
| Carteira de cabeçalho ou configurações da seção | `gradient-tint` |
| Preço colorido ou banner de chamada para ação | `gradient-duo` |
| Cobertura sem foto ou marcador de espaço com pelo menos 64 px de largura | `gradient-cover` |
| Legenda sobre uma foto | `gradient-scrim` |
| Sugere que o texto truncado continua | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## Limitações

- Um gradiente define o `background-image`, substituindo qualquer imagem de fundo no mesmo elemento. Coloque a foto em um elemento separado abaixo do `gradient-scrim`.
- Os tratamentos translúcidos desenham o fundo do elemento. Dê-lhe um fundo sólido, como `bg-surface-page` ou `bg-surface-container`.
- Mantenha os avatares planos. Use o `gradient-cover` para marcadores de localização 64 px ou maiores.

## Veja também

- [Tipo de gradiente](/pt-br/utilities/background/background-gradient-type/)
- [Pontos de cor do gradiente](/pt-br/utilities/background/background-gradient-stops/)
- [Cor de fundo](/pt-br/utilities/background/background-color/)
