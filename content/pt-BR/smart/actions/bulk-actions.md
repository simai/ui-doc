---
title: "Ações em lote"
description: "Mostra a quantidade de itens selecionados, as ações disponíveis, a opção de selecionar todos, a confirmação de ações destrutivas e o resultado da operação."
---

# Ações em lote

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

A barra de ações aparece quando há itens selecionados. Ela exibe a contagem “N selecionados”, até três botões de ação, um menu para as demais ações e um botão de fechar que limpa a seleção. A mesma barra atende a tabelas, cartões, galerias, árvores e listas simples. A lista controla a seleção e executa as ações. A barra mostra a seleção, pede confirmação antes de ações destrutivas e informa o resultado.

## Exemplo

Selecione vários pedidos e escolha uma ação. A notificação permite desfazer o arquivamento. A opção “Excluir”, no menu de ações adicionais, pede confirmação. Consulte o código na aba JavaScript.

:::example {id="smart-components/bulk-actions/overview" label="Pedidos: seleção e ações" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## Marcação

Coloque a barra após a lista e passe para ela o número de itens selecionados:

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` é a contagem atual de seleção. A barra permanece oculta em `0`. A lista atualiza esse valor sempre que a seleção mudar.
- `page-count` é a quantidade de registros na tela. `total` conta todos os registros que correspondem ao filtro. Se o usuário selecionar toda a página e houver outros registros correspondentes, a barra oferece, por exemplo, “Selecionar todos os 240”.
- `count-text` substitui “N selecionados” por uma contagem personalizada, como “3 selecionados · 48 incluindo os descendentes”.
- `actions` define as ações disponíveis. Defina a propriedade em um script ou use um bloco de configurações `<script type="application/json" data-sf-settings>`:

```js
bar.actions = [
  {id: 'publish', text: 'Publicar', icon: 'public', 'done-text': 'Publicado'},
  {id: 'archive', text: 'Arquivar', icon: 'archive', undo: true},
  {id: 'delete', text: 'Excluir', icon: 'delete', status: 'danger'},
];
```

| Campo de ação | Finalidade |
|:---|:---|
| `id`, `text`, `icon` | Identificador de ação utilizado em eventos, rótulo e ícone. No celular, o botão exibe o ícone. Ações sem ícones são movidas para o menu de overflow. |
| `status: 'danger'` | Marca uma ação destrutiva. Aparece sempre no final do menu de overflow, em vermelho. A barra exibe primeiro a pergunta "Excluir 2 itens?" e explica "Isso não pode ser desfeito." |
| `confirm` | Prompt de confirmação. Utilize o texto interno do barra com `true` ou forneça um objeto com `question`, `accept-text` e `consequence`. Defina `false` para suprimir a confirmação em ações destrutivas. |
| `undo: true` | Execute a ação imediatamente e ofereça Undo na notificação. |
| `done-text` | Rótulo do resultado, por exemplo, “Excluídos: 5”. O padrão é “Concluídos: 5”. |
| `long` | O `true` executa a ação no background. O `false` mantém a ação no bar, independentemente do número de registros. |
| `min`, `max`, `reason` | Restrição da ação a uma seleção dentro desses limites. Um legenda explica o porquê de estar indisponível. |
| `disabled` | Desative a ação enquanto mantiver o foco. |
| `priority` | Escolha quais ações aparecem como botões. Números menores vêm primeiro. O `pin` sempre vem primeiro. Ações destrutivas permanecem no menu de overflow. |

## Variantes

### Posicionamento

`place` • default `dock` • [referência](#atributos)

| Valor | Quando usar |
|:---|:---|
| `dock` | Extende a largura da lista abaixo dela e permanece no fundo da tela enquanto o conteúdo é rolado. |
| `top` | Substitui a barra de ferramentas acima da lista no contêiner principal. |
| `float` | Flutua no centro da parte inferior da janela. Utilize para galerias ou cartões que não possuem uma linha dedicada abaixo da lista. |
| `inline` | Uma linha regular no fluxo do documento. |

A lista coloca o elemento após ele mesmo para `dock` e `inline`, ou antes dele mesmo para `top`.

:::example {id="smart-components/bulk-actions/place" label="Acima da lista, abaixo da lista e em linha"}
:::

### Tamanho

`size` • default `1` • [referência](#atributos)

`size` define o passo de tamanho para botões e o contador: `1/2`, `1` ou `2`. Por padrão, a barra herda o tamanho do elemento vizinho mais próximo, geralmente do lista. Sua altura é a altura do botão no passo definido mais 4 px acima e abaixo.

:::example {id="smart-components/bulk-actions/sizes" label="Três níveis de tamanho"}
:::

## Estados

### Marque todos os registros correspondentes

`all-selected` • [referência](#atributos)

Quando toda a página está selecionada (`count` igual a `page-count`) e `total` é maior, a barra oferece “Selecionar todos os 240”. No celular, essa opção passa para o menu de ações adicionais se faltar espaço. Ao ativá-la, a contagem passa para “Todos os 240 selecionados”, `all-selected` é definido e a próxima ação recebe `scope: 'all'`. “Somente esta página (12)” restaura a seleção da tela, assim como qualquer outra mudança na seleção. Ações com mais de 100 registros rodam em segundo plano. A barra indica brevemente que a ação está em andamento, e uma notificação informa o resultado.

:::example {id="smart-components/bulk-actions/all" label="Marque todos os 240" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### Avanço e resultado

`progress()`, `result()` • [referência](#métodos)

Em operações curtas, `progress({done, total})` mostra “Processando: 4 de 12” na barra. As ações ficam desativadas até o término. Informe o resultado com `result({id, ok, failed})`. Se tudo der certo, a contagem mostra “Excluídos: 5” por quatro segundos. Se alguma parte falhar, aparece “10 de 12 concluídos · 2 falharam”. A opção “Detalhes” lista os itens que falharam e os motivos. “Tentar novamente (2)” repete a ação. A lista mantém selecionados os registros que falharam.

:::example {id="smart-components/bulk-actions/result" label="Publicação com duas páginas falhas" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## Comportamento

### Evento de ação

Quando o usuário escolhe uma ação e confirma, caso seja solicitado, a barra emite `sf-bulk-actions-action` com `{id, scope, count, long}`. O `scope` é `selection` para registros selecionados ou `all` para todos os registros correspondentes. Uma flag `long` verdadeira indica que a ação será executada em segundo plano. A lista executa a ação e chama `result()`:

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

Cancela o evento com `preventDefault()` para rejeitar a ação. A barra então pula a notificação de desfazer.

### Onde o resultado é exibido

- **Ações rápidas** mostram o resultado na barra, no lugar de “N selecionados”.
- **Ações longas** (mais de 100 registros ou `long: true`) executam em segundo plano. Um aviso de status informa o resultado. Um erro permanece visível até que seja fechado e oferece Detalhes. Use [Progresso da operação](/pt-br/smart/feedback/progress-run/) para exibir o progresso em ações longas. `progress()` rejeita operações com mais de 00 registros.
- **Ações reversíveis** reportam sucesso uma única vez em uma notificação com Undo. Clicar nela emite `sf-bulk-actions-undo` para que a lista possa restaurar os registros.
- **Falhas** de qualquer ação passam por `SF.notify` como um evento `sf-notification` com `source: 'sf-bulk-actions'`. O centro de notificação do produto registra a falha.

### Remover a seleção

O cross e `Escape` emitem `sf-bulk-actions-clear` com um `reason` de `button`, `escape` ou `api`. A lista apaga a seleção e define `count="0"`. O `Escape` atua enquanto o foco está na lista ou na barra, a menos que um menu, diálogo ou campo de entrada tenha foco. Chame `clear()` para apagar a seleção programaticamente.

### Aparência

Variáveis públicas: `--sf-bulk-actions-background`, `--sf-bulk-actions-border-color`, `--sf-bulk-actions-color`, `--sf-bulk-actions-gap` e `--sf-bulk-actions-radius`.

## Acessibilidade

- A barra é uma região (`role="region"`) com o nome “Ações para os itens selecionados”. Defina `label` para fornecer outro nome.
- Botões seguem a ordem padrão `Tab`: Selecionar todos, ações, menu de overflow e remover seleção. Aperte `Enter` ou Space para ativar um botão.
- Selecionar uma linha mantém o foco no local atual. Um diálogo de confirmação devolve o foco ao elemento que o acionou. O menu devolve o foco ao botão de overflow.
- Quando a seleção se estabiliza, o leitor de tela anuncia “3 selecionados”, “Todos os 240 selecionados” ou “Seleção limpa” sem interromper a leitura. O progresso e o resultado também são anunciados.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `count` | inteiro | `0` | 0 ou maior | Quantidade de registros selecionados. O valor 0 oculta a barra, mas mantém a região de avisos ativa para anunciar “Seleção limpa”. O aplicativo controla a seleção e atualiza este valor a cada mudança. |
| `page-count` | inteiro | `0` | 0 ou maior | Quantidade de registros visíveis na página atual. Quando `count` é igual a essa quantidade e `total` é maior, a barra oferece “Selecionar todos os N”. O valor padrão 0 indica que a quantidade é desconhecida e oculta essa opção. |
| `total` | número | — | 0 ou maior | Total de registros que correspondem ao filtro. Quando o valor é omitido ou igual a 0, o total é desconhecido, como em uma lista paginada por cursor. Nesse caso, a barra oculta “Selecionar todos os N”. |
| `all-selected` | booleano | falso | — | Todos os registros que correspondem ao filtro estão selecionados. O contador mostra “Todos os 240 selecionados”, a opção passa a ser “Somente esta página (12)” e a ação é enviada com `scope: all`. No layout `row`, “Limpar seleção” desmarca todos os registros. A barra ativa o estado ao escolher “Selecionar todos os N” e o desativa ao escolher “Somente esta página”, ao limpar a seleção ou quando `count` deixa de corresponder a `page-count`. |
| `count-text` | string | vazio | — | Texto personalizado para a contagem. Em uma árvore, por exemplo, “3 selecionados · 48 incluindo os descendentes”. Deixe em branco para usar o texto padrão. |
| `place` | string | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` ocupa toda a borda inferior da lista e fica fixa na parte inferior durante a rolagem. `top` substitui a barra de ferramentas no contêiner principal. `float` fica no centro da borda inferior da janela. `inline` é uma linha no fluxo normal. `row` ocupa uma linha própria abaixo da linha de visualizações, com a mesma altura e um fundo próprio. O botão de fechar vem primeiro e as ações aparecem logo depois do contador. A opção de seleção permanece visível. Durante a rolagem, a barra fica fixa abaixo do cabeçalho do aplicativo. O resultado aparece em uma notificação. Posicione o elemento depois da lista para `dock` e `inline`, antes da lista para `top` e abaixo da linha de visualizações do cabeçalho ou logo antes da lista para `row`. |
| `size` | string | `1` | `1/2`, `1`, `2` | Passo de tamanho para os botões e contador. A altura da barra é igual à altura do controle no passo em questão, mais `space-1/4` acima e abaixo: 42 px no `1/2`, 50 px no `1`. Valor padrão é o ancestral mais próximo com tamanho definido (normalmente a lista), ou `1`, caso nenhum exista. |
| `label` | string | — | — | Nome da região. O padrão é “Ações para os itens selecionados”. |
| `actions` | lista | `[]` | — | Ações para os registros selecionados. Até três botões destacados, com rótulo, cabem na barra (um botão com ícone no celular). Ações adicionais aparecem no menu da página compartilhada (`SF.menu.open`). Ações destrutivas sempre aparecem no final do menu. |

#### Válido para todos os componentes

| Atributo | Tipo | Padrão | Valores | Descrição |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nome do modelo de renderização. `default` seleciona o modelo integrado. |
| `root-class` | string | vazio | — | Classes CSS personalizadas para o elemento renderizado. |
| `root-style` | string | vazio | — | Estilos personalizados aplicados ao elemento renderizado, por exemplo `max-width: 20rem`. |

Cada atributo possui uma propriedade no formato camelCase no elemento. Por exemplo, `icon-start` mapeia para `iconStart`. A propriedade para `template` é `templateName`.

### Métodos

| Método | Retorna | Descrição |
|:---|:---|:---|
| `progress(args: object)` | objeto | Mostra o progresso de operações curtas na própria barra, por exemplo “Processando: 4 de 12” ou “&lt;texto>: 4 / 12”. As ações ficam desativadas até `done` atingir `total` ou até a chamada de `result()`. Para mais de 100 registros, retorna `{reason: long}`. Execute a ação em segundo plano, informe o resultado em uma notificação e use o `sf-progress-run` do aplicativo para mostrar o progresso. Se `total` estiver ausente, retorna `{reason: invalid}`. |
| `result(args: object)` | objeto | Informa o resultado e lista as falhas no formato `[{id, text, reason}]`. Quando uma ação rápida é concluída com sucesso, a barra mostra “Excluídos: 5” (a partir de `done-text`) ou “Concluídos: 5” por quatro segundos. Depois, volta a mostrar a quantidade selecionada, que pode ter caído a zero. Em caso de falha parcial, “10 de 12 concluídos · 2 falhas” oferece as opções “Detalhes” (lista em uma caixa de diálogo) e “Tentar novamente os 2”. O aplicativo mantém selecionados os registros com falha. Alterar a seleção dispensa o resultado. Uma ação demorada (identificada por `long` no evento) informa o sucesso ou a falha em uma notificação. A notificação de erro permanece aberta com a opção “Detalhes”. Cada falha chega à central de notificações como um `sf-notification` de `SF.notify`, com `source` definido como `sf-bulk-actions`. Se a barra já mostrou uma falha rápida, não há outro aviso flutuante. Em uma ação reversível, a notificação com a opção “Desfazer” já informou o sucesso. |
| `clear()` | objeto | Emita `clear` com `{reason: api}`, como o botão de limpar. |

### Eventos

Os eventos são disparados no elemento e se propagam pela árvore do DOM. Seus nomes usam verbos do [vocabulário compartilhado](/pt-br/guide/smart-components/names/). Para os eventos herdados, consulte [base interface](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando ativa |
|:---|:---|:---|
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | O usuário escolheu uma ação e confirmou, caso solicitado. Execute-a na seleção ou em todos os registros correspondentes e informe o resultado com `result()`. Cancelar o evento descarta a ação e suprime a notificação de desfazer. |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | O usuário clicou em Desfazer em uma notificação de ação reversível. Restaurar os registros. |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | O usuário escolheu “Selecionar todos os N”. Todos os registros correspondentes foram selecionados e `all-selected` foi ativado. |
| `sf-bulk-actions-select-page` | `{ count: number }` | O usuário escolheu “Somente esta página”, voltou à seleção dos registros visíveis e desativou `all-selected`. |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | O usuário clicou em ×, pressionou Escape ou a página chamou `clear()`. Remova a seleção e defina `count` para 0. |

### Sobre o componente

| | |
|:---|:---|
| Tag | `<sf-bulk-actions>`, contrato `smart.bulk-actions` versão `1.4.1` |
| Distribuição | Framework release `ui-22467e65a6a9` |
| [Prontidão](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Componente experimental, sujeito a mudanças nas próximas versões. Seu comportamento foi documentado e testado no cenário próprio do componente. A integração em produtos ainda precisa ser verificada. |
| Antes do código carregar | No placeholder. Veja [Layout antes do carregamento do código](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Anunciado como região de página. Forneça um rótulo ou `aria-label`. O botão de aba atinge a opção marcar tudo, cada ação, o botão de overflow e o ícone de fechar. Aperte Enter ou Space para ativar um botão. Escape limpa a seleção quando o foco está na lista ou na barra e fora de um menu, diálogo ou campo de entrada. |
| Origem | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| Regra de classe | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## Veja também

- [Lista](/pt-br/smart/content/list/) para linhas selecionáveis.
- [Paginação](/pt-br/smart/navigation/pagination/) para páginas cobertas pela seleção.
- [Confirmação](/pt-br/smart/actions/confirm/) para confirmar uma ação em andamento.
- [Progresso da operação](/pt-br/smart/feedback/progress-run/) para ações de fundo com duração prolongada.
