---
title: "Mensagens temporárias"
description: "Mostre brevemente o resultado de uma ação sobre a interface, sem interromper o trabalho da pessoa."
---

# Mensagens temporárias

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

Uma mensagem temporária confirma o resultado de uma ação, por exemplo, “Alterações salvas” ou “Arquivo excluído — Restaurar”. Ela aparece em um canto da tela e pode desaparecer automaticamente.

Para uma condição que persiste na página até ser resolvida, use [Aviso](/pt-br/smart/feedback/alert/). Para um estado do produto inteiro acima do cabeçalho, use [Barra de avisos](/pt-br/smart/feedback/alert-bar/). Quando a pessoa precisar tomar uma decisão antes de continuar, use uma caixa de diálogo de confirmação.

Consulte [Notificação temporária](/pt-br/components/feedback/toast/) para criar mensagens com classes CSS ou usar a região de notificações da página com `SF.notify`.

## Exemplo

:::example {id="smart-components/toast/overview" label="Resultado"}
:::

## Marcação

Informe um título e acrescente descrição, ícone ou ação conforme a necessidade.

```html
<sf-toast status="success" icon="check_circle" heading="Alterações salvas"
  supporting-text="A nova versão está disponível para os participantes do projeto."></sf-toast>
```

`heading` resume o resultado. `supporting-text` acrescenta uma explicação no tamanho normal de texto. `icon` fornece um ícone decorativo.

## Variantes

### Status

`status` • padrão `neutral` • [referência](#atributos)

`status` aceita `neutral`, `info`, `success`, `warning` e `error`. Escolha o status pelo significado. Para exibir um ícone, defina `icon` separadamente.

:::example {id="smart-components/toast/status" label="Status da mensagem"}
:::

## Comportamento

### Duração da mensagem

Por padrão, a mensagem permanece até ser fechada. `duration` define sua duração em milissegundos. A contagem pausa enquanto o ponteiro ou o foco estiver dentro da mensagem. Para mensagens com ação, omita `duration` e permita que a pessoa decida quando agir.

```html
<sf-toast status="success" heading="Link copiado" duration="5000" role="status"></sf-toast>
```

### Ação e fechamento

`action-text`, `action`, `actions-layout`, `closable` • [referência](#atributos)

`action-text` exibe o botão e `action` identifica a ação no evento. O botão usa um tom da cor do status. Reserve esse espaço para ações reversíveis: confirme a exclusão em um diálogo e ofereça “Restaurar” na mensagem.

Uma única ação fica ao lado do texto quando a mensagem tem mais de 20rem de largura e passa para baixo em larguras menores. `actions-layout="under"` mantém o botão sempre abaixo do texto. Adicionar uma segunda ação com `secondary-action-text` também posiciona os dois botões abaixo.

O texto pode incluir um link “Saiba mais” para a ajuda. Use botões para as demais ações.

:::example {id="smart-components/toast/actions" label="Ação ao lado ou abaixo do texto" log="sf-toast-action sf-toast-close" log_open=false}
:::

Ativar a ação dispara `sf-toast-action` com `detail.action`. Fechar dispara `sf-toast-close` e remove o elemento. A aplicação executa a operação correspondente.

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('Mensagem fechada'));
```

No exemplo, “Restaurar” devolve o arquivo excluído à lista enquanto a mensagem permanece visível.

:::example {id="smart-components/toast/undo" label="Desfazer a exclusão" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` oculta o botão de fechar. Nesse caso, a mensagem só pode ser fechada pelo temporizador ou pelo método `close()`.

### Posicionamento

Use [ `SF.notify` ](/pt-br/guide/functions/actions/notify/) para mostrar o resultado de uma ação na região de notificações da página, acima de qualquer janela modal aberta. Use um contêiner próprio com `<sf-toast>` quando a aplicação precisar controlar a posição e as mensagens exibidas.

Cada componente representa uma mensagem. O contêiner da aplicação define a posição, a ordem e o número de mensagens visíveis. Um padrão comum é uma coluna fixa em um canto da janela com `fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`. Insira cada mensagem com `append()`. Ela se remove ao fechar ou ao atingir `duration`.

No exemplo, uma moldura de 12rem de altura representa a tela. `contain: layout` faz dela o limite do contêiner fixo, para a mensagem aparecer no canto da moldura. Na página real, posicione o contêiner no canto da janela.

:::example {id="smart-components/toast/container" label="Posicionamento"}
:::

Essa regra vale para contêineres próprios. Um modal aberto fica acima da camada `z-9`. Para mostrar o resultado de uma ação do modal em um contêiner próprio, faça-o após `close()`. A região de `SF.notify` já fica acima do modal e pode ser usada enquanto ele está aberto.

## Acessibilidade

- Para mensagens dinâmicas, mantenha uma região com `role="status"` desde o carregamento inicial. O leitor de tela anuncia as mensagens inseridas nela, sem exigir uma função em cada mensagem. Criar a região e seu texto ao mesmo tempo pode impedir o anúncio. Sem um contêiner permanente, use `role="status"` na própria mensagem para resultados comuns ou `role="alert"` para erros urgentes. Mensagens presentes desde o carregamento inicial podem ser lidas como texto comum.
- `close-label` define o nome acessível do botão de fechar. O componente fornece o nome padrão no idioma da página. Defina o atributo para personalizá-lo.
- Evite etapas obrigatórias ou informações essenciais em mensagens que desaparecem. O temporizador pausa com o ponteiro ou o foco, mas pode expirar antes que a pessoa alcance a mensagem.
- As ações e o fechamento usam botões nativos na ordem normal de `Tab`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `status` | texto | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Cor por significado, por exemplo, `success` ou `error`. `default` e `primary` também são aceitos e significam `neutral` e `info`. |
| `icon` | texto | vazio | — | Nome opcional da ícone decorativa. |
| `heading` | texto | vazio | — | — |
| `supporting-text` | texto | vazio | — | Texto auxiliar breve do tamanho normal do texto principal. |
| `action-text` | texto | vazio | — | Rótulo visível da primeira ação opcional. Se action-href estiver definido e não houver segunda ação, o botão funciona como link para o endereço. |
| `action` | texto | `action` | — | Valor estável da ação transmitida para o sf-toast-action. |
| `action-href` | texto | vazio | — | Endereço para uma ação de navegação como “Abrir”, “Ver” ou “Saiba mais”. Se houver endereço e nenhuma segunda ação, a ação vira um link (&lt;a&gt; com classes de botão), permite navegação nativa e é informada em sf-toast-action. |
| `secondary-action-text` | texto | vazio | — | Rótulo visível da segunda ação. Quando ela existe, as duas ações são botões abaixo do texto e action-href perde o efeito. |
| `secondary-action` | texto | `secondary` | — | Identificador estável da segunda ação, enviado em sf-toast-action. |
| `actions-layout` | texto | `auto` | `auto`, `under` | Onde está a ação: auto — na linha com o texto, enquanto a mensagem for suficientemente larga, e abaixo do texto, quando já; under — sempre abaixo do texto, para texto longo. Qualquer outra palavra — auto. |
| `closable` | booleano | sim | — | Mostra explicitamente a ação de fechamento. |
| `close-label` | texto | — | — | Rótulo do nome da ação de fechamento na linguagem da página. Vazio — texto na linguagem da página (em inglês «Close message»). |
| `duration` | número | `0` | a partir de 0 | Tempo explícito de vida em milissegundos. O zero deixa a mensagem até o fechamento. |
| `role` | texto | vazio | vazio, `status`, `alert` | O papel da área ativa é apenas para a resposta dinamicamente inserida. |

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
| `close()` | objeto | Igual ao dismiss: envia o sf-toast-close e remove a notificação. |
| `show(args?: object\|string)` | objeto | Ação show. |
| `setState(nextState: object)` | objeto | Converte cada chave em atributo no formato kebab-case. false, null, undefined ou um valor vazio removem o atributo. true cria o atributo vazio. Os demais valores são convertidos em texto. |
| `onAction(handler: function, options?: object\|boolean)` | objeto | Registra um tratador de sf-toast-action, chamado com (action, detail, event). Valores que não sejam funções são ignorados. |
| `onClose(handler: function, options?: object\|boolean)` | objeto | Adiciona um tratador sf-toast-close; o tratador é chamado com (detail, event). Um tratador que não é uma função é ignorado. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-toast-action` | `{ action: string }` | Envia-se uma vez ao ativar a ação opcional e disponível. |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Aparece uma vez antes de o aviso ser fechado por comando do código. |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-toast>`, contrato `smart.toast`, versão `1.4.10` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como uma string de estado; o nome do componente define ele mesmo; com teclado: `Tab`. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/toast` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-toast` |

## Veja também

- [Notificação temporária](/pt-br/components/feedback/toast/) apresenta as mensagens com classes CSS.
- [Aviso](/pt-br/smart/feedback/alert/) mantém uma mensagem no fluxo da página.
- Receitas: [“Fazer uma encomenda”](/pt-br/recipes/edit/checkout/), [“A remoção”](/pt-br/recipes/remove/delete/), [“Fórma de configuração”](/pt-br/recipes/edit/settings-form/)
