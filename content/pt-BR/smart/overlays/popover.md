---
title: "Painel flutuante"
description: "Abra um painel junto a um botão para exibir filtros, opções ou uma lista. Ao fechar o painel, o foco retorna ao botão."
---

# Painel flutuante

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

O popover abre ao lado de um botão e pode conter um filtro, configurações de campo ou uma lista de itens para adicionar. Pressione `Escape` ou clique fora para fechá-lo e retornar o foco ao botão. Utilize um [menu de contexto](/pt-br/smart/navigation/context-menu/) para ações sobre um objeto, um [dropdown](/pt-br/smart/navigation/dropdown/) para escolher um valor de formulário e um [dialogo modal](/pt-br/smart/overlays/modal/) para uma tarefa que exige a atenção completa do usuário.

## Exemplo

:::example {id="smart-components/popover/overview" label="Resultado"}
:::

## Marcação

Coloque um botão e uma superfície dentro do `<sf-popover>`.

```html
<sf-popover label="Filtro por status">
  <sf-button slot="trigger" text="Status"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

Dê o botão `slot="trigger"` e a superfície `slot="content"`. Ambos permanecem onde o modelo os renderiza. Clicar em qualquer lugar no botão alterna a superfície. Clicar dentro da superfície pertence ao seu conteúdo.

A superfície fornece um fundo, raio de canto, sombra e rolagem quando o seu conteúdo ultrapassa a altura disponível. O conteúdo define seu próprio preenchimento. A superfície reserva `--sf-focus-room` (4 px) ao redor dos lados para que possa rolar sem cortar o anel de foco.

## Variantes

### Escolha da sobreposição

Tooltips, controles de ajuda com ícone de pergunta e popovers utilizam o mesmo mecanismo de posicionamento. Eles abrem ao lado do elemento anfitrião, permanecem dentro da viewport e fecham com `Escape`. Escolha um com base no seu disparador e no seu conteúdo.

| Tarefa | Component | Como abre |
|:---|:---|:---|
| Dê um ícone de botão ou número um rótulo curto ou atalho de teclado | [Dica de contexto](/pt-br/smart/feedback/tooltip/) | Aguarde ou foque, após meio segundo. Em um telefone, pressione e mantenha. |
| Explicar um rótulo de campo ou configuração | [Ícone de ajuda](/pt-br/smart/feedback/help-mark/) | Clique no botão de pergunta separada ao lado do rótulo. |
| Exiba um filtro, configurações, lista ou formulário com vários campos | `sf-popover` | Clique no botão. O foco pode mover-se para o painel e retornar quando ele for fechado. |

Mantenha links e botões fora de tooltips. Coloque conteúdo interativo em um marcador de ajuda ou em um popover.

:::example {id="smart-components/popover/which" label="Dica de ferramenta, ícone de ajuda e painel flutuante"}
:::

### Posicionamento

Defina `placement` para posicionar a superfície em relação ao botão: `bottom-end` (padrão), `bottom-start`, `top-start`, `top-end`, `inline-start` ou `inline-end`. Posições lógicas refletem em layouts da direita para a esquerda.

:::example {id="smart-components/popover/placement" label="Seis posições"}
:::

A superfície permanece ao lado do botão no fluxo da página. Um ancestral com `overflow: hidden` o cortará. Deixe espaço abaixo do botão ou escolha um posicionamento diferente.

### Largura

Sem `width`, a superfície assume a largura da linha mais longa. Defina uma largura como `width="20rem"` quando o painel contém uma lista de linhas com comprimentos diferentes.

:::example {id="smart-components/popover/width" label="Largura"}
:::

## Comportamento

### Abertura e fechamento

Leia ou defina o atributo `open` para inspecionar ou alterar a visibilidade da superfície. Do código, use `show()`, `close()` ou `toggle(force)`. Chame `returnFocus()` para retornar o foco para o botão. Antes de abrir, o popover dispara um evento `sf-popover-open` cancelável. Antes de fechar, dispara um evento `sf-popover-close` cancelável com `{reason, unsaved}`. Após abrir, dispara `sf-popover-opened`. Após fechar, dispara `sf-popover-closed` com `{reason}`: `escape`, `outside`, `close` (o botão foi pressionado novamente) ou `api`.

Por padrão, clique fora ou pressione `Escape` para fechar a superfície. Com `dismissible="false"`, ambos estão desativados e a página chama `close()` a si mesma, por exemplo, após um passo de wizard.

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

Neste exemplo, o campo de busca recebe o foco quando a superfície é aberta, e a lista é filtrada quando ela é fechada.

:::example {id="smart-components/popover/focus-field" label="Foco no campo ao abrir o painel" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## Acessibilidade

- Dê um nome acessível à superfície. Defina `label` em `<sf-popover>` para fornecer seu `aria-label`. Use `surface-role` para escolher `dialog` (padrão), `menu`, `listbox` ou `group`. Se você definir `role` diretamente em `<sf-popover>`, o componente movimenta-o para a superfície e registra uma advertência.
- Dê um nome acessível ao botão. O componente define `aria-expanded` e `aria-haspopup` a partir do estado e do papel da superfície.
- O foco permanece no botão quando a superfície é aberta. Se os usuários interagirem com a superfície usando o teclado, mova o foco para o primeiro campo. Fechar o painel devolve o foco ao botão.
- `Escape` fecha a camada mais interna aberta primeiro. Por exemplo, se um calendário ou lista estiver aberto no popover, a primeira pressão fecha apenas esse controle. Uma superfície com `dismissible="false"` precisa de seu próprio botão de fechamento.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `placement` | string | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | Posição em relação ao botão. Top, bottom, start e end centralizam o painel no botão. Os sufixos -start e -end alinham as bordas correspondentes. Inline-start e inline-end correspondem a start-start e end-start. Start e end seguem a direção de escrita. No limite da viewport, a superfície desliza ao longo do botão ou inverte lados. |
| `label` | string | vazio | — | Nome acessível da superfície. Tecnologia assistiva anuncia uma superfície com um papel, mas sem rótulo, como sem nome. |
| `width` | string | vazio | — | Largura da superfície. Se não definido, a linha mais longa determina a largura, o que pode tornar uma lista de nomes excessivamente larga ou desigual. |
| `offset` | string | vazio | — | Espaço entre o botão e o painel, como um token (var(--sf-space-1/3)) ou comprimento CSS. Quando vazio, o painel se encosta no botão ou deixa espaço para sua seta. |
| `arrow` | boolean | falso | — | Desenhe uma seta apontando para o botão. Desativada por padrão. Um único filtro aplica a sombra de overlay ao painel e à seta juntos. Com uma seta, o painel próprio não rola, e o deslocamento padrão é o alcance da seta (espaço 1/2) a menos que o deslocamento o sobrescreva. |
| `dismissible` | boolean | verdadeiro | — | Permita cliques com a tecla Escape e fora do panel para encerrar o elemento. Consumidores que gerenciam a encerramento por conta própria podem desativar isso e chamar close() quando apropriado. |
| `surface-role` | string | `dialog` | `dialog`, `menu`, `listbox`, `group` | O papel da superfície para tecnologia de assistência. Defina isso no sf-popover. A superfície recebe o papel e o disparador recebe aria-haspopup. |
| `unsaved` | boolean | falso | — | — |
| `open` | boolean | falso | — | Visibilidade da superfície. Leia ou defina o atributo refletido. |
| `anchor` | objeto | `null` | — | Atribua a superfície a um controle, como um chip, cabeçalho de coluna ou célula, em vez do disparador. O foco retorna ao anel ao fechar, e ao clicar nele enquanto estiver aberto, a superfície é encerrada (`reason` `close`). Sem anel, a superfície abre ao lado do seu hospedeiro e do disparador. Propriedade apenas. |

#### Comuns a todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. O modelo integrado é `default`. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados para o elemento renderizado, tais como `max-width: 20rem`. |

Cada atributo tem uma propriedade correspondente do tipo camelCase. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | boolean | Alternar o painel ou passar um booleano para forçar um estado particular. |
| `show()` | boolean | Abra o painel. |
| `close(args?: object)` | boolean | Feche o painel. |
| `returnFocus()` | vazio | Retorne o foco para o disparador. |

### Eventos

Eventos são disparados no elemento e propagam. Os nomes dos eventos utilizam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Consulte o [modelo de componente](/pt-br/guide/smart-components/model/#interface-básica) para eventos compartilhados por todos os componentes.

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-popover-open` | objeto vazio | Fogo antes de abrir via `show()`, `toggle()` ou o disparador. Cancelar com `preventDefault()` para manter a superfície fechada e fazer o retorno retornar `refused`. Após a abertura, o componente dispara `sf-popover-opened`. |
| `sf-popover-opened` | objeto vazio | A superfície foi aberta. Incêndios após `open` tornam-se `true` através de `show()` ou uma configuração direta na página. |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Fires before closing via `close()`, `toggle()`, o disparador, Escape, ou um clique externo. Cancela com `preventDefault()` para manter a superfície aberta. `detail.reason` identifica a causa. Após o fechamento, o componente dispara `sf-popover-closed`. |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Fogo após `open` tornar-se `false`. `detail.reason` identifica a causa (`api` se a página definir a propriedade). |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-popover>`, contrato `smart.popover` versão `1.11.0` |
| Distribuição | Framework release `ui-da57c86bfa12` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. Documentado e testado em sua própria situação. A validação do produto está pendente, e o componente pode mudar em versões futuras. |
| Antes do código carregar | No placeholder. Veja [Espaço reservado antes do código carregar](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/popover` |
| Regra de classe | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-popover` |

## Veja também

- [Menu de contexto](/pt-br/smart/navigation/context-menu/) — ações em um objeto.
- [Painel deslizante](/pt-br/smart/overlays/drawer/) — uma panela lateral para o workspace.
- Recipe: [Lista de notificações](/pt-br/recipes/notify/notifications/)
