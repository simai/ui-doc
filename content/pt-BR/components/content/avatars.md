---
title: "Avatares"
description: "Represente uma pessoa, organização ou objeto com foto, iniciais ou ícone."
profile: reference
---

# Avatares

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

Um avatar ajuda os usuários a reconhecer uma pessoa, organização ou objeto do sistema por meio de sua foto, inicial ou ícone. Ele representa uma identidade. Enrole-a em um link ou botão para torná-la interativa.

## Exemplo

:::example {id="components/avatars/overview" label="Avatares ao lado de nomes"}
:::

## Marcação

O exemplo acima mostra a marcação mínima: um elemento com a classe de blocos `sf-avatar`, uma variante de conteúdo e uma classe de tamanho (`sf-avatar--size-1`).

- Use um dos três tipos de conteúdo: uma foto `<img class="sf-avatar-image">`, iniciais com `sf-avatar--text`, ou um ícone `sf-icon` com `sf-avatar--placeholder`.
- O componente define tamanho, forma e cores. Use utilitários `flex items-cross-center content-main-center` para centralizar o conteúdo.
- Se um nome visível acompanha o avatar, esconda o avatar da tecnologia assistiva (`aria-hidden="true"` no avatar e `alt=""` na foto).
- Faça do avatar um link ou botão apenas quando navegar ou executar uma ação, como abrir um perfil: `<a class="sf-avatar">` ou `<button class="sf-avatar">`.

## Variantes

### Conteúdo

`sf-avatar--text`, `sf-avatar--placeholder` • [Referência](#classes)

Uma foto torna uma pessoa mais fácil de reconhecer. Use iniciais (`sf-avatar--text`) quando você sabe o nome, mas não tem foto. Use um ícone (`sf-avatar--placeholder`) para um convidado ou objeto desconhecido. Iniciais e ícones usam um preenchimento neutro.

:::example {id="components/avatars/content" label="Foto, iniciais e ícone"}
:::

### Tamanho

A escala `1/4`, `1/3`, `1/2`, `1`, `2` e `3` alinha os avatares com controles do mesmo tamanho. Escolha um tamanho baseado na densidade: `1/2` ou `1` para uma lista ou tabela e `2` ou `3` para uma placa de perfil.

:::example {id="components/avatars/sizes" label="Tamanhos do avatar"}
:::

### Corresponde à altura da linha

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [Referência](#classes)

Use `sf-avatar--line-1/2`, `sf-avatar--line-1` ou `sf-avatar--line-2` em vez de uma classe de tamanho para combinar com a altura da linha do texto no mesmo tamanho. Isto funciona dentro de uma frase, comentário ou célula de tabela.

:::example {id="components/avatars/line" label="Avatar na altura da linha de texto"}
:::

### Forma

`sf-avatar--square` • [Referência](#classes)

Use um círculo para uma pessoa. Use o `sf-avatar--square` para arredondar os cantos com o raio de controle para organizações, aplicativos e outros objetos onde uma foto de perfil circular seria enganosa.

:::example {id="components/avatars/shapes" label="Avatares circulares e quadrados"}
:::

### Estado

`sf-online-indicator--online`, `sf-online-indicator--offline` • [Referência](#classes)

O indicador `sf-online-indicator` no canto mostra a disponibilidade: `sf-online-indicator--online` para online e `sf-online-indicator--offline` para offline. O selo `sf-avatar-badge sf-avatar-badge--company` identifica a organização associada. Use o mesmo tamanho para o avatar, o indicador e o selo, de `--size-1/4` a `--size-3`. Aplique `relative` ao avatar e `absolute bottom-0 inline-end-0` ao indicador. Como o indicador usa apenas a cor e o avatar fica oculto para tecnologias assistivas, acrescente texto visível, como “Ana — online”.

:::example {id="components/avatars/status" label="Status"}
:::

### Contagem e ponto

Insira a contagem de itens não lidos ou o ponto de novidade diretamente no avatar. Use `<span class="sf-badge sf-badge--anchored" data-count="3"></span>` ou o mesmo elemento com `data-dot` como filho direto de `sf-avatar`. O Framework posiciona o centro do selo na extremidade superior direita em textos da esquerda para a direita e na superior esquerda no sentido inverso. Em avatares circulares, o centro fica sobre a circunferência a 45°. Em avatares quadrados com `sf-avatar--square`, ele ocupa o ponto equivalente do canto arredondado. O indicador de status fica embaixo, deixando ambos visíveis.

:::example {id="components/avatars/badge-sizes" label="Contagem e ponto"}
:::

O tamanho do distintivo depende do tamanho do avatar.

| Tamanho do avatar | Contar | Ponto | Anel |
|:---|:---|:---|:---|
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | Mostrado como um ponto | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | Mostrado como um ponto | 8px | 2px |
| `sf-avatar--size-1` | 16px alta | 10px | 2px |
| `sf-avatar--size-2` | 20px alta | 12px | 2px |
| `sf-avatar--size-3` | Alta 24px | 14px | 2px |

Os valores assumem um tamanho de fonte raiz de 16px. Os pequenos avatares (`1/4`, `1/3`, `1/2`) mostram um ponto porque os dígitos seriam difíceis de ler. O nome acessível e a dica da ferramenta retêm a contagem. Um dígito encaixa em um círculo. Dois ou três dígitos expandem o distintivo horizontalmente. Os valores acima do `data-cap` (por padrão `99`) aparecem como `99+`.

:::example {id="components/avatars/badge-kinds" label="Limite da contagem e ponto"}
:::

Os dígitos e o ponto ficam ocultos para tecnologias assistivas. O script do selo acrescenta ao `aria-label` do avatar uma frase no idioma da página, como “Ana, 3 itens não lidos” ou “Ana, novidade”. O texto respeita as regras de plural para valores como 1, 3, 5, 21, 101 e 120. O nome sempre inclui a contagem exata: mesmo que o selo mostre `99+`, o nome pode indicar “Ana, 120 itens não lidos”. Com `0`, o selo desaparece e o nome original retorna. Personalize o texto com `data-label`. Consulte [Insignia em uma âncora](/pt-br/components/feedback/badges/#selo-ancorado).

Um anel na cor da superfície circundante separa o distintivo do avatar. Em superfícies Framework elevadas, incluindo menus suspensos, menus de contexto, submenus, painéis de menus de administração, gavetas, popovers, diálogos modais e brindes, o anel corresponde automaticamente à superfície em qualquer dos temas. Defina o `--sf-badge-ring-color` para uma superfície personalizada.

### Rótulo

Use o `sf-avatar-label-group` para colocar um nome (`sf-avatar-label-group-title`) e uma segunda linha (`sf-avatar-label-group-text`) ao lado do avatar dentro do `sf-avatar-label-group-container`. Combinar o tamanho do grupo `sf-avatar-label-group--size-*` com o tamanho do avatar para coordenar texto e espaçamento.

:::example {id="components/avatars/label" label="Avatar com rótulo"}
:::

### Grupo

`sf-avatar-group--size-xs` • [Referência](#classes)

Use o `sf-avatar-group` para uma pilha de participantes. Os avatares sobrepõem-se dentro do `sf-avatar-group-avatars`. Defina a sobreposição com o `sf-avatar-group--size-xs`, `--size-sm` ou `--size-md`. Adicione um envoltório `sf-add-button` ao redor de um botão de ícone de contorno para terminar o grupo com uma ação Adicionar.

:::example {id="components/avatars/group" label="Grupos de avatares"}
:::

### Cartão

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [Referência](#classes)

Use o `sf-avatar-card` para mostrar uma foto grande com um nome (`sf-avatar-card-title`) e uma linha de texto (`sf-avatar-card-row`) abaixo dela. Use o `sf-avatar-card--square` para uma imagem 1:1 e o `sf-avatar-card--portrait` para 9: 16. Utilitários configuram a superfície e o espaçamento interno da placa.

:::example {id="components/avatars/cards" label="Cartão"}
:::

### Cor inicial

Para as iniciais apenas, use o `.sf-avatar--text.sf-hue-<name>` com qualquer um dos dezesseis tons [paleta estática](/pt-br/guide/colour/palettes/#paleta-estática). O preenchimento silencioso e o primeiro plano legível vêm dos papéis de tons `--sf-hue-container` e `--sf-on-hue-container` em ambos os temas. As imagens e os marcadores de lugares mantêm a aparência, e o `--sf-avatar-background-color` e o `--sf-avatar-color` mantêm prioridade. Veja a página [avatar inteligente](/pt-br/smart/content/avatar/#cor-das-iniciais) para selecionar uma cor a partir de um nome no servidor.

:::example {id="components/avatars/tones" label="Oito cores para as iniciais"}
:::

## Estados

### Foco

Ao passar o ponteiro sobre o link `a.sf-avatar` ou o botão `button.sf-avatar`, aparece uma borda fina de destaque. Quando recebem foco com Tab, `:focus-visible` exibe o indicador de foco. O exemplo usa `focus-visible`, que o CSS trata como `:focus-visible`.

:::example {id="components/avatars/state-focus" label="Link do avatar com foco"}
:::

## Acessibilidade

- Dê uma foto significativa descritiva `alt`. Se o nome aparecer ao lado dele, use o `alt=""`.
- Esconder iniciais, ícones, indicadores e distintivos da tecnologia assistiva quando o texto adjacente já transmite o seu significado.
- Informe o status por texto além da cor do indicador. Escreva “online” ao lado do avatar ou inclua a informação no nome acessível do link.
- Dê ao link do avatar um nome acessível usando `aria-label` ou texto visível, como “Perfil de Ana”.
- Use `role="group"` com um nome e uma contagem, como “Participantes: 3”. Em cada avatar, use `role="img"` e informe o nome do participante em `aria-label`, como faz o componente inteligente.
- O indicador, o distintivo e a pilha de grupo usam posicionamento lógico e espelho em layouts de direita a esquerda.

## Classes

**`sf-avatar`**

| Item | Classes |
|:---|:---|
| Bloco | `sf-avatar` |
| Partes | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| Modificadores | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| Tamanhos | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| Item | Classes |
|:---|:---|
| Bloco | `sf-online-indicator` |
| Modificadores | `sf-online-indicator--away`, `sf-online-indicator--online` |
| Tamanhos | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| Item | Classes |
|:---|:---|
| Bloco | `sf-add-button` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos do componente. Assim como as mudanças em atributos, renomeações e remoções exigem aviso prévio no histórico de alterações. O Framework permite defini-las no componente (`.sf-avatar`) ou em um ancestral. Elas controlam a aparência em repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Descrição | Padrão |
|:---|:---|:---|
| `--sf-avatar-background-color` | Preencha atrás de iniciais ou um marcador de local. Uma foto cobre-a. | `var(--sf-surface-container)`, dependendo da variante |
| `--sf-avatar-color` | Cor das iniciais e ícone do marcador de local. | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | Cor da borda em repouso. O Hover tem a sua própria cor. | `transparent` |
| `--sf-avatar-border-width` | Largura da borda em todos os lados. | `var(--sf-px)` |
| `--sf-avatar-radius` | Raio de canto para as variantes redondo e quadrado. | `var(--sf-radius-circle)`, dependendo da variante |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### Variáveis internas

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-avatar`, `.sf-online-indicator`, `.sf-add-button`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Controles |
|:---|:---|:---|
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | Sem valor padrão. Definida por modificadores, como `.disabled .sf-avatar`: `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | Sem valor padrão. Definida por modificadores, como `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | Sem valor padrão. Definida por modificadores, como `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`: `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--size-1`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--size-1`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--square`: `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | Sem valor padrão. Definida por modificadores, como `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | Sem valor padrão. Definida por modificadores, como `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-badge--size-1`: `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-group .sf-avatar-group-avatars > *`: `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-group .sf-avatar--size-1/4`: `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-label-group`: `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-online-indicator--online`: `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## Veja também

- [Componente inteligente Avatar](/pt-br/smart/content/avatar/)
- [Componente inteligente Avatars](/pt-br/smart/content/avatars/)
- [Tags](/pt-br/components/content/tags/)
