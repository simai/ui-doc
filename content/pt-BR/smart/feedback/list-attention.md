---
title: "Itens que exigem atenção"
description: "Apresente os problemas por ordem de gravidade, com status, descrição e uma ação para cada item."
---

# Itens que exigem atenção

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Em uma tela de resumo, liste os problemas que exigem intervenção, como falhas no servidor, erros de importação, problemas no armazenamento ou campos inválidos de um formulário. O título informa o total. Os itens aparecem por ordem de gravidade, cada um com status, nome, descrição e uma ação. Se não houver problemas, o componente não ocupa espaço.

O estado que exige ação agora e é visível em todas as páginas, exiba [Barra de avisos](/pt-br/smart/feedback/alert-bar/); uma mensagem no fluxo de páginas — [Aviso](/pt-br/smart/feedback/alert/).

## Exemplo

:::example {id="smart-components/list-attention/overview" label="Integridade do sistema" preview=sandbox log_console=true log_open=false}
:::

## Marcação

A lista de problemas forneça JSON- bloco, que imprime o servidor, ou pela propriedade `items`. Coloque a lista na página exatamente como está, não em uma cartilha: uma lista vazia não ocupa espaço.

```html
<sf-list-attention label="Integridade do servidor">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.ru não responde",
       "text": "12 minutos, código 502", "action": {"label": "Reiniciar", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "O certificado expira em 6 dias",
       "action": {"label": "Renovar", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

Campos de problema:

| Campo | | Valor |
| :--- | :--- | :--- |
| `id` | obrigatório | Nome do problema do hospedeiro; chega nos eventos. |
| `title` | obrigatório | O que aconteceu, resumidamente. |
| `status` | | `error`, `warning`, `info` ou `success`; `danger` é lido como `error`, outro valor — como `info`. |
| `text` | | Uma linha de detalhes com o rótulo. |
| `action` | | `{label, href}` — link; `{label, event}` — botão, o clique no qual envia um evento. |

Problema sem `id` ou `title` é ignorado. A lista ordena, conta e desenha. Problemas — responsabilidade do host: ele verifica, executa ações e recria toda a lista quando o problema surge ou desaparece.

## Variantes

### Título

`label`, `heading-level` • por padrão «Requer atenção», nível `3` • [referência](#atributos)

`label` é o título da lista. Ao lado dele aparece o número de problemas. Sem título explícito, a versão russa usa o equivalente a “Itens que exigem atenção” e as demais usam “Needs attention”. `heading-level` define o nível do título na página, de `2` a `6`.

:::example {id="smart-components/list-attention/heading" label="Título padrão e título personalizado" preview=sandbox}
:::

### Densidade

`data-sf-density` no container • [densidade](/pt-br/guide/size-and-type/density/)

O tamanho do lista não é definido: ele toma a densidade do espaço onde está. Na coluna principal da página — densidade normal, na barra lateral e no resumo — `data-sf-density="compact"` no contêiner: o texto, o ícone, o botão de ação e a linha ficam menores juntamente com os componentes vizinhos.

:::example {id="smart-components/list-attention/sizes" label="Densidade normal e compacta" preview=sandbox}
:::

## Estados

### Nenhum problema

`empty`, `empty-text` • por padrão `none` • [referência](#atributos)

Com `empty="none"`, uma lista vazia não desenha nada. Com `empty="line"` — uma linha silenciosa com uma marcação: «Tudo bem» ou o texto do `empty-text`.

:::example {id="smart-components/list-attention/empty" label="Nenhum problema" preview=sandbox}
:::

## Comportamento

### Ordem

Problemas vão por ordem de gravidade: erro, aviso, informações, sucesso; dentro de um estado — na ordem do hospedeiro. O hospedeiro pode saber o estado mais grave exibido a partir do atributo `data-status` no elemento, e se a lista está vazia — a partir do `data-empty`.

Na coluna já há 360 px a ação desce para o texto.

### Ações e eventos

O clique no link de ação envia `sf-list-attention-navigate` com `{id, status, href}`. Isso é uma solicitação: a página com roteador anula o evento e muda de forma própria; sem anulação, o navegador muda para `href`. O clique com tecla modificadora ou com a botão central abre o link em outro local e não pede nada.

O clique no botão de ação envia `sf-list-attention-apply` com `{action, scope, ids, id, status}`: `action` — `event` do ação, `scope` — `entry`, `ids` — `[id]`. O host executa a ação e redefine a lista. No exemplo no início da página, ambas as ligações estão desativadas e exibidas no jornal, e "Reiniciar" remove o problema da lista.

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## Acessibilidade

- Lista — área da página com o seu rótulo; problemas — lista.
- Cada problema diz seu estado com uma palavra antes do nome: «Erro: …». A ícone — não é o único sinal.
- `Tab` executa as ações na ordem indicada; `Enter` abre o link, `Enter` ou `Barra de espaço` pressionam o botão.
- A lista não retém o foco e não anuncia novos problemas sozinho: se uma nova problema deve ser lida em voz alta, o host a anuncia sozinho.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `label` | texto | — | — | Título; se não especificado — "Requer atenção" / "Needs attention" na língua da página. Ao lado estão os ícones de resultado, um por nível de importância. |
| `heading-level` | inteiro | `3` | a partir de 2; até 6 | Nível do cabeçalho na estrutura da página. |
| `frame` | texto | `card` | `card`, `none` | `card` (padrão) desenha a lista como uma carta na superfície: borda fino, arredondamento da superfície, capa e base — suas linhas; `none` — lista nua, linhas ao longo do bordo do texto da página. |
| `triage` | booleano | não | — | Cada problema tem um menu «⋯»: «Adiar para o dia», «Adiar para a semana» e, quando possível, «Não avisar». A escolha exige `snooze {id, until}` ou `dismiss {id}`, em seguida, adia o problema com um aviso, no qual «Retornar» envia `undo`. O problema com `help` recebe um menu e, sem esta configuração (apenas «Detalhes da verificação»). |
| `dismissible` | booleano | não | — | Essa pessoa pode resolver problemas («Não lembrar»): a autorização da página, e apenas essa autorização lhe é dada; `dismissible: false` retira isso do item, enquanto `dismissible: true` nada não dá. |
| `checked-at` | texto | vazio | — | Quando as verificações foram realizadas pela última vez (data-hora ISO ou milissegundos): no final está escrito «Verificado há 5 min» / «às 14:05» / «9 de novembro às 14:05» com o botão «Verificar novamente», que envia `recheck`; uma linha em branco diz «Tudo certo · verificado …». |
| `limit` | inteiro | `5` | a partir de 0 | Não mais que tantas linhas; as demais — sob «Todos os problemas (N)» ( `more-href`) ou «Mostrar tudo (N)» no lugar. `0` mostra todas as linhas. No modo de grupo, todas as linhas são visíveis. |
| `more-href` | texto | vazio | — | Página de todas as falhas: «Todas as falhas (N)» no final — link para ela, e o clique gera uma solicitação cancelável `all {href}`. |
| `group` | texto | `none` | `none`, `severity` | `severity` — página completa de verificações: grupo expandível para cada nível de importância («Erros», «Avisos», «Recomendações») aberto, «Concluído» fechado, coluna alinhada com o número de objetos afetados; tempo das verificações na barra superior. |
| `empty` | texto | `line` | `none`, `line` | Sem pontos: `line` (padrão) desenha a cabeçalho e uma linha silenciosa — `empty-text` com marcação, com `checked-at` após ela «· verificado …» e o botão «Verificar novamente»; `none` não desenha nada (o espaço não está ocupado). |
| `empty-text` | texto | — | — | Texto da linha silenciosa no `empty="line"`; sem ele — «Tudo bem» na página russa e «All is well» nas demais. |
| `items` | lista | `[]` | — | Lista de problemas que exigem atenção, no formato `{id, status error\|warning\|info\|success, title, text?, object?: {label, href?}, since?, source?, affected?, help?, dismissible?, action?: {label, href} ou {label, event}}`. `object` identifica o objeto afetado e pode ser um link com `href`. `since` marca o início em uma data ISO ou em milissegundos, para a linha calcular a duração. `source` informa a seção ou verificação de origem. `affected` indica quantos objetos foram afetados e aparece na coluna de grupos. `help` é o link de ajuda no menu de reticências. `dismissible: false` remove “Não lembrar” desse item. O item pode restringir a permissão `dismissible` dada pela aplicação. Forneça a lista por propriedade ou em JSON gerado pelo servidor. Atualize a lista inteira quando um problema surgir ou desaparecer. A ordem de gravidade é `error`, `warning`, `info` e `success`. Dentro de um mesmo status, os itens com `since` mais antigo aparecem primeiro, seguidos pela ordem fornecida pela aplicação. Itens sem `id` ou `title` são ignorados. Status desconhecidos são tratados como `info`. |
| `passed` | lista | `[]` | — | «Concluído» no modo de grupo: verificações que foram realizadas — linhas ou `{id?, title, text?}`; grupo fechado após problemas. |

#### Atributos comuns aos componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `template` | texto | `default` | — | Nome do modelo de renderização. `default` usa o modelo integrado. |
| `root-class` | texto | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | texto | vazio | — | Estilos personalizados para o elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo corresponde a uma propriedade de mesmo nome em camelCase. Por exemplo, `icon-start` corresponde a `iconStart`. A propriedade do atributo `template` se chama `templateName`.

### Métodos

Não há métodos públicos.

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | O usuário clicou no link do item: suas ações (parte `action`), seu objeto (parte `object`) ou "Mais sobre a verificação" no menu "⋯" (parte `help`); no evento `{id, href}`. Este é um pedido: a página o cancela para ir sozinha (rotador); se não for cancelado, o navegador vai para `href`. O clique com tecla modificadora ou botão central abre o link em outro local e não faz perguntas. |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | O usuário clicou no botão de ação do problema (ação sem `href`): `action` – `event` da ação, `ids` – `id` do problema. O host executa a ação, por exemplo, reinicia a tarefa ou abre a janela, e redireciona a lista novamente. |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | Pessoa escolheu «Pendente por um dia» ou «por uma semana» no menu «⋯»: `until` — momento ISO após um ou sete dias. Este é um pedido: se cancelado — nada muda; se não cancelado — o item é imediatamente adiado, e a notificação informa sobre isso e sugere «Retornar». O adiamento é armazenado pelo seu aplicativo e, até o seu fim, o item não é exibido na lista. |
| `sf-list-attention-dismiss` | `{ id: string }` | O usuário escolheu «Não lembrar» (apenas onde isso é permitido `dismissible`). Este é o pedido: se desmarcou, nada muda; se não desmarcou, o item é adiado com aviso e botão «Retornar»; o aplicativo armazena essa escolha. |
| `sf-list-attention-undo` | `{ id: string, action: string }` | A pessoa clicou em «Voltar» no aviso de adiamento ou recusa (`action` — `snooze` ou `dismiss`): o item retornou à lista, o aplicativo esquece a escolha salva. |
| `sf-list-attention-recheck` | objeto vazio | O usuário clicou em «Verificar novamente» (o botão é exibido juntamente com o `checked-at`). O aplicativo inicia as verificações e redefine os `items` e `checked-at`. |
| `sf-list-attention-all` | `{ href: string }` | O homem clicou em «Todos os problemas (N)»: com `more-href`, isso é um link, e primeiro é feito um pedido (o roteador o cancela); sem ele — «Mostrar todos (N)», e se o pedido não for cancelado, todas as linhas são exibidas no local. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-list-attention>`, contrato `smart.list-attention`, versão `1.4.5` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como uma região da página; o nome do componente é definido pelo próprio componente; com teclado: Tab navega pela ligação do objeto, ação e «⋯» de cada item na sequência, depois por «Verificar novamente» e «Todos os problemas» no final; Enter navega pela ligação, Enter ou espaço pressiona o botão; no menu «⋯» as setas movem a seleção, Enter seleciona, Escape fecha e retorna o foco. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-attention` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-attention` |

## Veja também

- [Barra de avisos](/pt-br/smart/feedback/alert-bar/) — estado que exige ação agora, acima da cabeçalho da página.
- [Aviso](/pt-br/smart/feedback/alert/) — uma mensagem no fluxo da página.
- [Estado vazio](/pt-br/smart/feedback/empty-state/) — o que exibir quando não houver dados.
- Exemplos de uso: [“Revisão com as folhas”](/pt-br/recipes/notify/dashboard/)
