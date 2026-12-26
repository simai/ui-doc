---
title: "Entradas: linhas e nós"
description: "Use chaves de registros, seleções, ações de linha, edição de células e renderização por janela em tabelas, listas, árvores e fluxos."
---

# Entradas: linhas e nós

Tabelas, listas, árvores e fluxos exibem **registros** como linhas, itens, nós ou mensagens. Veja quais campos um registro contém, como o componente acompanha a seleção e o estado de cada registro, como atualizar apenas um deles e como renderizar milhares com eficiência.

## Chaves de registro

Cada registro tem um `id` do tipo `id` e pode usar estas chaves do vocabulário compartilhado:

| Chave | Marca | Significado |
|:---|:---|:---|
| `revision` | Versão | Versão usada para comparar e substituir o registro. Cada alteração o carrega. Todas as seções de um registro compartilham uma revisão. Para um registro crescente, incremente-o com cada pedaço. |
| `client-key` | Tecla de registro | Uma chave estável gerada pela fonte para uma mudança. Uma nova tentativa com a mesma chave representa a mesma mudança. |
| `growing` | Em andamento | O outro lado ainda está escrevendo o registro, entre o evento `begun` e o fim do fluxo. A lista permanece `ready` e o registro se renderiza com `aria-busy`. |
| `write` | Submissão | O estado de gravação do registro é o `pending`, `failed` ou `done`. A lista permanece `ready`. |
| `allowed` | Ações permitidas | Ações disponíveis para este registro |
| `writable` | Campos editáveis | Campos que o usuário atual pode alterar neste registro |
| `level` | Nível | Nível de árvore com base zero |
| `siblings`, `place` | Total no nível, posição no nível | O número de irmãos e a posição do nó na árvore nesse nível |
| `address` | Endereço | O endereço próprio do registro, usado para copiar um link ou abrir o registro completo |
| `trail` | Caminho | Gravar IDs ao longo do caminho da raiz |
| `cursor` | Continuação | Cursor para a próxima página do nível ou lista atual |

As árvores também usam `parent`, `position`, `has-children`, `expanded`, `icon` e `icon-expanded`. As fontes de alimentação também usam `deleted` e `files`.

Use o kebab- case para os campos de registro. O mapa de fonte dos campos hospedeiros como `__tree.*`, `href` e `path` para nomes de vocabulário antes de passar os registros. Nomes como `__x` permanecem internos. Use o `address` tanto para `href` como para `url`.

## Estado por registro

Um componente que renderize registros repetidos pode declarar `entry-state` para campos que mantém localmente, chaveado pelo ID de registro:

```json
"entry-state": {"current": "boolean", "pending": "list", "loading": "boolean"}
```

- O estado por registro não tem ônibus ou regras.
- Quando o `items` muda, o estado persiste para os IDs ainda presentes. É removido para os IDs que deixaram a lista.
- Um modelo pode ler este estado com expressões como `row.@current`.

## Seleção

Um componente declara `"selection": "none" | "one" | "many"`.

| Modo | Valores |
|:---|:---|
| `one` | O `selected` possui o ID do registro atual. |
| `many` | O `selected` identifica o registro atual. O `selection` lista os IDs selecionados em ordem de registro. |

- Ambos os valores podem ser definidos externamente.
- Os componentes rastreiam os IDs selecionados separadamente dos registros. Quando recebe o novo `items`, ele mantém os IDs ainda presentes, remove os outros e reporta a alteração com um único evento `change`.
- Um valor pode declarar o `"max"`. O componente rejeita uma seleção além deste limite e reporta a recusa.
- A seleção de faixas e a seleção de caixas de arrasto são comportamentos de interação. Eles usam a mesma interface de seleção.

## Ações de registro

| Operação | Pedido |
|:---|:---|
| Agir em uma linha | `apply {action, scope: entry, ids: [id]}`. O componente que contém os registros fornece `revisions`. |
| Reordenar registros | `move {ids, parent, before, revisions}`. Use um ID de registro para `before` ou `null` para mover para o final. |
| Agir na seleção | `apply {action, scope: selection, ids, revisions}` |
| Agir em cada registro que corresponda ao filtro | `apply {action, scope: filter}`. Isto requer uma contagem confirmada. Uma estimativa é insuficiente. |

Ofereça uma ação em um registro apenas quando o seu campo `allowed` incluir essa ação.

## Editar um registro em uma célula

O padrão representa uma edição em um campo em um registro com um evento que declara `"waits": true`:

1. O registro rastreia `write` por campo, por exemplo `{"published": "pending"}`.
2. A mudança carrega `revision` e `client-key`.
3. O resultado chega através da ação `settle {id, answer, record}`.
4. Para qualquer resposta que não `applied`, a célula mostra o valor do host. e marca o campo `failed`.

> **Suporte de corrida.** O padrão define `settle` e eventos com `"waits": true`. Nenhum componente na distribuição atualmente os declara. O componente `sf-view-table` implementa a edição de células hoje. Clique em uma caixa de seleção em uma célula que envia `sf-view-table-cell-set` com `{id, key, value, revision}`, e a vista de dados a encaminha para a porta. Veja o [Tabela](/pt-br/sets/view/table/).

## Conjuntos grandes de registros

- Uma lista pode declarar o `"entries": {"key": "id", "changes": "revision"}` ou usar o `"changes": "content"`. A conexão então envia patches com teclado por ID no formulário `{upsert, remove, order}`.
  - Para pular valores inalterados, o modo padrão `changes: revision` compara IDs e revisões. Com `changes: content`, compara campos de registro.
  - Para um registro crescente, como uma resposta em streamed, o host deve aumentar a revisão de cada atualização, ou a lista deve declarar `content`. Caso contrário, uma atualização com uma revisão inalterada será ignorada.
- Um componente que possa exibir **mais de 300 registros** deve declarar `"window": true`. Outros componentes podem optar por dentro.
  - Ele renderiza registros visíveis mais um buffer e reporta `window {first, last}`.
  - O marcador estático renderiza apenas a primeira página.
- Atualizar um registro alterado **no lugar**, rendendo apenas esse registro. Mantendo o elemento DOM preserva o foco e a seleção dentro dele. Substituir um nó de mensagem para cada pedaço de uma resposta streamed pode mover o foco para `body`.
- Use marcação baseada em classes para uma célula que só mostra um valor. Monte um elemento inteligente na célula apenas enquanto o usuário o editar.

A rendição conta com a maior parte do custo. Uma rotação de ônibus com 200 peças conectadas leva menos de 1 ms. Substituir uma lista de 10.000 registros leva 38 ms, em comparação com 32 ms quando se aplicam patches por ID.

O padrão atual [perfil de qualidade](/pt-br/guide/smart-components/quality/#perfil-de-qualidade) especifica estes limites:

| Cenário com 4× CPU torcendo | Limitação |
|:---|:---|
| Primeira renderização, 100 registros | ≤ 1 s |
| Primeiro renderização, 1.000 registros | ≤ 1.5 s |
| Atualizar um único registro | ≤ 50 ms em qualquer contagem de registro |
| Nodos DOM por registro | ≤ 30 |
| Exemplo com 10 mil registros | ≤ 2× o tempo para o exemplo de registro de 1.000 |
| Virar o ônibus com 200 peças conectadas | ≤ 5 ms |

## Veja também

- O [Dados do servidor](/pt-br/guide/smart-components/data/) cobre revisões, conflitos e o `client-key`.
- O [Regras](/pt-br/guide/smart-components/rules/) cobre eventos que esperam por uma resposta.
- [Marcação e templates](/pt-br/guide/smart-components/markup/) descreve `each` com um `key`.
