---
title: "Notificação temporária"
description: "Informe o resultado de uma ação sobre a interface sem interromper o usuário."
profile: reference
---

# Notificação temporária

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

A notificação temporária informa o resultado de uma ação sobre a interface, sem interromper o trabalho. Para manter uma mensagem no fluxo da página, use [alerta](/pt-br/components/feedback/alerts/). Se o usuário precisar tomar uma decisão antes de continuar, use [diálogo modal](/pt-br/components/overlays-media/modal/).

## Exemplo

:::example {id="components/toast/basic" label="Notificação de sucesso"}
:::

## Marcação

No exemplo, `sf-toast` contém `sf-icon` e `sf-toast-container`. O contêiner recebe `sf-toast-wrap`, que contém `sf-toast-text` e `sf-toast-supporting-text`. Coloque as ações em `sf-toast-bottom` depois de `sf-toast-wrap`. O botão de fechar deve ser o último filho do bloco.

- Aplique uma classe de status a `sf-toast`.
- `sf-toast-text` contém o título e `sf-toast-supporting-text` contém a explicação. Apenas o título é obrigatório.
- O ícone opcional é decorativo e assume a cor do status.
- Coloque em `sf-toast-bottom` um botão de ação cinza de tom suave (`sf-button--tonal sf-button--on-surface`), no tamanho `1` e com altura reduzida (`sf-button--height-low`). Se houver uma só ação, ela fica ao lado do texto quando a notificação tiver mais de 24rem de largura. Em notificações mais estreitas ou com duas ações, os botões ficam abaixo do texto. Use `sf-toast--actions-under` para mantê-los abaixo em qualquer largura.
- O script cria o botão de fechar como `sf-icon-button--close`, no tamanho `1`, com `sf-icon-button--height-low` e o ícone `sf-close--size-1`.
- O componente gerencia uma notificação individual. O contêiner do aplicativo define a posição na tela, a ordem e quantas notificações podem aparecer ao mesmo tempo.

## Variantes

### Status

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [referência da classe](#classes)

O status determina as cores do fundo, da borda, do texto e do ícone. Escolha conforme a mensagem: `sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning` ou `sf-toast--error`.

:::example {id="components/toast/overview" label="Estados das notificações"}
:::

### Duração

Sem `data-duration`, a notificação permanece até ser fechada. Defina `data-duration` em milissegundos para fechá-la automaticamente. O temporizador pausa enquanto o ponteiro ou o foco do teclado estiver dentro da notificação. Avisos e erros exigem fechamento manual, mesmo com `data-duration`. Mantenha também as notificações com ações abertas para que haja tempo de ler e agir.

:::example {id="components/toast/lifetime" label="Duração"}
:::

## Acessibilidade

- Em notificações inseridas dinamicamente, use `role="status"` para resultados de rotina e `role="alert"` para erros urgentes. Uma notificação presente no carregamento inicial dispensa o papel de região dinâmica.
- Expresse o significado em texto e use a cor e o ícone como reforço.
- Dê ao botão de fechar um nome acessível, como `aria-label="Fechar mensagem"`.
- Mantenha fora das mensagens temporárias as etapas obrigatórias e as informações necessárias para continuar.
- Se o foco estiver dentro da notificação ao fechá-la, o aplicativo deve movê-lo para o próximo elemento lógico. Ao remover a notificação, o elemento com foco também é removido.

## JavaScript

O script encontra os blocos `.sf-toast` no carregamento inicial e quando novos elementos são inseridos, e trata os cliques dentro deles:

| Atributo do botão | Comportamento |
|:---|:---|
| `data-action="value"` | O bloco dispara `sf-toast-action` e a notificação permanece visível. |
| `data-close` | O bloco dispara `sf-toast-close` e é removido. |

Ambos os eventos se propagam. Em `sf-toast-action`, o objeto `detail` contém `action` (valor do atributo), `toast` e `trigger`. Em `sf-toast-close`, contém `toast` e `trigger`. No fechamento automático, `trigger` é `null`. Botões desativados (`disabled` ou `aria-disabled="true"`) não disparam esses eventos. Ao ser removido, o bloco recebe `closing` e desaparece gradualmente. Com movimento reduzido, desaparece imediatamente. Cabe ao aplicativo executar a ação.

:::example {id="components/toast/actions" label="Notificação com ação de desfazer"}
:::

Funções de `SF.Toast`:

| Função | Comportamento |
|:---|:---|
| `SF.Toast.show(target, options)` | Cria uma notificação, acrescenta-a a `target` (elemento ou seletor) e retorna o bloco. |
| `SF.Toast.create(options)` | Cria e retorna o bloco da notificação sem inseri-lo na página. |
| `SF.Toast.dismiss(toast)` | Fecha a notificação da mesma forma que um botão com `data-close`. |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'Link copiado',
  duration: 5000,
  role: 'status',
  closeLabel: 'Fechar notificação',
});
```

Os parâmetros incluem `status`, `icon` (nome do ícone), `title`, `supportingText`, `actionText` e `action` (rótulo e valor do botão de ação) e `actions` (até dois botões em uma lista de objetos `{text, action}`). Para uma ação simples de navegação, use `link` (`{text, href, target}`). Ele exibe um botão de link no local da ação e tem prioridade sobre `actions`. Os demais parâmetros são `actionsLayout` (`auto` ou `under`), `closable` (padrão `true`), `closeLabel`, `duration` (ignorado para avisos e erros) e `role` (`status` ou `alert`). `status` aceita `neutral`, `info`, `success`, `warning` e `error`. Valores desconhecidos geram uma notificação neutra. O componente também registra a classe `Toast` com os mesmos parâmetros. `SF.Loader.ready('Toast', callback)` disponibiliza a classe após `sf-loader-init`.

### Notificações de página

Use `SF.notify` para mensagens que aparecem e desaparecem. A página oferece uma única região para essas notificações. Assim, não é necessário inserir cada mensagem junto ao componente que a originou.

### Exemplo de notificação de página

:::example {id="components/toast/notify" label="Notificações de sucesso e erro na página"}
:::

### Opções de notificação

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: 'Saldo adicionado',
  text: 'O saldo estará disponível em até um minuto.',
  action: {label: 'Abrir', onSelect: (record) => {}}, // ou use actions para oferecer até duas ações
  duration: 5000,            // Use 0 para aguardar o fechamento manual. O padrão é 5 segundos. Avisos e erros sempre exigem fechamento manual.
  source: 'billing',         // origem da notificação
  key: 'topup:42',           // notificações com a mesma chave são agrupadas
});
handle.close();
```

- A região fica na camada superior da página, na borda da janela. Por padrão, ocupa o canto inferior na extremidade lógica final. Ela aparece acima de uma caixa de diálogo aberta e permite mostrar erros mantendo o diálogo na tela. Use `SF.notifications.configure({placement: 'top-end', max: 4})` para escolher o canto (`top-start`, `top-end`, `bottom-start` ou `bottom-end`) e o número máximo de notificações visíveis.
- As notificações se empilham com a mais recente à frente e as duas anteriores parcialmente visíveis atrás, cada uma um pouco mais estreita. Ao passar o ponteiro, receber foco ou tocar, a pilha se abre em uma lista e os temporizadores pausam. Esc fecha a notificação com foco e passa o foco à próxima. Use `SF.notifications.configure({layout: 'list'})` para mostrar a lista sem empilhar. Até quatro notificações aparecem ao mesmo tempo. As outras aguardam. Uma notificação repetida com a mesma chave ou com o mesmo status, título e texto incrementa o contador da mensagem existente, como `×2`.
- Sem `duration`, a notificação fica visível por cinco segundos. Avisos e erros exigem fechamento manual, mesmo quando `duration` é definido. O temporizador pausa enquanto o ponteiro ou o foco estiver sobre a notificação.
- Use `action` ou `actions` para até dois botões `{label, onSelect}`. Uma ação com `href`, como `{label: 'Open order', href: '/orders/42'}`, coloca um botão de link no espaço da ação.
- Erros são anunciados imediatamente (`role="alert"`). Os demais estados usam um anúncio que aguarda uma pausa do leitor de tela (`role="status"`).
- Antes de exibir cada notificação, o documento dispara `sf-notification` com `id`, `status`, `title`, `text`, `source` e `time` em `detail`. A central de notificações a registra nesse momento. Cancelar o evento com `preventDefault()` mantém o registro e impede a exibição da mensagem. `SF.notifications.history()` retorna os últimos cinquenta registros da página.

A primeira chamada a `SF.notify` carrega o componente de notificações temporárias.

## Classes

| Função | Classes |
|:---|:---|
| Bloco | `sf-toast` |
| Peças | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| Modificadores | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

As classes e variáveis vêm do CSS distribuído com o Framework e são atualizadas a cada versão.

## Variáveis

### Personalização

Estas variáveis fazem parte da interface pública de estilos. Renomeações e remoções exigem aviso prévio no histórico, assim como as mudanças em atributos. Defina as variáveis no componente (`.sf-toast`) ou em um ancestral para personalizar o estado de repouso. Os estilos de foco, passagem do ponteiro, pressionamento, desativação e erro têm prioridade para que esses estados continuem visíveis.

| Variável | Controles | Padrão |
|:---|:---|:---|
| `--sf-toast-background-color` | Camada sobre a superfície elevada da notificação. Uma classe de status, como `sf-toast--neutral` ou `sf-toast--info`, define a cor. Sem status, a camada não aparece e a variável não produz efeito. | `var(--sf-surface-container)` (varia conforme estado) |
| `--sf-toast-color` | Cor do título e do texto de apoio. | `var(--sf-on-surface)` (varia conforme estado) |
| `--sf-toast-border-color` | Cor da borda. | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | Espessura da borda nos quatro lados. | `var(--sf-px)` |
| `--sf-toast-radius` | Raio dos cantos. | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | Espaçamento antes e depois do conteúdo no eixo em linha. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | Espaçamento acima e abaixo do conteúdo. A primeira linha cabe na altura de um controle baixo. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | Espaço entre o ícone, o texto e o botão de fechar. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### Funcionamento interno

As demais variáveis são internas. Os modificadores definem seus valores, e as partes do componente os utilizam. Os nomes e a implementação podem mudar a cada versão. Evite defini-las no projeto. Os valores padrão vêm das regras de base (`.sf-toast`). Apenas os modificadores definem as variáveis sem valor padrão.

| Variável | Padrão | Definições |
|:---|:---|:---|
| `--sf-toast--background-color` | Sem valor padrão. Definida por modificadores, como `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | Sem valor padrão. Definida por modificadores, como `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | Sem valor padrão. Definida por modificadores, como `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | Sem valor padrão. Definida por modificadores, como `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | Sem valor padrão. Definida por modificadores, como `.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## Veja também

- [Avisos](/pt-br/components/feedback/alerts/)
- [Componente inteligente de notificação](/pt-br/smart/feedback/toast/)
