---
title: "Painéis e campos de propriedades"
description: "Mantenha a biblioteca de blocos e as propriedades do nó selecionado em painéis que deixam a tela de edição visível."
---

# Painéis e campos de propriedades

Esta página apresenta os painéis laterais acoplados do editor e os campos de propriedades do nó selecionado.

## Painéis laterais

Para manter a biblioteca e as propriedades do nó selecionado ao lado da tela de edição, use `<sf-drawer>` no modo `docked`. O painel passa a ocupar uma região da página, sem escurecer o fundo nem reter o foco. O contêiner com `data-sf-drawer-dock-host` reserva em cada lado a largura do painel aberto.

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="Blocos">
  <sf-sortable group="blocks" mode="copy" label="Biblioteca de blocos">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="Propriedades">…</sf-drawer>
```

Comportamento dos painéis:

- Os painéis esquerdo e direito podem ficar abertos ao mesmo tempo. O espaço de cada lado é calculado separadamente.
- Em telas estreitas, o painel se sobrepõe à página sem reduzir sua largura.
- Se o editor de texto ou uma operação de arrastar já tratou Escape, o painel continua aberto.
- A variável `--sf-drawer-dock-block-start` define a altura do cabeçalho do editor acima dos painéis.

Os painéis acoplados são adequados quando o usuário alterna com frequência entre a tela de edição e as configurações. Para confirmações rápidas ou ajustes após os quais o usuário volta à página, use `<sf-modal>` ou um Drawer modal. Consulte [Painel lateral](/pt-br/smart/overlays/drawer/).

## Campos de propriedades do nó

Cada tipo pode publicar um **manifesto do editor** (`simai.composition.editor-manifest`) para gerar o painel de propriedades. Ele descreve os campos editáveis: o destino da escrita (`props`, `data` ou `presentation`), o tipo de campo, os limites, as opções, o valor padrão e as chaves dos rótulos.

Os tipos disponíveis são `choice` (seleção em uma lista), `integer` (inteiro), `text` (texto) e `toggle` (interruptor). Por exemplo, uma seção permite escolher `surface` ou `contrast`, a grade aceita de 1 a 12 colunas e um título pode ter nível de 1 a 6.

O manifesto do editor não modifica o Recipe nem o Document. Suas indicações de permissão são apenas nomes para consulta no registro do produto. Cabe ao produto controlar permissões, traduções, rascunhos, salvamento e publicação. Para exibir campos sem scripts, use a renderização no servidor (`renderFieldFallback`) e processe o formulário enviado com `parseFieldSubmission`.
