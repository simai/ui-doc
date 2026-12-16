---
title: "Seletor de interlocutor"
description: "Mostre o interlocutor atual no botão e permita escolher outro em um menu para iniciar uma nova conversa."
---

# Seletor de interlocutor

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

O seletor mostra com quem você está conversando e permite escolher outro interlocutor. O aplicativo fornece a lista, e o seletor informa a escolha. Cada conversa pertence a um único interlocutor. Ao escolher outro, o seletor pede que o aplicativo inicie uma conversa. Coloque-o acima do feed do chat quando houver vários interlocutores disponíveis.

**Componente do conjunto `chat`.** O componente é distribuído em [SIMAI Chat](/pt-br/sets/chat/) (`simai/ui-chat`, pacote npm `@simai-studio/chat`), sob a licença [Pro](/pt-br/sets/licence/). O exemplo e a referência desta página usam a versão do conjunto carregada pelo site. O selo indica a versão do componente nessa distribuição. Consulte [Chat](/pt-br/sets/chat/#versão-do-conjunto) para ver as versões dos demais componentes.

## Exemplo

:::example {id="smart-components/chat-interlocutor/overview" label="Assistentes e bases de conhecimento da pessoa"}
:::

## Marcação

Declare a tag com o interlocutor atual na marcação: `<sf-chat-interlocutor value="…">`. A aplicação fornece a lista pela propriedade `options`, ou o servidor a inclui em um bloco de configuração dentro do elemento (consulte [Escolha e uma nova conversa](#escolha-e-uma-nova-conversa)).

- `options` lista parceiros de bate-papo `[{id, title, kind?}]`. `kind: "knowledge"` identifica um assistente da base de conhecimento. `title` é um texto simples.
- `value` — identificador do interlocutor atual. O valor é controlado: o próprio elemento não o modifica, ele é definido pela aplicação quando um novo diálogo é iniciado.

## Variações

### Assistentes e bases de conhecimento

Os seus assistentes chegam primeiro, os assistentes de conhecimento — com a sua própria seção, quando há ambos. No menu, com oito interlocutores, aparece uma função de pesquisa.

:::example {id="smart-components/chat-interlocutor/knowledge" label="Menu com dois grupos"}
:::

## Estados

### Um interlocutor

Um interlocutor é um nome, não uma opção: o botão está desativado, sem `aria-haspopup` e `aria-expanded`, a seta está escondida, e a ação `open` responde com a recusa e a razão `single`.

:::example {id="smart-components/chat-interlocutor/single" label="Um único interlocutor"}
:::

## Quando usar

### Escolha e uma nova conversa

Repetir a escolha do interlocutor atual não fornece nenhuma informação. Após `sf-chat-interlocutor-select`, a aplicação inicia a conversa e formula as `value` por conta própria.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "Meu assistente"},
                 {"id": "shop", "title": "Suporte para a loja", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

A conversa com um interlocutor que o servidor não exibe é chamada de ”Assistente”, e não de uma string vazia. A ação `setOptions(options)` faz o mesmo que a propriedade `options`, e `open()` — o mesmo que um clique.

### Aparência

Variáveis públicas: `--sf-chat-interlocutor-color`, `--sf-chat-interlocutor-icon-color`, `--sf-chat-interlocutor-hover-background-color`, `--sf-chat-interlocutor-radius` e `--sf-chat-interlocutor-height`.

## Acessibilidade

- A tecla aciona `aria-haspopup="menu"` e `aria-expanded` desde o início; o seu nome é «Assistente: &lt;nome&gt;», e a descrição oculta indica que a escolha iniciará uma nova conversa.
- Os itens do menu são botões de rádio, o item selecionado está marcado; teclado – menu [Menu de contexto](/pt-br/smart/navigation/context-menu/): setas, Home, End, letras, Escape retorna o foco para o botão.

## Referência da API

Esta referência vem do manifesto componente do pacote `chat` no lançamento `chat-1b76c55e12c8`, construído contra o lançamento Framework `ui-22467e65a6a9`. Ele é atualizado a cada lançamento. Para corrigir uma descrição, edite o manifesto.

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `search-placeholder` corresponde a `searchPlaceholder`. A propriedade do atributo `template` se chama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-interlocutor>` |
| Finalidade | Com quem se conversa: os participantes do servidor no menu de contexto do Framework SIMAI, atualmente selecionado, e a escolha de outro participante é informada aa aplicação, para que ele inicie uma nova conversa. Um participante é um nome, e não uma seleção. |
| Contrato | `smart.chat-interlocutor`, versão `1.0.9` |
| Distribuição | Pacote `chat` ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo de vida](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | experimental: A API pode mudar entre as versões. |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | `host-required` |

### Atributos

- `template` — `string`, por padrão `default`, valores: `default`. Nome do modelo de renderização; `default` — padrão.
- `root-class` — `string`, por padrão, vazio. As classes CSS para o elemento desenhado.
- `root-style` — `string`, por padrão, está vazio. Os estilos para o elemento desenhado, como `max-width: 20rem`.
- `value` — `string`, por padrão, vazio. interlocutor atual; solicita a outro através de `select {id}`, e a aplicação registra essa solicitação, quando um novo diálogo estiver pronto.
- `options` — `array` de `object`, por padrão `[]`. Participantes (`bootstrap.interlocutors`): propriedade ou ilha JSON; a partir de oito, um mecanismo de busca aparece.

### Métodos

- `setOptions(args: object)` — retorna `object`. Os interlocutores, como propriedade `options` (ação `set-options`); `kind: knowledge` é exibido com seu próprio título, e, a partir da opção oito no menu, aparece a busca.
- `open()` — retorna `object`. Abre o menu ao pressionar; cancela `single` se houver menos de dois interlocutores.

### Eventos

Todos os eventos são associados diretamente ao elemento e aparecem. Conforme explica o glossário geral: [Nomes e termos comuns](/pt-br/guide/smart-components/names/). Os eventos básicos do elemento são listados no capítulo [Modelo de componente → Interface básica](/pt-br/guide/smart-components/model/#interface-básica).

- `sf-chat-interlocutor-select` — `detail`: `{ id: any }`. Selecionado outro interlocutor.

### Acessibilidade

- Função: botão (`button`).
- Nome acessível: fornecido pelo componente.
- Teclas: `Tab`, `Enter`, `Space`.
- Foco: Uma botão padrão com `aria-haspopup=menu` e `aria-expanded=false`, intitulada ”Assistente: &lt;nome&gt;”, e com uma descrição oculta que revela o objetivo da mudança, mesmo antes de abrir o menu. O menu é `sf-menu-context` SIMAI Framework, com botões de rádio, o atual selecionado, e sua própria interface de teclado. Quando há apenas um interlocutor, a botão está desativada, sem `aria-haspopup` e `aria-expanded`, e sem a descrição.

### Marcação mínima

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### Origem

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## Veja também

- [Janela de conversa](/pt-br/sets/chat/chat-window/) — Contém o seletor de parceiro de chat.
- [Lista de conversas](/pt-br/sets/chat/chat-threads/) — as conversas do usuário.
- [Menu de contexto](/pt-br/smart/navigation/context-menu/) — O menu utilizado para a lista de parceiros.
