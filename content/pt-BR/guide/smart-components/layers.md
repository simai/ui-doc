---
title: "Janelas e painéis"
description: "Veja como diálogos, painéis, popovers, menus e notificações compartilham a pilha de camadas, controlam o foco, comunicam o motivo do fechamento e solicitam confirmação."
---

# Janelas e painéis

Diálogos, painéis laterais, popovers, menus, listas suspensas e notificações abrem camadas sobre a página. O Core do SIMAI Framework as organiza em uma pilha compartilhada. Veja como controlar o foco, identificar o motivo de fechamento e solicitar uma decisão da pessoa por uma regra da composição.

## Uma pilha de camadas

Cada componente que aparece acima da página registra com a camada **documentŞs e declara seu comportamento:

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| Campo | Significado |
|:---|:---|
| `kind` | `modal` para um diálogo, `panel` para um painel, `surface` para um popover ou `toast` para uma notificação |
| `locks-page` | Bloqueia a rolagem da página |
| `traps-focus` | Mantém o teclado focado dentro da camada |

- A pilha atribui a cada camada um índice z da mesma escala de símbolos, na ordem em que as camadas se abrem. A camada mais recentemente aberta está no topo.
- Apenas a camada superior manipula Escape, cliques fora da camada e Tab. As camadas abaixo dela ignoram essas interações.

## Preservar o contexto do aplicativo

Quando uma camada se renderiza fora de seu hospedeiro através de um portal no final do `body`, ele carrega para cima:

- O hospedeiro resolveu `lang` e `dir`.
- O tema do ancestral mais próximo que define um.
- Os valores calculados das variáveis públicas CSS declaradas pelo hospedeiro.

A camada usa a mesma aparência, linguagem e direção de escrita que teria na localização do host. Se declarar `locks-page`, ainda bloqueia o rolamento da página.

## Foco

Uma camada com `traps-focus`:

- Move o foco para dentro quando ele se abrir.
- Mantém a Aba e o Shift+Tab dentro enquanto é a camada superior.
- Ao fechar, restaura o foco para o elemento que estava ativo quando a camada foi aberta. Se esse elemento não existir mais, o foco vai para a nova camada superior, então cai de volta para o ponto de referência da página mais próximo ou, finalmente, `body`.

Fechar uma camada abaixo do topo da pilha deixa o foco no lugar.

## Motivos de fechamento

Antes de fechar, uma camada envia um pedido **cancelável**, `<tag>-close {reason, unsaved}`. Depois de fechar, ele envia o `<tag>-closed {reason}`.

| `reason` | O que acionou o fechamento |
|:---|:---|
| `close` | O botão fechar camada |
| `escape` | A tecla de fuga |
| `outside` | Um clique no fundo ou fora da camada |
| `cancelled` | Uma ação explícita de cancelamento |
| `api` | Uma ação invocada por uma regra ou script |

- O `unsaved` vem da configuração da camada `unsaved`. Defina-a na página ou ligue-a a uma tecla que rastreia se o formulário mudou.
- O `dismissible: false` desativa o fechamento com o Escape ou um clique externo. As ações explícitas permanecem disponíveis.
- Num painel, o `cancel` se torna `close {reason: cancelled}`.

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('Fechar sem salvar as alterações?')) {
    event.preventDefault();
  }
});
```

## Perguntar à pessoa

O passo da regra `ask` abre uma camada e aguarda que ela se feche. Recebe uma resposta no formulário `{accepted, reason, value}`.

- O `accepted` é verdadeiro apenas quando o usuário invoca a ação de confirmação da camada através do papel `confirm` no seu pé de página ou um botão com o `data-sf-action="<id>.confirm"`.
- O passo armazena a resposta na sua chave e preserva a cadeia de causas. A regra pode então verificar a resposta, por exemplo com o `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`.

```html
<sf-modal id="ask-delete" heading="Excluir registro?">
  <p slot="content">Este registro será excluído permanentemente.</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">Excluir</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">Cancel</span>
    </button>
  </div>
</sf-modal>
```

## Veja também

- O [Regras](/pt-br/guide/smart-components/rules/) passa por um exemplo com o `ask`.
- O [Na página](/pt-br/guide/smart-components/page/) cobre pedidos canceláveis e o `data-sf-action`.
- O [Acessibilidade](/pt-br/guide/smart-components/accessibility/) descreve ações de teclado.
