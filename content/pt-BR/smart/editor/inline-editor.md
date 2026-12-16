---
title: "Editor em linha"
description: "Edite os títulos e parágrafos diretamente na página e receba o modelo de conteúdo atualizado."
---

# Editor em linha

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

O editor inline permite que os usuários editem texto de títulos e parágrafos (`content.heading` e `content.paragraph`) diretamente na página. Suporta as funcionalidades do modelo de conteúdo: negrito, itálico, código, links e componentes inline (`badge`, `kbd`, `icon` e `button`). O modelo não possui listas. As alterações retornam como modelo de conteúdo, e não como HTML.

## Exemplo

:::example {id="smart-components/inline-editor/overview" label="Editar os termos de entrega"}
:::

## Marcação

Coloque `<sf-editor-inline>` na página. O elemento não possui saída visível. Sua presença informa o Loader SIMAI Framework para carregar o editor por demanda.

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">Entrega na cidade — <strong>grátis</strong>.</p>
```

O elemento não possui atributos obrigatórios. Especifique o alvo de edição em uma chamada ao `SF.Composition.startInlineEdit(element, options)` ou ao método `edit({element, options})` do elemento. Aguarde o `customElements.whenDefined('sf-editor-inline')` primeiro. Se você chamar o método antes de carregar o editor, ele retorna o erro `inline_editor_not_loaded`. Iniciar outra sessão em um elemento já sendo editado retorna o erro `inline_edit_active`.

## Comportamento

### Opções de edição

- `content` é o modelo de conteúdo atual. Se omitido, o editor lê o texto do elemento.
- `nodeId` é o nó Document's `id` para inclusão em eventos.
- `label` fornece um nome acessível para o campo de edição, como “Parágrafo”.
- `marks` limita o formatação a um subconjunto de `strong`, `em`, `code` e `strike`.
- Defina `links` para `false` para desativar links.
- `messages` fornece rótulos da barra de ferramentas personalizada.
- `toolbar` controla quando a barra de ferramentas aparece. Com `'selection'` (padrão), ela aparece acima do texto selecionado apenas enquanto houver seleção. Com `'session'`, ela permanece acima do elemento durante toda a edição. Em celulares (abaixo de `md`), ambos os modos exibem uma faixa de ícones acima do teclado on-screen durante toda a sessão.
- `enter` controla `Enter`. Com `'save'` (padrão), ele salva a edição. Com `'new-block'`, salva o texto antes do foco e inclui o restante do texto no campo `next` do componente `sf-editor-inline-change`, para que um editor de blocos possa criar o próximo bloco. Em ambos os modos, `Shift+Enter` insere uma quebra de linha, e sair do campo salva.

A barra de ferramentas de formatação agrupa botões de ícones do tipo `1/2` com ações separadas por 4 px. Formatação vem em primeiro, seguida de um divisor e dos controles de link. Ações que não cabem são movidas para o menu ⋯ Mais.

A chamada retorna `{element, commit, cancel, value}`. Chame `commit()` ou `cancel()` para finalizar a edição programaticamente. Chame `value()` para ler o modelo atual.

No exemplo, o cabeçalho permite apenas itálicos (`marks: ['em']`) e desativa links (`links: false`). Como resultado, `Ctrl+B` e a inserção de um link não têm efeito. O log mostra os eventos de edição.

:::example {id="smart-components/inline-editor/options" label="Título que aceita apenas itálico" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### Eventos

Os eventos originam-se no elemento sendo editado e propagam-se até `document`:

- `sf-editor-inline-input` carrega `{id, content}` após cada mudança.
- `sf-editor-inline-change` carrega `{id, content}` em `Enter` ou perda de foco. Com `enter: 'new-block'`, `Enter` envia `{id, content, next}`.
- `sf-editor-inline-cancel` carrega `{id}` em `Escape` e restaura o elemento original HTML.

Salve o resultado comprometido através do seu contrato de revisão, valide o Document e renderize a página novamente.

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: 'Parágrafo',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

O exemplo anterior registra esses eventos.

### Componentes inline

Um componente inline ocupa uma posição de cursor. Os usuários não podem editar seu conteúdo, aplicar formatação nele ou incluí-lo em um link. A tecla de seta para cima ou para baixo move o foco para além do componente inteiro. `Backspace` ou `Delete` o remove como unidade, e uma seleção de texto pode incluí-lo. Copiar e colar dentro do editor de texto preserva o componente. Elementos `<kbd>`, `<sf-badge>`, `<sf-icon>` e `<sf-button>` colados com atributos declarados também se tornam componentes inline. O editor preserva entradas desconhecidas e exibe um placeholder para elas durante a edição. Veja [Componentes inline](/pt-br/guide/layouts/content-and-data/structured-text/#componentes-embutidos-no-texto) para componentes e opções suportadas.

Remova a tecla `Ctrl+S` com uma pressionada de `Backspace`, ou copie o ícone e cole-o no final do parágrafo. O ícone colado mantém seu tipo de componente.

:::example {id="smart-components/inline-editor/components" label="Tecla e selo em um parágrafo" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### Segurança

- O editor aceita URLs relativas, links de fragmento e os esquemas `http`, `https`, `mailto` e `tel`. Ele rejeita outros URLs.
- Quando os usuários colam de Word ou de uma página web, o editor mantém apenas o formatação permitido tanto pelo modelo de conteúdo quanto pelo `marks`.
- Events carregam o modelo, então apenas o markup validado pelo modelo pode entrar no Document.

## Acessibilidade

- Durante a edição, o elemento torna-se um campo `role="textbox"` com borda visível e um nome acessível do `label`. Forneça o rótulo na linguagem da página.
- `Ctrl+B`, `Ctrl+I` e `Ctrl+E` alternam negrito, itálico e código. `Ctrl+K` abre o campo de URL do link. Use `Cmd` no Mac.
- `Ctrl+Z` desfaz uma edição. `Ctrl+Shift+Z` e `Ctrl+Y` a reativam.
- Botões de formatação exibem `aria-pressed` e mostram o atalho do teclado em seus tooltips.
- A barra de ferramentas é um único parada `Tab`. Retornando com `Tab` foca o botão mais recentemente usado. `←` e `→` movem-se entre os botões ao longo da linha e realizam sobreposição no final. `Home` e `End` movem-se para o primeiro e último botão. `Escape` retorna ao texto. O campo e os botões do diálogo de link mantêm seu comportamento habitual.
- `Enter` salva. Com `enter: 'new-block'`, também retorna o texto restante em `next`. `Escape` cancela, e ao mover o foco para fora salva. A entrada IME continua sem interrupção.
- Rótulos da barra de ferramentas seguem o idioma da página (Inglês ou Russo).

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, tais como `max-width: 20rem`. |

Cada atributo possui uma propriedade de elemento em camelCase, como `iconStart` para `icon-start`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `edit(args: object)` | objeto | Iniciar a edição de um elemento de tela (`SF.Composition.startInlineEdit`). As opções incluem `content`, `nodeId`, `label`, `marks`, `links`, `messages`, `toolbar`, e `enter`. O modo padrão da barra de ferramentas, `selection`, mostra a barra de ferramentas acima de uma seleção de texto. No modo `session` permanece acima do elemento durante a edição. Nos telefones, a barra de ferramentas fica acima do teclado na tela em ambos os modos. O modo padrão Intro, `save`, salva a edição. No modo `new-block`, Insira Salva o texto antes do cursor e retorna o texto restante no `next` para o editor de blocos. |

### Eventos

Os eventos se propagam a partir do elemento. Os nomes dos eventos usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Veja o [Base interface](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | Fogo no elemento editado quando seu texto muda durante a edição. |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | Fogo no elemento editado quando Enter é pressionado ou perda de foco salva seu conteúdo. Com `enter: 'new-block'`, Enter salva o texto antes do cursor, e `detail` inclui o texto restante em `next` para o bloco seguinte do elemento hospedeiro. |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | Fogo no elemento editado quando Escape cancela a edição e restaura o anterior HTML. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-editor-inline>`, contrato `smart.editor-inline` versão `1.13.2` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Funciona no Studio e pode mudar em versões futuras. O uso do produto ainda não foi verificado. |
| Antes do código carregar | O servidor define `data-sf-skeleton="block"` para exibir um esqueleto de bloco enquanto o código carrega. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | O componente fornece seu próprio nome acessível e não possui papel intrínseco do leitor de tela. Controles com teclado: `Ctrl/Cmd+B`, `Ctrl/Cmd+I`, `Ctrl/Cmd+E`, `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, `Enter`, `Shift+Enter` e `Esc`. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-inline` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-inline` |

## Veja também

- [Camada do editor](/pt-br/smart/editor/composition-overlay/) seleciona o nó cujo texto é editado.
- [Edição de texto inline](/pt-br/guide/layouts/editor/inline-text/) explica como o editor de página inicia a edição e salva o resultado.
