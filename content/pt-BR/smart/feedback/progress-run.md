---
title: "Andamento da tarefa"
description: "Mostre as etapas de uma tarefa demorada, o status e a duração de cada etapa, as mensagens de saída e o resultado. Ofereça ações para cancelar, tentar novamente ou ocultar a tarefa."
---

# Andamento da tarefa

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Mostre o andamento de uma tarefa demorada, como criar um site, atualizar o sistema, restaurar um backup, importar dados, publicar ou instalar um pacote. O componente reúne etapas com seus estados e tempos de execução, um painel recolhível de saída, o resultado e as ações de cancelar, tentar novamente ou ocultar.

Mostre uma única barra de deslocamento sem passos: [Barra de progresso](/pt-br/smart/feedback/progress-bar/); os passos percorridos pelo próprio usuário — [Etapas](/pt-br/smart/navigation/steps/).

## Exemplo

A tarefa é iniciada automaticamente; clique em "Cancelar", em seguida em "Repetir", e quando terminar, clique em "Ocultar". O diário com exemplo mostrará os eventos.

:::example {id="smart-components/progress-run/overview" label="Criação de um site" preview=sandbox log_console=true log_open=false}
:::

## Marcação

Os passos serão passados para o bloco JSON-que imprime o servidor, ou para a propriedade `steps`:

```html
<sf-progress-run label="Criação do site “Utensílios para casa”" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "Endereço", "state": "done", "duration": 1200},
      {"id": "files", "title": "Arquivos do site", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "Certificado", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

Campos de passo:

| Campo | | Valor |
| :--- | :--- | :--- |
| `id` | obrigatório | Nome do passo; por ele o host altera o passo. |
| `title` | obrigatório | Nome do passo. |
| `state` | | `waiting`, `running`, `done`, `failed` ou `skipped`; outro valor é lido como `waiting`. |
| `text` | | String com o nome. |
| `started`, `finished` | | Início e fim do passo, ISO 8601. |
| `duration` | | Tempo do passo em milissegundos; sem ele, o tempo é igual a `finished` menos `started`. |

O tempo do passo é escrito como `M:Ss`, mais longo que uma hora — `H:M:Ss`. O passo em andamento a partir de `started` conta o tempo a cada segundo.

`label` — nome da tarefa: título e nome da área. Sem ele — «Execução do processo» na página russa e «Progress» nas demais.

O componente não faz perguntas e não age sozinho: os passos são definidos pelo host, a exibição é complementada pelo host, em "Cancelar", "Repetir" e "Ocultar" responde o host. A panela deslizante ou o confirmação ao redor é gerado pela página.

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## Variantes

### Tamanho

`size` • padrão `1` • [referência](#atributos)

`1` — para a página, `1/2` — para a panela de expansão estreita. O tamanho influencia os nomes dos passos, o texto, o tempo, a exibição e os botões.

:::example {id="smart-components/progress-run/sizes" label="Tamanhos 1 e 1/2" preview=sandbox}
:::

## Estados

### Conclusão, falha e cancelamento

`run-state`, `result-text` • por padrão `auto` • [referência](#atributos)

Com `run-state="auto"`, os estados das etapas determinam o da tarefa. Se uma falhar, a tarefa falha. Se uma estiver em andamento, a tarefa também está. Quando todas forem concluídas ou ignoradas, a tarefa termina. Nos demais casos, fica em espera. Só a aplicação define `cancelled`, depois de interromper a tarefa. Consulte o estado exibido no atributo `data-state`.

`result-text` — resumo em palavras, quando a tarefa foi concluída: «Site criado» ou a causa do fracasso. Sem ele — «Pronto», «Falhou» ou «Cancelado».

:::example {id="smart-components/progress-run/states" label="Conclusão, falha e cancelamento" preview=sandbox}
:::

### Botões

`cancelable`, `retryable`, `hideable` • [referência](#atributos)

`cancelable` exibe «Cancelar» enquanto a tarefa está em andamento; `retryable` — «Repetir» após falha ou cancelamento; `hideable` — «Ocultar» quando a tarefa terminar. Todos os três funcionam no exemplo no início da página.

:::example {id="smart-components/progress-run/buttons" label="Cancelar, tentar novamente e ocultar" preview=sandbox}
:::

## Comportamento

### Saída

`output`, `output-open`, `output-label`, `file-name` • [referência](#atributos)

`output` — exibe a tarefa em texto simples, sem formatação; `chunk({text})` acrescenta ao texto; `clear()` limpa. A panela de exibição é aberta e fechada pelo botão «Exibir»; a página pode abri-la automaticamente por meio de `output-open`, por exemplo, em caso de falha. Enquanto o leitor está no final da exibição, a panela avança para as linhas seguintes; se ele rola para cima, o espaço permanece. São armazenados os últimos 500 000 sinais, as linhas inteiras excedentes são removidas do início.

O conteúdo pode ser copiado com o botão de cópia e baixado: ao clicar no download é enviado o `sf-progress-run-download` com o `{fileName}`. Sem cancelamento, o navegador salva o conteúdo como texto com o nome `file-name`; a página que possui o diário completo cancela o evento e entrega seu arquivo. A abertura e fechamento da panela informa o `sf-progress-run-toggle` com o `{open}`.

:::example {id="smart-components/progress-run/output" label="Saída" preview=sandbox log_console=true log_open=false}
:::

### Definição da etapa por código

`step({id, state, text, started, finished, duration})` altera um passo: os dados substituem os campos desse passo, enquanto o host não fornecer uma lista atualizada. Para desconhecido, `id` o método responde com recusa `{reason: 'missing'}`. Assim, no exemplo no início da página são apresentados passos.

### Eventos

| Evento | `detail` | Quando |
| :--- | :--- | :--- |
| `sf-progress-run-cancel` | `{}` | Clicada «Cancelar». O host interrompe a tarefa e define `run-state="cancelled"`. |
| `sf-progress-run-retry` | `{}` | Clicada «Repetir». O host inicia a tarefa novamente e define os passos. |
| `sf-progress-run-close` | `{reason: 'close'}` | Clicada «Ocultar». Sem desfazer o host remove a tarefa ou fecha a panela em que ela está. |
| `sf-progress-run-download` | `{fileName}` | Clicou no download do resultado. |
| `sf-progress-run-toggle` | `{open}` | A panel de saída está aberto ou fechado. |

## Acessibilidade

- Tarefa — área da página com nome `label`.
- Passos — lista ordenada; cada um descreve seu estado por meio de uma palavra após o nome, e o passo atual é marcado.
- A mensagem de resultado é exibida quando a tarefa terminar; a mudança de etapas lidas em voz alta não é lida.
- Na botão «Exibir» há um estado «expandido»; exibir — o diário que pode ser rolado com a tecla.
- `Tab` percorre pelo botão «Exibir», exibição, cópia, download e botões de ação; `Enter` ou `Barra de espaço` pressionam o botão. O próprio componente não retém o foco.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `look` | texto | `full` | `full`, `row`, `notice` | full exibe um cartão com título, selo de estado, barra geral, quantidade concluída e total, porcentagem, tempo restante, contadores, primeiros erros, etapas com seus registros, ações e resultado final. row cabe em uma linha de tabela. Durante a execução, mostra uma barra fina com algo como “62% · 3 min”. Ao parar, mostra o selo. As ações usam ícones. O nome vem de outra célula, por isso, fora de tabelas, use notice. notice mostra em uma linha um anel, o nome, os números e a opção de expandir. A aplicação alterna a aparência ao recolher ou expandir sem mudar os dados. O atributo se chama look porque view pertence ao elemento base. O valor anterior compact ainda exibe row até 2027-01-01 e é registrado em SF.deprecations. A densidade continua sendo uma configuração separada. |
| `label` | texto | vazio | — | Nome da tarefa, conforme o próprio usuário («Importação de produtos do «Pryis_noiyabr.xlsx»»): o rótulo do nível `heading-level` e o nome da área. Sem ele, a área é chamada «Execução do processo» / «Progress», e no caso completo, não há linha de rótulo. |
| `heading-level` | texto | `3` | `1`, `2`, `3`, `4`, `5`, `6` | Nível do cabeçalho na estrutura da página (h1–h6), padrão 3. Apenas o significado: o cabeçalho é desenhado como uma linha em negrito correspondente ao seu nível em qualquer caso, portanto deve ser ajustado conforme a densidade e a escala do telefone. |
| `caption` | texto | vazio | — | Linha abaixo do título: onde e quando («Catálogo «Eletrônicos» · iniciado às 14:02»). Texto comum. |
| `value` | número | — | a partir de 0 | Quantos realizados, em unidades `total` (por exemplo, `4812`). A partir de `total`, a faixa geral mostra a porcentagem, e os números são lidos como «4 812 de 12 000 produtos · 40 %»; sem `total`, a faixa avança (movimento indeterminado), e o número mostra quantos foram realizados no momento. |
| `total` | número | — | a partir de 0 | Quantidade total (12000). Não definido ou 0 — o tamanho ainda é desconhecido, e a barra avança (sem número), enquanto a operação está em andamento ou em pausa, com ou sem passos; assim que for definido, a mesma barra é preenchida uma única vez. |
| `unit` | texto | vazio | — | Palavra para números, formas no plural através de `\|`, em ordem de categorias da página (ru: «produto\|produtos\|produtos», en: «item\|items»); uma forma é usada para todos os números. |
| `remaining` | número | — | a partir de 0 | O tempo restante em milissegundos, quando o aplicativo o conhece. Sem ele, o componente calcula esse valor com base na velocidade de crescimento `value`, o oculta enquanto a velocidade não se estabiliza (5 segundos de variação) e arredonda sempre para cima ("resta ≈ 6 minutos", "menos de um minuto"). |
| `started-at` | texto | vazio | — | Quando a tarefa começou (ISO 8601): tempo passado, enquanto o tamanho era desconhecido, e «levou 8:08» após o término. Sem ele, o tempo é calculado a partir do momento em que o componente viu pela primeira vez que a tarefa estava em andamento. |
| `finished-at` | texto | vazio | — | Quando a tarefa foi concluída (ISO 8601), para o resultado que o servidor exibe: «tempo de execução» — é igual a `finished-at` − `started-at`. |
| `run-state` | texto | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | Estado da tarefa. O nome state já pertence ao elemento base. No modo auto, uma etapa com falha resulta em failed, uma etapa em execução resulta em running e todas concluídas ou ignoradas resultam em done. Nos demais casos, o estado é waiting (na fila). Uma tarefa sem etapas e com total continua em execução enquanto value for menor que total. Se terminar com errors-total ou contador de erros acima de zero, o estado é partial. paused indica uma pausa temporária e usa o selo e a barra de advertência. partial indica conclusão com erros e também usa advertência. cancelled indica cancelamento definitivo e tem aparência neutra. |
| `result-text` | texto | vazio | — | Resultado em palavras após o sucesso: «Site criado», motivo no caso de falha («Falta de espaço no disco»), o que fazer em caso de resultado parcial. Sem ele, o resultado informa «Pronto», «Pronto com erros», «Falhou» ou «Cancelado». |
| `errors-total` | número | — | a partir de 0 | Quantas erros houve no trabalho (40). Se houver mais do que indicado, "Ainda 35 erros" é enviado report; mais de 0 — o lançamento automático completo é considerado parcial (todos os passos foram realizados ou, sem passos, o valor chegou a total). |
| `output` | texto | vazio | — | Exibição no momento, em texto simples (imprime o servidor); a parte action acrescenta ao lado. É exibido em fonte monoespaçada, nunca como marcação. Sem exibição da botão «Exibir» ele não será desenhado; ele é trazido pela primeira parte. |
| `output-label` | texto | — | — | Rótulo do botão da panela de saída; sem ele — «Saída» na página em russo e «Output» nas demais. |
| `file-name` | texto | `output.txt` | — | Nome do arquivo, pelo qual o botão de download salva a saída. |
| `cancelable` | booleano | não | — | Mostra "Cancelar" enquanto a tarefa está em andamento; o clique envia `sf-progress-run-cancel`. |
| `pausable` | booleano | não | — | Mostra "Pausa", enquanto a tarefa está em execução, e "Continuar", enquanto ela está em pausa; os cliques enviam `pause` e `resume`. Apenas nos casos em que o aplicativo realmente pode pausar a tarefa. |
| `retryable` | booleano | não | — | Mostra "Repetir" após um erro, cancelamento ou resultado parcial; o clique envia `retry {scope, from?}`: "Repetir falhas" (`scope: failed`) em caso de resultado parcial, "Repetir" (`scope: all`, a partir do passo de erro) em caso de erro. |
| `hideable` | booleano | não | — | Mostra "Ocultar" quando a tarefa foi concluída; o clique envia `sf-progress-run-close`. |
| `minimizable` | booleano | não | — | Mostra "Ocultar" no formato completo; o clique envia `minimize`, e o aplicativo exibe o estado de notificação (a barra de avisos coleta a página). |
| `size` | texto | `1` | `1/2`, `1` | Tamanho: depende dele o nome do passo, texto, tempo, saída e altura do passo. `1/2` — para painel de expansão fino. |
| `output-open` | booleano | não | — | A panel de saída está aberta. O usuário abre e fecha com um botão; a página pode abri-la automaticamente, por exemplo, em caso de falha. O painel avança com as novas linhas, apenas enquanto o leitor está no final da saída. |
| `steps` | lista | `[]` | — | Passos da tarefa em ordem, cada um — `{id, title, state waiting\|running\|done\|failed\|skipped, text?, value?, total?, unit?, log?, started?, finished?, duration?}`. Propriedade ou JSON-ilha que imprime o servidor; o aplicativo define a lista inteira novamente ou altera um passo por meio da ação `step`. Tempo do passo: `duration` em milissegundos (número: 800, 4000), caso contrário `finished` — `started` (ambos — data e hora ISO 8601), e para o passo seguinte com `started` o tempo aumenta a cada segundo; o tempo do passo é arredondado para o segundo, e qualquer tempo maior que zero é exibido como no mínimo 0:01. Estado desconhecido é lido como `waiting`. `value` e `total` fornecem os números para o passo ("18 240 de 42 600 arquivos") antes do seu texto; `log` — log do passo no momento em texto comum (é impresso pelo servidor), e `chunk({text, step})` acrescenta ao mesmo. |
| `counters` | lista | `[]` | — | Contadores finais em uma única linha, com números em tabela: «Adicionado 9 227 · Atualizado 2 755 · 18 erros». Cada um — `{id, label, value, status?, zero?}`: rótulo seguido do valor, ou `{n}` no local onde está o número; formas plurais por meio de `\|` («{n} erro\|{n} erros\|{n} erros»). O contador com valor 0 é ignorado; o contador de erros com valor 0 após o término exibe suas palavras `zero` («nenhum erro») em cor suave. A cor é aplicada apenas para o número não nulo de erros, e é um link que envia `report`. |
| `errors` | lista | `[]` | — | Primeiras falhas da tarefa, cada uma — `{where?, key?, text}`: onde ocorreu (linha «218»), o que (código «TV-55-QL») e por que. No final exibem-se as primeiras 5; quantas são ao todo — em `errors-total`. |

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
| `chunk(args: object\|string)` | objeto | Acrescenta texto à saída com `chunk({text, step?})`. Uma string `chunk(text)` é a forma abreviada. Com `step`, o texto vai para o registro da etapa, que pode ser aberto pela linha e se expande automaticamente em caso de falha. Sem `step`, vai para a saída geral. Uma quebra de linha encerra a linha atual. O painel acompanha as atualizações enquanto a pessoa estiver no fim. `{reason: invalid}` indica texto ausente e `{reason: missing}` indica uma etapa inexistente. |
| `clear()` | objeto | Limpa a saída, por exemplo, quando a tarefa é reiniciada. |
| `step(args: object)` | objeto | Muda um passo: os campos transmitidos substituem os campos do passo ( `state`, `text`, `value`, `total`, `started`, `finished`, `duration`). Recusa `{reason: missing}` — esse passo não existe. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `sf-progress-run-cancel` | objeto vazio | A pessoa clicou em «Cancelar», enquanto o trabalho estava em andamento. Esta é uma solicitação: o host interrompe a tarefa e define o estado `cancelled` (ou passo falho); o próprio componente não faz nenhuma alteração. |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | A pessoa clicou em "Repetir": `{scope: failed}` após resultado parcial — apenas o que não deu certo; `{scope: all, from?}` após falha ( `from` — etapa no qual houve falha) ou cancelamento. O aplicativo inicia a tarefa novamente e define as etapas novamente. |
| `sf-progress-run-close` | `{ reason: any }` | O usuário clicou em «Ocultar» após o fim da tarefa. Essa é uma solicitação: sem cancelamento, o host remove a tarefa ou fecha a panela em que ela está; o próprio componente não se oculta. |
| `sf-progress-run-download` | `{ fileName: string }` | A pessoa clicou no download de saída. Sem cancelamento, o navegador salva a saída no texto com o nome `file-name`; a página, que possui o jornal completo, cancela o evento e entrega seu arquivo. |
| `sf-progress-run-toggle` | `{ open: boolean }` | A panel de saída está aberto ou fechado por meio de um botão: `open` — estado após a alteração. |
| `sf-progress-run-pause` | objeto vazio | O homem clicou em «Pausa» durante a execução da tarefa ( `pausable`). Este é um pedido: o aplicativo pausa a tarefa e define `run-state="paused"`; o componente não faz nada de novo. |
| `sf-progress-run-resume` | objeto vazio | O homem clicou em «Continuar», quando a tarefa estava em pausa ( `pausable`). Este é um pedido: o aplicativo continua a tarefa e define `run-state="running"`. |
| `sf-progress-run-minimize` | objeto vazio | O homem clicou «Ocultar» no modo completo (`minimizable`). Este é um pedido: o aplicativo exibe o estado de notificação na sua barra de avisos. |
| `sf-progress-run-expand` | objeto vazio | O homem clicou em "Expandir" no formato de aviso. Este é um pedido: o aplicativo exibe a visão completa (na panela deslizante ou no local). |
| `sf-progress-run-report` | objeto vazio | A pessoa pediu erros: link com número de erros ou «Mais N erros». Se o evento não for cancelado, o link direciona para a lista de erros no final; o relatório completo (arquivo, página) é fornecido pelo seu aplicativo. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-progress-run>`, contrato `smart.progress-run`, versão `1.6.1` |
| Distribuição | versão `ui-22467e65a6a9` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | O componente não reserva espaço antes do carregamento. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Lê-se como uma região da página; o nome do componente é definido pelo próprio componente; com teclado: Tab navega por links para erros, logs de etapas, interruptor de saída, saída, cópia, download e ações, na sequência; Enter ou espaço pressiona o botão; Enter navega por links para erros. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-run` |
| Regra das classes | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-run` |

## Veja também

- [Barra de progresso](/pt-br/smart/feedback/progress-bar/) — uma faixa de deslocamento.
- [Etapas](/pt-br/smart/navigation/steps/) — passos que o homem percorre.
- [Botão de copiar](/pt-br/smart/actions/copy-button/) — o mesmo cópia separadamente.
- Receitas: [“Uma longa operação”](/pt-br/recipes/progress/long-job/), [“Conseguir o arquivo com progresso”](/pt-br/recipes/progress/file-upload-progress/)
