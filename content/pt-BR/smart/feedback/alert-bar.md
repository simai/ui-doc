---
title: "Barra de avisos"
description: "Exiba um aviso acima do cabeçalho, em toda a largura da página, quando um erro, um alerta ou uma informação exigir atenção imediata."
---

# Barra de avisos

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

A barra ocupa toda a largura acima do cabeçalho da página ou do painel administrativo. Use-a quando algo exigir atenção imediata, como disco quase cheio, falha no backup, site fora do ar ou atualização disponível. Uma única barra reúne os avisos, mostra primeiro o mais grave e usa a cor correspondente.

Para uma novidade que não exige ação, use [Mensagens temporárias](/pt-br/smart/feedback/toast/). Para manter a mensagem no fluxo da página, use [Aviso](/pt-br/smart/feedback/alert/).

## Exemplo

:::example {id="smart-components/alert-bar/overview" label="Avisos" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Marcação

Coloque uma única barra acima do cabeçalho. Forneça a lista de avisos em um bloco JSON gerado pelo servidor ou pela propriedade `items`.

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "O disco está 98% cheio.",
       "source": "Servidor", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "Liberar espaço", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "Falha no último backup do site shop.ru.",
       "action": {"label": "Abrir backups", "href": "/backups/"},
       "acknowledge": {"label": "Lido"}}
    ]}
  </script>
</sf-alert-bar>
```

Cada aviso aceita os seguintes campos.

| Campo | | Valor |
| :--- | :--- | :--- |
| `id` | obrigatório | Nome do estado do hospedeiro; chega em cada evento. |
| `level` | obrigatório | `error`, `warning` ou `info`. |
| `text` | obrigatório | O que aconteceu, em uma única frase. |
| `source` |  | Origem do aviso, por exemplo, “Servidor” ou “Site shop.ru”. |
| `time` | | Quando começou, ISO 8601. Dentro de um dia é lido como «5 minutos atrás», antes — pela data e hora. |
| `action` | | `{label, href}`: um rótulo de ação. |
| `acknowledge` | | `{label}`: botão «Lido»; sem `label` rótulo igual. |
| `dismissible` | | `false` não permite fechar a advertência ou os detalhes. |

A barra fica oculta quando a lista está vazia. Sempre que surgir ou desaparecer uma condição, a aplicação fornece novamente a lista completa.

## Variantes

### Nível

O campo `level` determina o significado e a cor de cada aviso. Use `error` para erro, `warning` para advertência e `info` para informação. Após ordenar os avisos, a barra assume a cor do primeiro.

:::example {id="smart-components/alert-bar/levels" label="Níveis" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### Tamanho

`size` • padrão `1/2` • [referência](#atributos)

O atributo `size` define o tamanho. Use `1/2`, o padrão, acima do cabeçalho do painel administrativo. Use `1` em páginas com texto maior. A altura da linha, o ícone, os botões e os espaçamentos acompanham o tamanho escolhido.

:::example {id="smart-components/alert-bar/sizes" label="Tamanhos 1/2 e 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Estados

### Recolhida

`minimized` • [referência](#atributos)

Quando há erro, o botão recolhe a barra e mantém visíveis a cor e o número de avisos. Clique novamente para expandi-la. O atributo `minimized` permite iniciar com a barra recolhida e preservar a escolha da pessoa entre páginas. Um erro novo expande a barra automaticamente.

:::example {id="smart-components/alert-bar/state-minimized" label="Recolhida" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Comportamento

### Ordem de exibição de vários avisos

A barra ordena os avisos por gravidade e, em cada nível, do mais recente para o mais antigo conforme `time`. O primeiro fica visível. O botão “Mais N” informa quantos estão ocultos e abre a lista abaixo da barra. Cada item tem sua própria ação, confirmação de leitura e fechamento. O mesmo botão, agora com o rótulo “Recolher lista”, ou `Escape` fecha a lista e recebe o foco de volta.

Quando a largura da barra fica abaixo de 38rem (608 px), o ícone, o texto e o botão de fechar ocupam a primeira linha. As ações e “Mais N” passam para baixo. Os botões conservam a largura do rótulo: primeiro o texto quebra e, se ainda faltar espaço, as ações passam para outra linha.

### Fechamento

- Uma **advertência** pode ficar oculta por um dia. `sf-alert-bar-close` inclui `hide: "day"`.
- Um aviso de **informação** pode ser dispensado em definitivo com `hide: "always"`.
- Em caso de **erro**, o botão recolhe a barra inteira. O aviso continua disponível.

Um aviso fechado ou marcado como lido sai da barra imediatamente. A aplicação guarda a escolha e omite esse aviso da próxima lista que enviar.

### Eventos

Todos os eventos se propagam pelo DOM e atravessam os limites do Shadow DOM.

| Evento | `detail` | Quando |
| :--- | :--- | :--- |
| `sf-alert-bar-navigate` | `{id, level, href}` | A pessoa acionou o link da ação. O evento pode ser cancelado. Por padrão, o navegador segue `href`. Se a página usar um roteador, ela pode cancelar o evento e assumir a navegação. |
| `sf-alert-bar-acknowledge` | `{id, level}` | A pessoa indicou que viu o estado. Cancelável. |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | Notificação fechada: `hide` — `day` ou `always`, `reason` — `close` (botão) ou `api` ( `close()`). Cancelável. |
| `sf-alert-bar-minimize` | `{minimized}` | Plaça de erro dobrada (`true`) ou estendida (`false`). |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### Fechar por código

`close(id)` fecha o aviso como o botão, com `reason: "api"`. O método retorna `{outcome: 'applied'}` ou `{outcome: 'refused', reason}`. O resultado `missing` indica um aviso ausente, `danger` indica erro ou aviso com `dismissible: false`, e `prevented` indica que a página cancelou o evento.

## Acessibilidade

- A barra é uma região identificada por `label`. Sem esse atributo, usa um nome padrão para avisos importantes, como “Important notices” em inglês.
- A barra preserva o foco. Leitores de tela não anunciam automaticamente avisos presentes desde o primeiro carregamento. Avisos inseridos depois são anunciados de imediato em caso de erro (`role="alert"`) e na próxima pausa para os demais níveis (`role="status"`).
- Os controles são botões e links nativos, na ordem normal de `Tab`. Se o fechamento remover o elemento que tinha foco, o foco passa ao próximo controle da barra.
- Descreva no texto o que aconteceu. Assim, a pessoa identifica o problema mesmo sem distinguir a cor.
- As animações são desativadas com `prefers-reduced-motion: reduce`.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1/2` | `1/2`, `1` | Tamanho da barra de avisos: depende dele o texto, ícone, botões e margens. `1/2` — acima da barra de cabeçalho da administração, `1` — na página do site com texto grande. |
| `label` | texto | — | — | Nome da região; sem ele — «Notificações importantes» / «Important notices» na linguagem da página. |
| `minimized` | booleano | não | — | A barra com erro é compactada em uma linha fina, onde permanece o número de mensagens; ao ser clicada, descompacta-se. A barra é compactada apenas quando há o erro mais grave; a página, que armazena o estado, reestabelece esse estado. Uma nova erro no lista descompacta a barra. |
| `items` | lista | `[]` | — | Mensagens atuais, cada uma `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`, onde `level` — `error`, `warning` ou `info` (o antigo `danger` é lido como `error`). Definido por uma propriedade ou JSON-, que é o hospedeiro que imprime o servidor; quando uma mensagem surge ou termina, o aplicativo redefine a lista inteira. A barra de avisos organiza: erros, avisos, informações e novas — em ordem prioritária conforme `time` (ISO 8601), e adota a cor do primeiro. O `dismissible: false` não permite fechar um aviso ou informações; é impossível fechar um erro, apenas esconder. |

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
| `close(args: object\|string)` | objeto | Fechar o ponto com este `id`, como seu botão de fechamento, e envia `sf-alert-bar-close` com `reason: api`. Recusa: `missing` — esse ponto não existe, `danger` — o ponto com erro ou com `dismissible: false`, `prevented` — a página cancelou `sf-alert-bar-close`. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | Disparado quando a pessoa aciona o link do aviso. Sem cancelamento, o navegador segue `href`. Um roteador pode cancelar o evento e assumir a navegação. Com uma tecla modificadora ou o botão do meio, o navegador abre o link separadamente sem disparar essa solicitação. |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | O usuário clicou no botão de confirmação («Lido»): o aplicativo registra que o estado foi percebido, para todos os quais ele se aplica, até que ele seja repetido. Se o evento não for cancelado, o ponto sai da faixa, até que o aplicativo repita a lista. |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | Pessoa fechou o item ( `reason: close`) ou a página acionou `close(id)` ( `reason: api`): a mensagem de aviso desaparece após uma dia, os dados — para sempre. A barra não armazena nada: a seleção salva o aplicativo e não transmite esse item para a lista seguinte. O item sai imediatamente; erro não pode ser fechado. |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | Barra com erro dobrada (`minimized: true`) ou novamente estendida (`false`): ao clicar ou, ao voltar, por uma nova erro na lista. Aparece após a alteração; a página pode armazená-la e definir `minimized` na próxima página. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-alert-bar>`, contrato `smart.alert-bar`, versão `1.8.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como uma área da página; o nome do componente é definido pelo próprio componente; com teclado: Tab chega até o link de ação, botão de confirmação, tempo exibido do item (sua dica), «Mais N», fechamento ou colapso, em seguida, na ordem, até as linhas do lista aberta: ação da linha, confirmação e fechamento; o tempo da linha — texto, não há parada Tab; `Enter` ou `Barra de espaço` pressionam o botão, `Enter` abre o link de ação; Escape em qualquer lugar da barra ou da lista aberta fecha a lista e retorna o foco para «Mais N». |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert-bar` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert-bar` |

## Veja também

- [Aviso](/pt-br/smart/feedback/alert/) mantém uma mensagem no fluxo da página.
- [Mensagens temporárias](/pt-br/smart/feedback/toast/) mostra brevemente o resultado de uma ação sobre a interface.
- Exemplos de uso: [“Bandeira de sistema”](/pt-br/recipes/notify/system-bar/)
