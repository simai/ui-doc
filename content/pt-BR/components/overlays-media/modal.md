---
title: "Caixa de diálogo modal"
description: "Concentra o usuário em uma tarefa sobre a página e devolve o foco ao elemento de origem ao fechar."
profile: reference
---

# Caixa de diálogo modal

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Uma janela modal concentra a atenção em uma tarefa, como confirmar uma ação ou preencher um formulário curto. Enquanto ela está aberta, a página ao fundo fica indisponível. Para um processo longo e independente, use uma página própria. Para informar algo que não exige escolha, use uma [notificação temporária](/pt-br/components/feedback/toast/).

## Exemplo

:::example {id="components/modal/overview" label="Confirmação de publicação"}
:::

## Marcação

O script monta a janela a partir dos parâmetros. A marcação da página só precisa do botão que abre a janela. O código do exemplo está na aba JavaScript.

- Um botão com `data-sf-modal-open="<id>"` abre a janela de `id` correspondente. Dentro da janela, um botão com `data-sf-modal-close="<id>"` a fecha.
- A estrutura inclui o bloco `sf-modal` com papel `dialog`, o fundo de escurecimento, o painel e a superfície. Na superfície ficam o cabeçalho `sf-modal-header`, com o título `sf-modal-header-content` e o botão de fechar `sf-modal-close-button`, e o corpo `sf-modal-body`, com uma área de rolagem.
- Forneça o conteúdo em `html`, `text` ou como nós DOM em `contentNodes`. Para montar as ações no rodapé com `footerNodes`, passe o conteúdo em `contentNodes`. Coloque a ação principal no início da linha e “Cancelar” ao lado, com menor destaque. A distância entre elas é 8 (4 no modo compacto).
- A janela centralizada usa uma superfície flutuante com sombra. O título fica acima do conteúdo, e o [botão de fechar](/pt-br/components/actions/close/) com o ícone de fechar fica no canto da moldura.

## Variantes

### Posição

`position` define a posição da janela: `center` (padrão) ou `top`. Para um painel que entra pela lateral ou pela borda inferior da tela, use o [painel lateral](/pt-br/smart/overlays/drawer/) `<sf-drawer>`. Os valores antigos `left`, `right`, `inline-start`, `inline-end` e `bottom` continuam funcionando até 2027-01-01. Na primeira utilização, o Framework registra o uso em `SF.deprecations`.

:::example {id="components/modal/positions" label="No centro e no topo"}
:::

### Fundo

Por padrão, há um único fundo preto com opacidade de 64%. Abrir uma janela sobre outra não acrescenta uma segunda camada de escurecimento. `overlayPreset: 'focus'` também desfoca levemente a página. `blur: true` e as intensidades `'small'`, `'medium'` e `'large'` são nomes anteriores, aceitos até 2027-01-01. `overlay: false` remove o escurecimento: a página continua visível e permanece indisponível para interação.

:::example {id="components/modal/backdrop" label="Fundo escurecido, desfocado e sem escurecimento"}
:::

### Tamanho

Escolha a largura com `size`: `question` usa 28rem para confirmações; `form` usa 36rem para tarefas curtas com até cinco a sete campos e é o padrão; `wide` usa 48rem para leitura, tabelas e comparações; `full` ocupa a tela inteira. Em celulares com largura inferior a 32rem, a janela centralizada abre como um painel inferior de largura total e as ações dividem a linha. `wide`, `full` e formulários com mais de três campos ocupam a tela inteira. Para outras dimensões, passe valores de comprimento CSS em `width` e `height`.

:::example {id="components/modal/size" label="Janelas nos tamanhos question, form, wide e full"}
:::

## Acessibilidade

- A janela recebe `role="dialog"` e `aria-modal="true"`. Seu nome acessível vem do título `title` por meio de `aria-labelledby`. Use um título que identifique a tarefa.
- Ao abrir a janela, o foco passa para ela. Tab e Shift+Tab percorrem apenas seus controles. `aria-modal="true"` informa ao leitor de tela que a página ao fundo está indisponível. Ao fechar a janela, o foco volta ao elemento que a abriu.
- Escape, um clique no fundo e o botão de fechar encerram a janela. Se houver várias abertas, Escape fecha somente a que estiver por cima.
- O botão de fechar recebe um nome no idioma da página, como “Fechar”. O componente lê `lang` em `<html>` ou no ancestral mais próximo. Não é preciso renomear o botão.
- `unclose: true` desativa as três formas de fechar. Reserve essa configuração para decisões obrigatórias e ofereça na janela botões que permitam concluir a tarefa.
- Enquanto a janela está aberta, a página não rola. O espaço da barra de rolagem é reservado para evitar que o conteúdo se desloque.

## JavaScript

O componente registra a classe `Modal`. `SF.Loader` fica disponível quando `sf-loader-init` é disparado em `window`. Após o registro, `SF.Loader.ready('Modal', callback)` entrega a classe ao callback. O construtor adiciona a janela à página e a registra por `id`. A partir daí, os controles com `data-sf-modal-open` passam a funcionar.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'Excluir projeto?', text: 'Esta ação não pode ser desfeita.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

Parâmetros de `param`:

| Parâmetro | Finalidade |
|:---|:---|
| `title`, `text`, `html` | Título e conteúdo |
| `contentNodes`, `headerNodes`, `footerNodes` | Nós DOM para corpo, cabeçalho e rodapé |
| `size`, `position`, `width`, `height`, `fullscreen` | Tamanho e posição |
| `overlay`, `overlayPreset` | Fundo da janela. `blur` é o nome anterior da configuração `focus`. |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | Formas de fechar a janela |
| `container` | Bloco que a janela cobre, indicado por um seletor (`'#stage'`) ou por um elemento. Veja abaixo. |
| `open` | Abre a janela assim que ela é criada. |
| `mode`, `src`, `preload` | `mode: 'ajax'` ou `'iframe'` carrega o conteúdo do endereço `src`. |
| `display: 'inline'` | Insere a janela no fluxo da página, dentro de `root`, com papel `region`, sem escurecer o fundo, reter o foco ou bloquear a rolagem. |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | Funções de callback. Retornar `false` em `before…` cancela a transição. |

**Janela dentro de um bloco.** Por padrão, a janela cobre toda a área do navegador e bloqueia a rolagem da página. Com `param.container`, ela fica restrita ao bloco indicado. O bloco recebe `data-sf-overlay-container`, se ainda não tiver esse atributo, e passa a usar `contain: layout`. O restante da página continua rolando. Sem `container`, se o foco estiver em um bloco com `data-sf-overlay-container` quando a janela abrir, ela cobrirá esse bloco. Essa escolha é refeita a cada `open()`. Para fixar a janela em uma área específica, passe `container` explicitamente. Fora desses blocos, o comportamento padrão é mantido. O bloco também pode conter o [diálogo inteligente `<sf-modal>`](/pt-br/smart/overlays/modal/#diálogo-dentro-de-um-contêiner).

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'Pré-visualização', text: 'A janela cobre apenas a área do editor.'},
});
```

Use `open({animate})`, `close()` e `toggle()` para abrir, fechar ou alternar a janela. Para alterar a origem ou recarregar o conteúdo remoto, use `setSrc(url)` e `reloadContent()`. A instância também oferece `setOverlay(value)` e `destroy()`. Para localizá-la por `id`, consulte `Modal.registry`. Durante o carregamento, a janela exibe um [indicador de carregamento](/pt-br/components/feedback/spinner/) de tamanho 3 com uma mensagem no idioma da página, como “Loading…” em inglês. A área usa `role="status"`, com essa mensagem também em `aria-label`. Se a janela for aberta durante o carregamento antecipado (`preload`), ela exibe o mesmo estado. Em caso de falha, mostra o texto do erro ou uma mensagem de que não foi possível carregar o conteúdo. Para `iframe`, a mensagem identifica a página incorporada. Os textos vêm do dicionário `sf-modal` (consulte [idioma da interface](/pt-br/guide/size-and-type/language/)). Um único registro de idioma atende tanto à janela baseada em classes quanto a `<sf-modal>`.

A janela dispara eventos em seu bloco. Eles se propagam e também são emitidos em `window`. `modal:before-open` e `modal:before-close` ocorrem antes da transição e podem ser cancelados com `preventDefault()` no bloco. `modal:after-open` e `modal:after-close` ocorrem depois. `modal:before-content-upload` e `modal:after-content-upload` marcam o carregamento do conteúdo. `detail` contém `modal`, `id` e `isOpen`.

No exemplo, enquanto o novo nome não for salvo no perfil, clicar no botão de fechar, pressionar Escape ou clicar no fundo mantém a janela aberta. A página cancela `modal:before-close`.

:::example {id="components/modal/before-close" label="Janela com alterações não salvas" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-modal` |
| Partes | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| Modificadores | `sf-modal--inline` |
| Tamanhos | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

As classes e variáveis desta referência vêm do CSS distribuído e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis públicas permitem personalizar o componente. Seus nomes são estáveis: assim como nos atributos, mudanças de nome ou remoções exigem aviso prévio no histórico de alterações. Por padrão, o Framework não as define. Configure-as em `.sf-modal-surface` ou em um ancestral. Elas afetam a aparência em repouso. Os estados de ponteiro, foco, pressionamento, desabilitação e erro têm prioridade para permanecerem visíveis.

| Variável | O que controla | Padrão |
|:---|:---|:---|
| `--sf-modal-background-color` | Fundo do painel. A camada de escurecimento tem fundo próprio. | `var(--sf-surface-popup)`, conforme a aparência |
| `--sf-modal-border-color` | Cor da borda do painel. | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | Espessura da borda nos quatro lados do painel. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | Raio dos cantos do painel. Em tela cheia, o painel mantém os cantos retos. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | Espaçamento interno antes e depois do conteúdo. O atributo `surface-padding` da janela tem prioridade. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | Espaçamento interno acima e abaixo do conteúdo. O atributo `surface-padding` da janela tem prioridade. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | Espaço entre o cabeçalho, o corpo e o rodapé. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | Distância entre as ações alinhadas ao fim do rodapé. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### Variáveis internas

Estas variáveis são internas. Os modificadores definem os valores e as partes do componente os utilizam. Como nomes e comportamento podem mudar a cada versão, evite defini-las no projeto. Os valores padrão vêm da regra base `.sf-modal`. Quando não há valor padrão, somente os modificadores definem a variável.

| Variável | Padrão | Propriedades afetadas |
|:---|:---|:---|
| `--sf-modal--body-inset` | Sem valor inicial. Exemplo de regra que define o valor: `[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | Sem valor inicial. Exemplo de regra que define o valor: `[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | Sem valor inicial. Exemplo de regra que define o valor: `.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## Veja também

- [Componente inteligente de diálogo modal](/pt-br/smart/overlays/modal/)
- [Notificações temporárias](/pt-br/components/feedback/toast/)
