---
title: "Controle deslizante de conteúdo"
description: "Apresente uma sequência de slides com setas, pontos de paginação e miniaturas."
---

# Controle deslizante de conteúdo

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

O componente mostra um slide de cada vez. O usuário pode avançar ou voltar com setas, pontos de paginação, miniaturas ou um gesto de arraste. Use-o para conteúdo que deve ser visto em sequência. Para comparar itens, coloque-os lado a lado.

Consulte [carrossel baseado em classes](/pt-br/components/overlays-media/slider/) para conhecer a marcação de base. `<sf-slider>` envolve os slides fornecidos e inicializa seu comportamento.

## Exemplo

:::example {id="smart-components/slider/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcação

Cada filho direto com `slot="slide"` se torna uma slide:

```html
<sf-slider>
  <article slot="slide">Primeiro slide</article>
  <article slot="slide">Segundo slide</article>
</sf-slider>
```

Mantenha o título, o texto e a ação de um cartão dentro de um único filho. Espaços em branco e comentários entre filhos não se tornam slides. Use `slide-class` para adicionar utilidades a cada wrapper do slide.

## Variantes

### Imagens e cartões

`root-class` • [referência](#atributos)

As duas variações de slider posicionam a navegação de forma diferente.

- **Imagens.** Use o padrão sem uma classe adicional. Setas e pontos aparecem acima da imagem em superfícies elevadas com sombras, mantendo os controles legíveis sobre qualquer foto. O slider reserva a proporção `ratio` a partir do primeiro desenho.
- **Cartões.** Use `root-class="sf-slider--content"` para notícias, avaliações ou produtos. Uma linha abaixo dos cartões exibe a posição no início e setas cinzas no final. O limite do próximo cartão indica mais conteúdo.

:::example {id="smart-components/slider/navigation-position" label="Imagens e cartões"}
:::

### Setas

`arrows`, `button-type`, `button-size` • [referência](#atributos)

`arrows` habilita as setas e está ativo por padrão. Sem `button-type`, são botões com ícones em cinza suave, pois a navegação é uma ação secundária. Escolha `primary`, `dark` ou `light` com `button-type`, e defina seu tamanho com `button-size`.

:::example {id="smart-components/slider/arrows" label="Variantes de seta"}
:::

### Pontos e contador

`dots`, `dots-type` • [referência](#atributos)

`dots` habilita indicadores de posição e está ativo por padrão. Os pontos têm 8 px de largura e o ponto atual expande para um "pilão" de 24 × 8 px. Até sete slides usam pontos. Oito ou mais usam um contador, como "2 / 12". Os pontos aparecem em uma superfície preenchida sobre imagens e sem superfície abaixo de cartões. Use `dots-type` para o fundo dos pontos em superfícies coloridas.

:::example {id="smart-components/slider/dots-type" label="Pontos e contador"}
:::

### Miniaturas

`thumbs`, `thumbs-class`, `thumb-class` • [referência](#atributos)

O `thumbs` adiciona uma faixa de miniaturas abaixo dos slides. Se um slide conter uma imagem ou vídeo, a miniatura exibe esse conteúdo multimídia. Caso contrário, ela usa uma cópia do slide. O `thumbs-class` e o `thumb-class` adicionam utilidades à faixa e às miniaturas individuais.

:::example {id="components/slider/smart-thumbnails" label="Slides com miniaturas"}
:::

### Reprodução em ciclo

`loop` • [referência](#atributos)

O `loop` permite que a navegação envolva os dois lados.

:::example {id="smart-components/slider/loop" label="Slides com início e fim ou em ciclo"}
:::

### Estilos

`slide-class`, `thumbs-class`, `thumb-class` • [referência](#atributos)

`root-class`, `slide-class`, `thumbs-class` e `thumb-class` aceitam utilidades do Framework SIMAI para roles de cor, espaçamento e raio de cantos. Umo cartão dentro de um quadro utiliza o raio do quadro menos seu preenchimento, com um mínimo de 4 px. Alterações de estilo preservam a slide atual e o foco.

:::example {id="components/slider/smart-customization" label="Estilos"}
:::

## Estados

### No primeiro ou no último slide

`loop` • [referência](#atributos)

Sem `loop`, o ícone anterior é desativado na primeira página e o ícone seguinte na última.

:::example {id="smart-components/slider/state-edge" label="Primeiro slide ativo"}
:::

## Comportamento

### Reprodução automática e pausa

`data-autoplay`, `data-autoplay-delay`

`data-autoplay="true"` habilita o autoplay. `data-autoplay-delay` define o atraso em milissegundos. O slider fornece um botão visível "Pare a rotação". O autoplay exige um controle de pausa visível. Após a parada, o botão exibe "Iniciar rotação". O foco entrando no slider interrompe o autoplay até que o usuário o reinicie. O passar o mouse e a mudança para outra aba do navegador o pausa temporariamente. Com a movimentação reduzida ativada, as transições são imediatas e o autoplay não inicia.

:::example {id="smart-components/slider/autoplay" label="Reprodução automática com pausa"}
:::

### Movimento

`space-between`, `speed` • [referência](#atributos)

Quando `space-between` e `speed` são omitidos, os tokens do Framework SIMAI determinam o espaçamento e a duração das transições. Valores numéricos do atributo sobrescrevem esses valores.

### Controle a partir do código

`slideNext()` e `slidePrev()` avançam e recuam. Mudar de slide dispara um evento `change` que se propaga. Em `event.detail`, `activeIndex` identifica a diapositiva atual, `previousIndex` a diapositiva anterior e `realIndex` a diapositiva excluindo cópias criadas por `loop`. Chame `refresh()` para recalcular o layout após redimensionar o contêiner.

:::example {id="smart-components/slider/from-code" label="Navegação por código" preview=sandbox log="change" log_open=false}
:::

## Acessibilidade

- O slider é uma região descrita como um carrossel. Navegadores de tela anunciam as slides como “slide, 2 de 5”. Defina `aria-label` com um nome como “Notícias da empresa”. O valor padrão é “Slides”.
- O botão de pausa sempre é visível. As mudanças automáticas de slide não são anunciadas.
- Os pontos compartilham um parada `Tab`. Aperte `←` ou `→` para alterar as slides.
- As setas são botões no pedido `Tab` com os nomes "slide anterior" e "slide seguinte". Os pontos são chamados "ir para o slide N".
- Os slides offscreen são ocultos do tecnologias de apoio e não recebem foco. Seus links e botões permanecem fora da ordem `Tab`.
- Manter informações importantes disponíveis fora do autoplay.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `button-type` | string | `secondary` | — | A aparência das setas: secundária (o padrão, os botões de ícone cinza silencioso: a chamada de dados não é uma ação principal, decisão C116; sobre uma imagem eles estão em placas popup com a sombra de sobreposição, sob os cartões são tonais na superfície, decisão C143), primária (cheia primária), escura (cheia na superfície), luz (fantasma na superfície). |
| `button-size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | O tamanho dos botões de seta, um tamanho `sf-icon-button`. |
| `dots` | booleano | sim | — | — |
| `dots-type` | string | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | A placa dos pontos por seu papel de cor. Não escrita (decisão C143): sobre uma imagem, uma placa de popup com sombra de sobreposição, abaixo de cartões sem placa; os pontos são de 8 px, o atual é um ovulo de 24 x 8, e a partir de oito slides, um contador “2 / 12” ocupa seu lugar. Escrita: primary-container (uma placa primary-container com pontos on-primary-container), primary (uma placa primary com pontos on-primary), surface-container (uma placa neutra elevada com pontos on-surface), surface-inverse (uma placa inversa com pontos on-surface-inverse). Palavras antigas, nomes antigos até 2027-01-01: primary-dark é primary-container, primary-light é primary, claro e limpo são surface-container, escuro é surface-inverse. |
| `dots-size` | string | `2` | `1`, `2` | O passo de tamanho dos pontos. |
| `thumbs` | booleano | não | — | — |
| `thumbs-class` | string | vazio | — | — |
| `thumb-class` | string | vazio | — | — |
| `arrows` | booleano | sim | — | — |
| `loop` | booleano | não | — | — |
| `space-between` | número | `12` | — | — |
| `speed` | número | `450` | — | — |
| `slide-class` | string | vazio | — | — |
| `ratio` | string | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | A moldura de um deslizador de imagem (decisão C143 (8)): a caixa dos slides mantém esta proporção desde o primeiro frame, antes da chegada do código, para que a página não pule. auto: a própria altura dos slides. Um deslizador de cartas (root- class `sf-slider--content`) toma a altura das suas cartas e o ignora. |
| `indicator` | string | `under` | `under`, `inside` | Onde a posição (os pontos, ou "2 / 12" a partir de oito slides) e o botão de pausa estão em um slider de imagem ou em um hero (decisão do proprietário C398): abaixo (padrão), com um espaço abaixo da imagem; dentro, acima da parte inferior da imagem, --sf-space-2 acima do seu limite, sem placa e sem véu, o contador no canto inferior. Um slider de cartões (classe raiz sf-slider--content) e um slider com miniaturas os mantêm abaixo. |
| `indicator-ink` | string | `auto` | `auto`, `light`, `dark`, `outline` | A tinta da posição dentro da imagem (`indicator="inside"`, decisão do proprietário C398). auto (o padrão): a tira da imagem mostrada atrás da linha é medida em cada mudança de slide, carga e redimensionamento da imagem, e os pontos tomam a tinta clara (`--sf-on-surface-media`) ou a escura (`--sf-surface-media-active`), o que se destaca mais, acima do `--sf-duration-normal`; uma imagem que não pode ser medida (outro site sem CORS, um vídeo, uma imagem de fundo, ainda carregando) uma faixa de alta variância (partes claras e escuras 3:1, faixas finas também) ou uma faixa a melhor tinta segura em menos de 3:1 toma o contorno. luz, escuridão: essa tinta sempre. contorno: pontos de luz em plena força com um anel de 1 px da tinta escura, um dos dois a 3:1 ou mais contra qualquer parte da imagem. A variável pública `--sf-slider-indicator-ink` ganha sobre todos eles. |
| `aria-label` | string | vazio | — | — |

#### Comum a todos os componentes

| Atributo | Tipo | Padrão | Valores | Comportamento |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes personalizadas CSS para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente no elemento em camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Devolve | Comportamento |
|:---|:---|:---|
| `refresh()` | objeto | Reenvie o deslizador após as suas slides mudarem: encaminha os atributos de dados e reconstrui o Swiper, mantendo os eventos vinculados. Devolve o elemento. |
| `slideNext()` | objeto | Mova para o próximo slide, como a próxima seta faz. Devolve o elemento. |
| `slidePrev()` | objeto | Mova para o slide anterior, como a seta anterior. Devolve o elemento. |
| `getSlider()` | objeto ou vazio | A instância do Deslizador atrás do deslizador, ou nulo antes de ser ligado. |

### Eventos

Os eventos são disparados no elemento e propagam. Seus nomes utilizam [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja [Modelo de componentes](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ele dispara |
|:---|:---|:---|
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | — |

### Sobre o componente

| | |
|:---|:---|
| Marca | `<sf-slider>`, contrato `smart.slider`, versão `1.5.0` |
| Distribuição | Release Framework `ui-da57c86bfa12` |
| [Preparação](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A verificação do produto está pendente, e as versões futuras podem alterar o componente. |
| Antes de carregar o código | Enquanto o código carrega, um esqueleto de blocos ocupa o espaço do componente. O servidor define o `data-sf-skeleton="block"`. Veja o [Disposição antes das cargas de código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciou como uma região de página. Forneça um rótulo ou `aria-label`. Teclado: `Tab`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider` |
| Regra da classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider` |

## Veja também

- [Carrossel baseado em classes](/pt-br/components/overlays-media/slider/) — o mesmo carrossel em HTML estático.
