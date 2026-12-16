---
title: "Botões"
description: "Acione um comando na página para salvar alterações, enviar um formulário ou confirmar uma escolha."
profile: reference
---

# Botões

:badge[sf-button]{value=1.25.0 variant=outline scheme=on-surface size=1/2}

Um botão executa uma ação na página atual, como salvar alterações, enviar um formulário ou confirmar uma escolha. Para navegar até outra página, use um link. Para uma ação sem rótulo visível, use um [botão de ícone](/pt-br/components/actions/icon-buttons/).

## Exemplo

:::example {id="components/buttons/basic" label="Botão básico"}
:::

## Marcação

O exemplo acima mostra as duas partes obrigatórias:

1. Um `<button>` nativo com as classes de bloco `sf-button`, aparência (`sf-button--default`), esquema (`sf-button--primary`) e tamanho (`sf-button--size-1`).
2. `<span class="sf-button-text-container">` com o rótulo visível.

- `type="button"` evita envios acidentais do formulário. Para a ação de envio, use `type="submit"`. Para restaurar os valores iniciais, use `type="reset"`.
- Posicione o ícone `<i class="sf-icon" aria-hidden="true">` antes ou depois do contêiner do rótulo.
- O Loader reconhece a classe `sf-button` e carrega o CSS e o JavaScript do componente.

### Escolha do elemento

| Tarefa | Elemento |
|:---|:---|
| Executar uma ação na página atual | `<button>` com `sf-button` |
| Navegar até outra página ou seção | Link `<a href>`. Para apresentá-lo como botão, use as classes e as partes de `sf-button` ([exemplo](/pt-br/guide/components/surfaces-and-accessibility/#acessibilidade-dos-componentes)). |
| Apresentar uma ação apenas por ícone | [botão de ícone](/pt-br/components/actions/icon-buttons/) com um nome acessível |
| Ligar ou desligar uma opção | Botão de alternância com `aria-pressed` |

Use um link para navegar, mesmo quando ele tiver aparência de botão. Assim, teclado, navegador e tecnologias assistivas mantêm o comportamento esperado.

## Variantes

Aparência, esquema de cores, tamanho, ícones, densidade, raio dos cantos e segmentos são independentes. Escolha um valor por categoria.

### Aparência

A classe `sf-button--{appearance}` define o destaque da ação. Use `default` para a ação principal da tela, normalmente uma só. `tonal` dá preenchimento suave a uma ação importante, mas secundária. `outline` destaca uma segunda ação no esquema neutro `on-surface`, como “Exportar”, “Filtros” ou “Voltar”. `ghost` é a variante mais discreta para linhas de tabela, cartões ou ações junto a textos. Para “Cancelar”, use sempre `ghost on-surface`. A variante `outline` tem maior destaque. Reserve `outline primary` para uma chamada secundária na primeira tela de um site. Sobre uma imagem ou fundo colorido, use `surface`: o fundo e a borda usam tons translúcidos de [escala neutra](/pt-br/guide/colour/palettes/) e funcionam nos dois temas.

:::example {id="components/buttons/variants" label="Estilos de botão"}
:::

### Esquema de cores

O esquema `sf-button--{scheme}` determina a cor: `primary` para destaque, `on-surface` para uma ação neutra e `danger` para uma ação perigosa ou irreversível, como “Excluir”, na cor de erro. Apenas `outline danger` usa borda colorida. Nos outros esquemas, a borda é cinza. Todos os estilos oferecem o esquema `secondary`.

:::example {id="components/buttons/schemes" label="Combinações de esquema de cores e aparência"}
:::

Para um botão discreto ao lado de um campo ou no cabeçalho de um painel, combine `sf-button--on-surface sf-button--on-surface-variant`. O fundo, a borda e os estados vêm de `on-surface`. O texto e o ícone usam `--sf-on-surface-variant`. Na variante `default`, a cor continua invertida.

A paleta secundária é quase neutra. Ao lado de `tonal on-surface`, o botão `tonal secondary` também parece cinza. Para um fundo colorido suave, use `tonal primary`.

### Botão com menu

O botão dividido oferece uma ação principal e uma seta com outras formas de realizá-la. O contêiner `<span class="sf-button-split">` reúne `.sf-button` (ação) e `.sf-icon-button` (seta quadrada) do mesmo tamanho, com o ícone `expand_more`. A seta precisa de `aria-haspopup="menu"`, `aria-expanded` e do rótulo `aria-label`. As partes ficam encostadas, com cantos retos na junção e uma divisória de 1 px. Há duas variantes: principal `default primary` e comum `outline on-surface`. Com `sf-button-split--full-width` e um botão de largura total, o conjunto ocupa toda a linha. No componente inteligente, use `<sf-button menu split>`.

:::example {id="components/buttons/split" label="Botão dividido"}
:::

### Tamanho

Os tamanhos `1/3`, `1/2`, `1`, `2` e `3` ajustam juntos altura, espaçamento interno, texto e ícone. `1` é o tamanho padrão de formulários e painéis. Use o mesmo tamanho dos campos da linha.

:::example {id="components/buttons/sizes" label="Tamanhos dos botões"}
:::

### Ícones

A ordem dos elementos no HTML posiciona o ícone antes ou depois do rótulo, ou um de cada lado. O ícone acompanha o tamanho do botão. Aplique `aria-hidden="true"` a um ícone decorativo.

:::example {id="components/buttons/icons" label="Ícones nos botões"}
:::

### Altura

A classe de altura altera a altura do botão sem mudar o tamanho do texto ou dos ícones. Use-a para alinhar o botão a controles de outra altura ou dar destaque sem aumentar a fonte. Combine a classe de altura com a de tamanho `sf-button--size-*`. Sem ela, o botão mantém a altura padrão do tamanho escolhido.

:::example {id="components/buttons/height" label="Altura do botão"}
:::

| Classe | Altura com `sf-button--size-1` | Quando usar |
|:---|:---|:---|
| `sf-button--height-low` | 32 | Tabelas e painéis compactos |
| Sem classe | 40 | Maioria dos casos |
| `sf-button--height-high` | 48 | Ação isolada de maior destaque |
| `sf-button--height-highest` | 56 | Maior altura para uma ação isolada |

Cada nível corresponde a uma etapa da [escala de alturas](/pt-br/guide/size-and-type/size-ladder/) do botão. O espaçamento lateral cresce com a altura e preserva a relação entre a borda e o ícone. Em uma área compacta (`data-sf-density="compact"`), todos os níveis recuam uma etapa. As variáveis `--sf-button-padding-block` e `--sf-button-padding-inline` têm prioridade sobre a classe de altura.

### Raio dos cantos

O botão usa o raio semântico dos controles (`radius-ui`). `radius-square` remove o arredondamento. `radius-rounded` deixa as extremidades completamente arredondadas. `radius-default` existe por compatibilidade e usa o mesmo raio de `--sf-radius--ui`. Outras classes `radius-*` não afetam o botão. A variável `--sf-button-radius` não se aplica aos botões de ícone `sf-icon-button`. Para um botão de ícone com cantos retos, aplique `radius-square` a cada botão.

:::example {id="components/buttons/radius" label="Raio dos cantos dos botões"}
:::

### Segmentos

`segment-start`, `segment-middle` e `segment-end` unem botões vizinhos em um controle composto com cantos internos retos e bordas compartilhadas. Dê ao grupo `role="group"` e um nome acessível comum. Um segmento pode ser um botão de alternância: use `outline` no esquema `on-surface` com `aria-pressed`. Cada segmento alterna independentemente dos outros. Para uma seleção exclusiva, como visualização, período ou tema, use [`sf-segmented`](/pt-br/smart/actions/segmented/).

:::example {id="components/buttons/segments" label="Botões segmentados"}
:::

## Estados

O componente trata a passagem do ponteiro e o pressionamento. Os demais estados vêm da marcação. A aplicação controla a operação: aplica as classes antes de iniciá-la, remove-as ao terminar e comunica o resultado.

### Foco

Ao navegar com Tab, `:focus-visible` exibe o contorno de foco. Um clique de mouse não o exibe. O exemplo usa a classe `focus-visible` para reproduzir o estilo de `:focus-visible`.

:::example {id="components/buttons/state-focus" label="Botões com foco"}
:::

### Pressionado

O botão de alternância comunica seu estado por `aria-pressed="true"` ou `"false"` e mantém o rótulo. Se o próprio rótulo mudar (por exemplo, de “Adicionar aos favoritos” para “Nos favoritos”), omita `aria-pressed` e use `sf-button--pressed` para obter a mesma aparência de botão pressionado. O atributo e a classe são exclusivos dos botões de alternância `outline` ou `ghost` no esquema neutro `on-surface` (decisão C211). Os botões preenchidos, tonais ou primários executam ações. `active` indica o pressionamento momentâneo ou o item atual.

:::example {id="components/buttons/state-active" label="Botões de alternância"}
:::

### Desativado

O atributo nativo `disabled` deixa o botão cinza em todas as variantes, impede o foco e bloqueia a ação. A classe `disabled` apenas remove os efeitos de ponteiro, pressionamento e foco. Ela só produz a aparência desabilitada em `sf-button--surface`. O atributo `aria-disabled="true"`, por si só, não altera a aparência nem bloqueia a ação.

:::example {id="components/buttons/state-disabled" label="Botões desativados"}
:::

### Carregamento

Combine as classes `loading sf-button-state-loading` com `disabled` nativo e `aria-busy="true"` para impedir nova ativação durante o carregamento. O botão assume a aparência desabilitada em qualquer variante e mostra um [indicador de carregamento](/pt-br/components/feedback/spinner/) do tamanho do ícone:

- Se houver um ícone inicial, o indicador ocupa seu lugar. Se houver apenas um ícone final, substitui esse ícone.
- Sem ícone, o indicador fica sobre o rótulo. O texto permanece na marcação, mas fica transparente. Assim, a largura não muda.
- No botão que contém apenas um ícone ([botão de ícone](/pt-br/components/actions/icon-buttons/)), o indicador substitui esse ícone.

O rótulo continua sendo o nome acessível do botão, e `aria-busy="true"` comunica que há uma operação em andamento. O indicador usa a cor do rótulo desabilitado. Para alterá-la, defina `--sf-loader--color` no botão ou em um ancestral. [indicador de carregamento](/pt-br/components/feedback/spinner/) tem o formato de um arco. Com a preferência de movimento reduzido, ele é substituído por um anel inteiro com 32% de opacidade.

:::example {id="components/buttons/state-loading" label="Botões em carregamento"}
:::

O exemplo compara o carregamento em cada tamanho: botão com ícone, botão sem ícone ao lado de outro em repouso e botão só de ícone. Os botões com o mesmo rótulo mantêm a mesma largura.

:::example {id="components/buttons/loading-sizes" label="Carregamento em todos os tamanhos"}
:::

O construtor `Buttons` gera o indicador de carregamento. Na marcação manual, coloque o indicador no lugar do ícone. Para um botão sem ícone, insira-o antes do rótulo com a classe `sf-button-spinner--overlay`:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1 loading sf-button-state-loading" disabled aria-busy="true">
  <span class="sf-loader-container sf-loader--infinite sf-button-spinner sf-button-spinner--overlay" data-infinite="true" aria-hidden="true"></span>
  <span class="sf-button-text-container">Salvar</span>
</button>
```

O modificador `sf-button--loading` apenas remove o preenchimento nas combinações de `sf-button--default` com `sf-button--primary` e `sf-button--danger`. Ele não inclui um indicador de progresso. Use as classes `loading sf-button-state-loading` para representar o carregamento.

## Acessibilidade

- O rótulo deve identificar a ação, por exemplo, “Salvar”, em vez de uma resposta genérica como “Sim”.
- Para um botão sem texto visível, forneça um nome acessível em `aria-label`. Use o componente [botão de ícone](/pt-br/components/actions/icon-buttons/).
- Use `aria-pressed` para uma opção que alterna entre ligada e desligada. Para navegar, use um link `<a>`.
- Defina o estado desabilitado com o atributo nativo `disabled`. Apenas mudar a cor ou aplicar uma classe não bloqueia a ação.
- Durante o carregamento, defina `aria-busy="true"` e preserve o rótulo. O nome acessível permanece disponível mesmo quando o indicador cobre o texto.
- Ao concluir uma ação assíncrona, comunique o resultado ao lado do botão ou em uma região de status.
- No modo de alto contraste do Windows, o sistema aplica o mesmo preenchimento a todos os botões. As variantes preenchida e tonal recebem uma borda de 1 px dentro da altura do botão para se distinguirem da variante de contorno.
- Em interfaces da direita para a esquerda (`dir="rtl"`), os espaçamentos lógicos e as bordas dos segmentos mudam de lado. Para permitir quebras de linha ou ocupar toda a largura em telas estreitas, use utilitários no contêiner. O botão não tem modificadores por largura de tela.

## JavaScript

O componente registra a classe `Buttons`, que cria o botão a partir dos parâmetros fornecidos. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. `SF.Loader.ready('Buttons', callback)` entrega a classe imediatamente se ela já estiver registrada ou aguarda o registro.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Buttons', (Buttons) => {
  const button = new Buttons({
    param: {text: 'Salvar', type: 'default', scheme: 'primary', size: '1', icon: 'save'},
    attrs: {type: 'submit'},
  });
  document.querySelector('#actions').append(button.render());
}));
```

| Parâmetro de `param` | Padrão | Finalidade |
|:---|:---|:---|
| `text` | Vazio | Rótulo |
| `type` | `default` | Aparência: `default`, `tonal`, `outline`, `surface` ou `ghost` |
| `scheme` | `primary` | Esquema de cores |
| `size` | `1` | Tamanho |
| `icon`, `iconPosition` | —, `start` | Ícone e posição: `start` ou `end` |
| `iconLeft`, `iconRight` | — | Ícones explícitos antes e depois do rótulo |
| `height` | `default` | Altura: `low`, `default`, `high` ou `highest`. Aplica a classe `sf-button--height-{value}`. |
| `radius` | — | Acrescenta a classe `radius-{value}`. |
| `loading` | `false` | Define `loading`, `aria-busy="true"` e `disabled` e exibe o indicador de carregamento. |
| `disabled` | `false` | Define o atributo nativo `disabled`. |

`attrs` é aplicado a `<button>` como atributos. Sem `type` em `attrs`, o botão recebe `type="button"`.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-button` |
| Partes | `sf-button-shortcut`, `sf-button-spinner`, `sf-button-spinner--overlay`, `sf-button-split`, `sf-button-split--full-width`, `sf-button-state-loading`, `sf-button-text-container` |
| Modificadores | `sf-button--danger`, `sf-button--default`, `sf-button--full-width`, `sf-button--ghost`, `sf-button--height-high`, `sf-button--height-highest`, `sf-button--height-low`, `sf-button--hyphens`, `sf-button--loading`, `sf-button--on-surface`, `sf-button--outline`, `sf-button--plain`, `sf-button--pressed`, `sf-button--primary`, `sf-button--tonal`, `sf-button--truncate` |
| Tamanhos | `sf-button--size-1`, `sf-button--size-1/2`, `sf-button--size-1/3`, `sf-button--size-2`, `sf-button--size-3` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis. Mudanças de nome ou remoções exigem aviso prévio no histórico de alterações, assim como nos atributos. Por padrão, o Framework não as define. Configure-as em `.sf-button` ou em um ancestral para alterar a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-button-background-color` | Fundo em repouso. Os estados de ponteiro, pressionamento e desabilitado têm preenchimentos próprios. | `var(--sf-primary)`, conforme a aparência e o esquema |
| `--sf-button-color` | Cor do rótulo em repouso. | `var(--sf-on-primary)`, conforme a aparência e o esquema |
| `--sf-button-border-color` | Cor da borda em repouso, visível quando a largura da borda é maior que zero. | `transparent`, conforme a aparência e o esquema |
| `--sf-button-border-width` | Largura da borda nos quatro lados (var(--sf-px) na variante outline). | `0`, conforme a aparência |
| `--sf-button-radius` | Raio dos cantos. | `var(--sf-radius--ui)` |
| `--sf-button-padding-inline` | Espaçamento interno antes e depois do conteúdo no eixo da linha. | `var(--sf-ui-1--space-x)`, conforme o tamanho |
| `--sf-button-padding-block` | Espaçamento interno acima e abaixo do conteúdo. | `var(--sf-ui-1--space-y-tightness-default)`, conforme o tamanho e o espaçamento |
| `--sf-button-max-width` | Com `overflow="truncate"`, largura máxima antes que o rótulo seja abreviado com reticências. O atributo `max-width` tem prioridade. O botão respeita a largura do contêiner. | `100%` |
| `--sf-button-pressed-background-color` | Fundo do botão de alternância ligado (`pressed`, `aria-pressed="true"`). Os estados de ponteiro, pressionamento e desabilitado aplicam suas próprias cores. | `var(--sf-primary-container)` |
| `--sf-button-pressed-color` | Cor do rótulo e do ícone do botão de alternância ligado. | `var(--sf-on-primary-container)` |

```css
.sf-button {
  --sf-button-radius: 0;
}
```

### Funcionamento interno

Estas variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Nomes e comportamento podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de `.sf-button`. Quando não há valor padrão, apenas os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-button--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-background-color, var(--sf-primary))` | `background-color` |
| `--sf-button--border-bottom-left-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-button--border-bottom-right-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-button--border-bottom-width` | `var(--sf-button-border-width, 0)` | `padding-bottom`, `border-bottom-width` |
| `--sf-button--border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--outline.sf-button--primary`: `var(--sf-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-button--border-inline-end-width` | `var(--sf-button-border-width, 0)` | `padding-inline-end`, `border-inline-end-width`, `--sf-button--padding-inline-end` |
| `--sf-button--border-inline-start-width` | `var(--sf-button-border-width, 0)` | `padding-inline-start`, `border-inline-start-width`, `--sf-button--padding-inline-start` |
| `--sf-button--border-style` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button--outline`: `solid` | `border-style` |
| `--sf-button--border-top-left-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.segment-middle`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-button--border-top-right-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.segment-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-button--border-top-width` | `var(--sf-button-border-width, 0)` | `padding-top`, `border-top-width` |
| `--sf-button--border-width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button--outline`: `var(--sf-px)` | `border-width` |
| `--sf-button--focus-ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-on-primary)` | `--sf-button--focus-inset` |
| `--sf-button--focus-inset` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-button--focus-ink, transparent)` | `box-shadow` |
| `--sf-button--join-ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--default.sf-button--primary`: `var(--sf-button-color, var(--sf-on-primary))` | `border-inline-end-color` |
| `--sf-button--on-place-ink` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--default:is(.sf-button--on-surface, .sf-button--secondary, .sf-button--surface:where(:not(.sf-button--danger):not(.sf-button--error)))`: `color-mix(in srgb, var(--sf-on-primary), var(--sf-place--ink) 0%)` | `--sf-button-text-container--color`, `--sf-icon--color`, `--sf-button--join-ink`, `--sf-button--focus-ink` |
| `--sf-button--padding-bottom` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-bottom`, `--sf-button--padding-inline-end` |
| `--sf-button--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-end`, `min-width`, `min-inline-size` |
| `--sf-button--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button--size-1`: `var(--sf-button-padding-inline, var(--sf-ui-1--space-x))` | `padding-inline-start`, `min-width`, `min-inline-size` |
| `--sf-button--padding-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button--size-1`: `var(--sf-button-padding-block, var(--sf-ui-1--space-y-tightness-default))` | `padding-top`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end` |
| `--sf-button--radius` | `var(--sf-button-radius, var(--sf-radius--ui))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-button-spinner--size` | `var(--sf-icon-size-3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-button-text-container--background-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button .sf-button-text-container`: `transparent` | `background-color` |
| `--sf-button-text-container--color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut, .sf-button-spinner)`: `var(--sf-button-color, var(--sf-on-primary))` | `color` |
| `--sf-button-text-container--font-family` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-button-text-container--font-size` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-button-text-container--font-weight` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary .sf-button-text-container`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-button-text-container--line-height` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--size-1.sf-button--default.sf-button--primary :is(.sf-button-text-container, .sf-button-shortcut)`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-text-container--padding-inline-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end` |
| `--sf-button-text-container--padding-inline-start` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-button.sf-button--size-1 .sf-button-text-container`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |

## Veja também

- [Botões de ícone](/pt-br/components/actions/icon-buttons/)
- [Grupo de botões](/pt-br/components/actions/button-group/)
- [Componente inteligente de botão](/pt-br/smart/actions/buttons/)
