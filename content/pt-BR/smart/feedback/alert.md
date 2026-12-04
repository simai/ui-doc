---
title: "Aviso"
description: "Exiba uma mensagem persistente no fluxo da página, com status, texto, até duas ações e um botão para fechar."
---

# Aviso

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

Um aviso permanece no fluxo da página até ser fechado. Use-o para alertar antes de uma ação, indicar erro no formulário ou mostrar o resultado de uma verificação. Para um resultado breve que aparece sobre a interface e desaparece sozinho, use [Mensagens temporárias](/pt-br/smart/feedback/toast/).

Para usar as mesmas classes diretamente em HTML estático, sem JavaScript, consulte [Avisos](/pt-br/components/feedback/alerts/).

## Exemplo

:::example {id="smart-components/alert/overview" label="Aviso e confirmação de sucesso" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## Marcação

Defina o status e o título do aviso.

```html
<sf-alert status="info" heading="Atualização disponível"
  supporting-text="Salve as alterações antes de atualizar a página."></sf-alert>
```

`heading` resume a mensagem. `supporting-text` acrescenta uma explicação com o tamanho de texto normal. O slot `supporting-text` aceita marcação, como um link para a ajuda no fim do texto.

```html
<sf-alert status="warning" heading="E-mail não entregue">
  <span slot="supporting-text">Verifique o endereço. <a href="/help/mail">Como fazer</a></span>
</sf-alert>
```

## Variantes

### Status

`status` • padrão `neutral` • [referência](#atributos)

Escolha `status` de acordo com o significado da mensagem. Os valores disponíveis são `neutral`, `info`, `success`, `warning` e `error`. Cada status inclui o ícone correspondente.

:::example {id="smart-components/alert/status" label="Status do aviso"}
:::

### Estilo

`appearance` • padrão `default` • [referência](#atributos)

`appearance` define como o aviso se distingue da área ao redor. Com `default`, ele tem fundo e borda. Com `outlined`, apenas borda. Com `flat`, apenas fundo, para os casos em que o contêiner já fornece a borda.

:::example {id="smart-components/alert/appearance" label="Estilos de aviso"}
:::

### Estrutura

`icon`, `action-text`, `secondary-action-text` • [referência](#atributos)

Só o título é obrigatório. `icon` substitui o ícone do status e `icon="none"` o oculta. `action-text` exibe a ação principal, `secondary-action-text` a secundária e `closable` o botão de fechar.

:::example {id="smart-components/alert/composition" label="Elementos do aviso"}
:::

### Ações na mesma linha ou abaixo do texto

`actions-layout` • padrão `auto` • [referência](#atributos)

Com `auto`, os botões ficam ao lado do texto quando há espaço e passam para baixo em larguras menores. Com `actions-layout="under"`, ficam sempre abaixo, o que ajuda com descrições longas e duas ações. O espaço abaixo do último botão é igual ao espaço acima do ícone.

O texto do aviso pode conter um link “Saiba mais” para a ajuda. Use botões para as demais ações.

:::example {id="smart-components/alert/actions-layout" label="Botão ao lado ou abaixo do texto"}
:::

## Comportamento

### Ações

`action` e `secondary-action` identificam as ações no código. Os padrões são `action` e `secondary`. Ao ativar um botão, o componente dispara `sf-alert-action`, que se propaga pelo DOM, e informa o valor do botão em `event.detail.action`. A aplicação executa a ação e o aviso permanece na página.

### Fechamento

Fechar dispara `sf-alert-close` com `event.detail.reason`. O motivo `close` identifica o botão e `api` identifica uma chamada por código. O elemento é removido após a animação de saída, ou imediatamente se a pessoa tiver solicitado movimento reduzido. `preventDefault()` mantém a mensagem na página. Use `close()` para fechá-la por código.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` passa ao tratador o valor da ação, `detail` e o próprio evento. `onClose(handler)` passa `detail` e o evento.

:::example {id="smart-components/alert/actions" label="Ação e fechamento" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### Criação por script

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: 'Não foi possível salvar',
  supportingText: 'Verifique sua conexão e tente novamente.',
  role: 'alert',
});
form.prepend(alert);
```

## Acessibilidade

- Uma mensagem presente desde o carregamento pode ser lida como texto comum. Para que o leitor de tela anuncie uma mensagem inserida após uma ação, use `role="status"`. Para um erro urgente, use `role="alert"`.
- O ícone é decorativo. Descreva em palavras o estado em `heading` para que o sentido seja compreensível independentemente da cor.
- As ações e o fechamento usam botões nativos na ordem normal de `Tab`. O botão de fechar recebe um nome acessível no idioma do componente. Use `close-label` para personalizar esse nome.
- Se o foco estava dentro do aviso, a aplicação deve devolvê-lo a um elemento relacionado, por exemplo, ao campo que originou a mensagem.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `status` | texto | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Cor por significado: `neutral`, `info`, `success`, `warning` ou `error`. `clear` e `danger` também são aceitos e significam `neutral` e `error`. |
| `appearance` | texto | `default` | `default`, `outlined`, `flat` | Tipo de aviso, um dos três: default — quadro e preenchimento de estado, outlined — apenas quadro, flat — preenchimento de estado sem quadro, com sombra elevada do cartão. |
| `icon` | texto | vazio | — | Sua própria ícone no lugar da ícone do estado; `none` oculta a ícone. |
| `heading` | texto | vazio | — | — |
| `supporting-text` | texto | vazio | — | Texto principal adicional em tamanho normal. |
| `action-text` | texto | vazio | — | Rótulo visível do principal ação opcional. |
| `action` | texto | `action` | — | Valor estável da ação transmitida para o sf-alert-action. |
| `secondary-action-text` | texto | vazio | — | Rótulo visível de ação secundária não obrigatória. |
| `secondary-action` | texto | `secondary` | — | Valor estável do segundo efeito transmitido para sf-alert-action. |
| `actions-layout` | texto | `auto` | `auto`, `under` | Onde estão as ações: auto — na linha com o texto, enquanto a notificação for suficientemente larga, e abaixo do texto, quando já; under — sempre abaixo do texto, para texto longo. Qualquer outra palavra — auto. |
| `closable` | booleano | não | — | Mostra explicitamente a ação de fechamento. |
| `close-label` | texto | — | — | Rótulo do nome da ação de fechamento na linguagem da página. Vazio — texto na linguagem da página (em inglês «Close alert»). |
| `aria-label` | texto | vazio | — | — |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

| Método | Retorno | Descrição |
| :--- | :--- | :--- |
| `onAction(handler: function, options?: object\|boolean)` | objeto | Adiciona um tratador sf-alert-action; o tratador recebe (action, detail, event). Retorna o rótulo. |
| `onClose(handler: function, options?: object\|boolean)` | objeto | Adiciona um tratador sf-alert-close; o tratador recebe (detail, event). Retorna o rótulo. |
| `dismiss()` | objeto | Envia sf-alert-close, em seguida remove a notificação do DOM após a animação de desaparecimento (imediatamente ao início do movimento de redução). Retorna o rótulo. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-alert-action` | `{ action: string }` | O interruptor de ação ([ data-action ] ou [ data-alert-action ]) foi ativado dentro da barra de avisos. Surge e com composed: true; não cancelável. O aviso permanece. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | O botão de fechar e os métodos `dismiss()` e `close()` solicitam o fechamento do aviso. O evento se propaga pelo DOM e tem `composed: true`. Chame `event.preventDefault()` para manter o aviso aberto. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-alert>`, contrato `smart.alert`, versão `1.5.5` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como uma string de estado; o nome do componente define ele mesmo; com teclado: `Tab`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert` |

## Veja também

- [Avisos](/pt-br/components/feedback/alerts/) apresenta a versão em classes CSS.
- [Mensagens temporárias](/pt-br/smart/feedback/toast/) exibe um resultado temporário sobre a interface.
- Receitas: [“Eleção de cartões”](/pt-br/recipes/find/choice-cards/), [“Funda com forma”](/pt-br/recipes/edit/dialog-form/), [“Fonte e cor”](/pt-br/recipes/edit/brand-theme/), [“Gaste e erros na forma”](/pt-br/recipes/edit/save-and-errors/), [“Status de pedido ou solicitação”](/pt-br/recipes/progress/order-status/)
