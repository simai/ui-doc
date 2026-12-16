---
title: "Regras"
description: "Defina o comportamento de uma composição com regras ordenadas, gatilhos, etapas, leituras e condições. Veja como o runtime trata respostas do aplicativo, execuções simultâneas e ciclos."
---

# Regras

A composição descreve sua lógica como uma **lista ordenada de regras**. Cada regra escuta um evento, avalia uma condição opcional e executa as etapas em ordem. O Studio apresenta esses elementos como “Quando → Somente se → Fazer”. Os vínculos sincronizam o estado. As regras respondem aos eventos.

## Anatomia de uma regra

```json
{"id": "r-delete", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"add": "removed", "by": {"value": 1}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"value": "delete-failed"}}}]}
```

| Campo | Marca estúdio | Significado |
|:---|:---|:---|
| `id` | — | Identificador de regra necessário, único no manifesto. O log, a detecção de loops e a operação de salvação StudioŞ o usam. |
| `on` | Quando | O evento que ativa a regra. |
| `if` | Só se | Uma condição que deve segurar para a regra executar. |
| `steps` | Fazer | Passos a executar em ordem. |
| `otherwise` | Caso contrário | Passos a executar se o hospedeiro responder com `conflict`, `refused` ou `unavailable`. |
| `concurrency`, `timeout`, `retry` | — | Como lidar com as corridas superpostas, quanto tempo esperar e quando tentar novamente. |

## Gatilhos

| Expressão `on` | Quando ele dispara |
|:---|:---|
| `<role>.<event>` | Uma parte emite um evento, como `list.open` ou `trash.press`. |
| `outside.<action>` | Um chamador solicita uma ação de montagem. |
| `outside.<setting>` | Uma configuração de montagem muda. |
| `data.<key>` | Uma chave muda. Para uma chave pertencente ao `parent`, escute o `outside.<setting>`. |

Tanto o `outside.<setting>` como o `data.<key>` carregam o `{value, previous}`. Use o `{"from": "value"}` para ler o novo valor.

**Múltiplos gatilhos.** Use uma lista como o `"on": ["list.apply", "pagination.apply"]` para executar a mesma regra para qualquer evento. A ordem da lista de regras ainda determina quando ela é executada. Uma leitura do `from` pode acessar apenas os campos que cada gatilho carrega com o mesmo tipo. Uma leitura do `{"entry": …}` requer que cada gatilho venha de um papel por registro. Marque 5 aplica ambos os requisitos. Liste cada gatilho uma vez. Por exemplo, se dois eventos requerem a mesma confirmação, uma regra permite manter esse comportamento em um só lugar.

## Etapas

| Passo | Comportamento |
|:---|:---|
| `{"do": "<role>.<action>", "with": {…}}` | Solicita uma ação de uma peça. |
| `{"set": "<key>", "to": read}` | Escreve uma chave de propriedade de regras. |
| `{"add": "<key>", "by": read}` | Incremente uma chave numérica. |
| `{"reset": "<key>"}` | Restaura um valor inicial da tecla. |
| `{"emit": "<event>", "with": {…}}` | Emite um evento de montagem para o exterior. |
| `{"check": condition}` | Continua se a condição for válida. Caso contrário, termina a regra. |
| `{"refuse": {"reason": …}}` | Rejeita o pedido cancelável que acionou a regra. Uma regra com este passo é executada imediatamente sem esperar. |
| `{"ask": "<role>.open", "with": {…}, "answer": "<key>"}` | Abre uma janela, aguarda a resposta do usuário e escreve o `{accepted, reason, value}` para a chave. |
| `{"append": "<list-key>", "item": read}` | Adiciona um registro com um `id` a uma lista de regra. |
| `{"remove": "<list-key>", "id": read}` | Remove o registro com este ID de uma lista de regra. |

**Atraindo um registro.** Se `do` ou `ask` alvo de um papel repetido para cada registro, o passo aborda o registro cuja parte emitiu o evento. Apenas um evento desse papel identifica o registro. Uma regra que precisa de um registro deve ouvir esse papel. Com qualquer outro gatilho, a regra para e o registro informa um erro manifesto.

**Falhas em passo.** Solicitar uma ação que a parte não declarou retorna o `refused` com a razão `no-action` e registra um erro. Três outros casos retornam o `unavailable`: `part-refused` significa que a montagem rejeitou a parte do papel, o `not-present` significa que o papel está ausente, e o `port-not-connected` significa que a parte não tem nenhuma porta conectada.

**Começando uma parte.** Se um passo alvo de uma parte que não começou, inicia a parte antes de solicitar a ação. Um valor de parte sem padrão declarado inicialmente fornece `null` à sua chave.

**Passos suportados.** Verifique 5 rejeita qualquer passo fora da tabela. A adição de um passo requer uma nova versão padrão e um caso de teste que mostre por que uma parte, chave derivada ou leitura não pode expressar o comportamento. Implemente outra lógica, como loops, cálculos e chamadas de serviço, na parte `behaviour.js` e exponha-o a regras através de uma ação.

## Quando otherwise é executado

O ramo `otherwise` é executado apenas quando um passo de espera recebe `conflict`, `refused` ou `unavailable`. Um falso `if` pula a regra, e um `check` falhado termina sem executar mais passos. Um passo `ask` retorna o `applied` independentemente da escolha do usuário. Leia o `answer.accepted` para determinar o que escolheram.

## O que otherwise lê

No `otherwise`, o `from` ainda lê o evento que desencadeia. Para ler o resultado do hospedeiro que terminou a regra, use o `{"outcome": …}`.

| Leia | Resultado |
|:---|:---|
| `{"outcome": "answer"}` | Resposta ao passo de espera: `conflict`, `refused` ou `unavailable`. |
| `{"outcome": "reason"}` | O código de razão do host, `timeout` após um tempo de extinção, ou `busy` após uma execução baixada. Devolve o `""` se o host não fornecer nenhum código. |
| `{"outcome": "message"}` | A mensagem do host, ou `""` se nenhuma foi fornecida. |

```json
"otherwise": [
  {"do": "toast.show", "with": {"code": {"outcome": "reason"}, "text": {"outcome": "message"}, "tone": {"value": "error"}}},
  {"check": {"left": {"outcome": "answer"}, "op": "eq", "right": {"value": "conflict"}}},
  {"do": "source.refresh"}
]
```

- Fora do `otherwise`, nenhum resultado está disponível. Verifique 5 rejeita um resultado lido ali.
- Uma resposta `cancelled` pula o `otherwise`, para que o ramo nunca leia esse resultado. Para responder ao cancelamento, ouça a parte `cancelled` do evento.
- Antes da leitura dos resultados estar disponível, as ferramentas de IA no ambiente de teste tentaram ler os hosts `reason` e `message` até `from` no `trash.press`, um evento sem carga útil.

## Leituras e suas origens

| Leia | Origem |
|:---|:---|
| `{"from": "<field>"}` | Um campo na carga útil do evento. |
| `{"key": "<key>"}` | Uma chave de montagem. Um caminho pontilhado como o `answer.accepted` lê um campo de uma chave valorada por objeto. |
| `{"value": …}` | Uma constante que retém o seu tipo. |
| `{"entry": "<field>"}` | Um campo do registro cuja parte emitiu o evento, para um papel por registro. |
| `{"new": "id"}` | Um novo ID único de página para um novo registro, gerado sem um contador. Uma vez escrito, ele permanece o mesmo. |
| `{"object": {"<field>": read, …}}` | Um objeto construído a partir de leituras, para uma carga útil solicitada, um evento emitido ou uma chave derivada. |
| `{"sum": [read, …]}`, `{"difference": [read, read]}`, `{"product": [read, …]}` | Suma, diferença ou produto. Um operando faltante ou `null` dá o `null`. |
| `{"count": read}` | Número de registros em uma lista. |
| `{"choose": condition, "then": read, "else": read}` | Um de dois lê selecionado pela condição. |
| `{"outcome": "<field>"}` | O passo de espera `answer`, `reason` ou `message` quando terminou a regra. Disponível apenas em `otherwise`. |

Uma condição pode aparecer em qualquer lugar onde uma leitura booleana é permitida.

## Condições

Escreva uma condição como `{"left": read, "op": operator, "right": read}`.

| Operador | Significado | Requer `right` |
|:---|:---|:---|
| `eq`, `ne` | Igual, não igual | Sim |
| `gt`, `lt` | Maior do que, menos do que | Sim |
| `has` | Contém | Sim |
| `filled`, `empty` | Preenchido, vazio | Não |
| `yes`, `no` | Verdadeiro, falso | Não |

O `{"all": [condition, …]}` tem sucesso se cada condição for mantida. O `{"any": [condition, …]}` tem sucesso se pelo menos um tiver. Use o `if` para portar toda a regra ou o `check` para parar de lado.

Como passos, leituras e condições vêm de listas fechadas. Eles não suportam expressões arbitrárias, concatenação de strings ou funções. As strings orientadas para o usuário vêm de arquivos de idioma.

## As regras transmitem códigos

Quando uma parte precisa descrever uma ação para confirmação, uma contagem ou um erro, a regra envia um código e um número. Por exemplo, `{"code": {"from": "reason"}, "count": {"key": "total"}}`. A parte procura o código no arquivo de idioma do seu conjunto e usa a contagem para escolher um formulário plural. Veja [Mensagens selecionadas por códigos de regra](/pt-br/guide/smart-components/language/#mensagens-selecionadas-por-códigos-de-regra). Use um identificador de kebab como `delete-failed` ou `count-changed`. Marcações de validação com texto com código rígido face ao usuário nas regras. A cadeia localizada do conjunto tem prioridade. A parte mostra o host `message` somente se o código não tiver corda correspondente.

## Como as regras são executadas

1. **Turn.** Uma curva consiste em um evento e todas as regras que o ouvem, em ordem de lista. Cada regra executa os seus passos em ordem.
2. **Pending writes.** Key writes acumular durante uma volta e aplicar juntos no final. As conexões propagam então novos valores para as partes e os expõem através do `values`. Um passo lê o seu próprio turno. Escreve pendente antes de valores previamente aplicados.
   - Antes de um passo esperar, ele aplica todas as escreveções anteriores de sua vez e as conexões propagam-as imediatamente. Mais tarde, as escreve aplicam no final da volta. Isto permite que um chat mostre seu botão de parar enquanto espera uma resposta.
   - O `add` aumenta a tecla quando a gravação é aplicada. Duas rodadas do `parallel` retêm ambos os incrementos, e um `add` dentro de uma curva se compila sobre aquela curva que escreve anteriormente.
3. **Aguardando.** Um passo que contate o hospedeiro, como um pedido de fonte ou salvar, espera pela sua resposta.
   - A regra só continua depois do `applied`.
   - A `conflict`, `refused`, ou `unavailable` a resposta termina os passos regulares, executa `otherwise`, e está logado com o host `message`.
   - Uma resposta `cancelled` termina os passos sem executar o `otherwise`. O usuário pode ter parado a execução, uma execução mais recente pode tê-la substituído, ou o escopo de instância pode ter terminado. O registro registra um cancelamento.
   - Uma ação que inicia um fluxo responde assim que o fluxo começa.
   - Um evento fonte que reporta uma operação completa, como `saved` ou `deleted`, inicia uma nova rota.
4. **Atualizações pessimistas por padrão.** Os dados mudam após o `applied`.
   - Se uma regra terminar sem aplicar uma gravação, ela retorna o resultado que terminou.
5. **Prevenção do loop.** Uma regra nunca é executada duas vezes pela mesma causa. Cada turno carrega a cadeia de regras que lhe levou. A cadeia pára à profundidade 32 e registra um erro. Cada `emit` que encaminha um evento parte para fora de uma montagem adiciona um link, para que um evento possa cruzar no máximo 32 limites. Se atingir o limite, o log identifica a instância mais profunda. Escrevendo o mesmo valor novamente não tem efeito. A compilação rejeita ciclos de conexão através dos níveis.
6. **As respostas assincrônicas mantêm a sua causa.** Uma resposta fonte começa a sua vez com a cadeia de turnos solicitando, preservando a proteção do loop em uma espera. Dados não solicitados de uma porta iniciam uma rota com uma cadeia vazia.

:::diagram {engine=mermaid title="Uma resposta do hospedeiro determina se a regra continua, executa de outra forma ou termina no cancelamento"}
sequenceDiagram
    participant trash as Botão Excluir
    participant asm as Composição
    participant src as Fonte
    participant host as Aplicativo
    trash->>asm: evento trash.press
    asm->>src: executa source.delete
    src->>host: solicitação
    host-->>src: resposta
    alt applied
        src-->>asm: applied
        asm->>asm: executa as próximas etapas
    else conflict, refused ou unavailable
        src-->>asm: falha com motivo
        asm->>asm: executa otherwise e registra o resultado
    else cancelled
        src-->>asm: cancelled
        asm->>asm: encerra as etapas sem executar otherwise
    end
:::

## Execuções simultâneas

Enquanto uma volta espera, novos eventos iniciam novas voltas. Por exemplo, uma segunda mensagem pode ser enviada enquanto a primeira ainda está enviando. Uma regra ou uma ação parcial pode especificar como as rodadas sobrepostas se comportam. Ambos usam as mesmas configurações.

```json
{"id": "r-send", "on": "composer.submit", "concurrency": "drop", "timeout": 30000,
 "steps": [{"do": "source.submit", "with": {"values": {"key": "draft"}}}]}
```

| `concurrency` | O que acontece se uma corrida anterior está esperando |
|:---|:---|
| `parallel` (por padrão) | A nova execução começa imediatamente ao lado da anterior. |
| `queue` | A nova execução espera que a anterior termine. As corridas retêm a sua ordem. |
| `drop` | A nova execução é descartada. Um pedido cancelável recebe uma recusa com o motivo `busy`. |
| `latest` | A nova execução substitui a anterior. O passo de espera anterior retorna o `cancelled` e o seu pedido é abortado. |

- **As mutações não podem usar o `latest`.** O hospedeiro pode já ter aplicado uma mutação quando o seu pedido é abortado. Uma ação de mutação, ou uma regra que aguarda por uma mutação como o `save`, `delete` ou `submit`, deve usar o `parallel`, `queue` ou `drop`. Verifique 5 rejeita o `latest` para estes verbos de vocabulário.
- **Identifique cada mutação** com o registro `revision` e um `client-key`. A fonte gera a chave. Reexperimentando com a mesma chave identifica a mesma mutação.
- **`timeout`** está em milissegundos. Um passo que o excede retorna o `unavailable` com a razão `timeout`, e seu pedido é abortado.
- **`retry`** leva o `{"times": n, "delay": ms}`. Leia novamente no `unavailable`. Mutações retornam apenas com um `client-key` e a revisão original. Nem o `refused` nem o `conflict` desencadeiam uma repetição.
- Cada pedido, transmissão e espera pertence ao escopo de instância. Substituir uma execução com o `latest`, excedendo o `timeout`, e remover a instância todos usam o mesmo mecanismo de cancelamento.
- O registro registra cada turno que começou enquanto outra curva no mesmo ônibus estava esperando, juntamente com a decisão da política de concorrencia.

A fonte usa o `latest` para ler e aplica apenas a resposta mais recente.

## Eventos que aguardam uma resposta

Um evento com `"waits": true` usa o mesmo contrato de espera do lado da parte. A parte emite o evento, marca os campos `write: pending` nomeados como recorde e aguarda o resultado através da sua ação `settle {id, answer, record}`. Para qualquer resposta que não `applied`, a parte exibe a versão host do registro e marca-o `write: failed`. A edição de células de tabela usa este mecanismo. Veja o [Entradas, linhas e nós](/pt-br/guide/smart-components/entries/). Esperando pela resposta do usuário ao `ask` funciona da mesma forma e preserva a cadeia de causas.

## Chaves otimistas e alterações atômicas

- Uma tecla com o `"optimistic": true` mostra a alteração imediatamente e mantém um instantâneo. Se o host recusar a mudança, o tempo de execução restaura o instantâneo e marca o registro `write: failed`.
- Para fazer várias alterações atômicas, envie-as no arquivo de host **one**. A interface não combina solicitações separadas em uma transação.

## Exemplos comentados

**Abra um registro e avise o pai.**

```json
{"id": "r-open", "on": "list.open",
 "steps": [{"set": "chosen", "to": {"from": "id"}},
           {"emit": "open", "with": {"id": {"from": "id"}}}]}
```

Quando a lista emite `open {id}`, a regra escreve o ID para `chosen` e emite o evento `open` próprio do conjunto com o mesmo ID. O valor `selected` do conjunto, ligado ao `chosen`, atualiza no final da curva.

**Eliminar após confirmação.**

```json
{"id": "r-trash", "on": "trash.press", "concurrency": "drop",
 "if": {"left": {"key": "chosen"}, "op": "filled"},
 "steps": [
   {"ask": "confirm.open", "answer": "answer"},
   {"check": {"left": {"key": "answer.accepted"}, "op": "yes"}},
   {"do": "source.delete", "with": {"ids": {"key": "chosen"}}},
   {"reset": "chosen"}
 ],
 "otherwise": [{"do": "toast.show", "with": {"code": {"outcome": "reason"}}}]}
```

Se nada estiver selecionado, a regra é ignorada. Caso contrário, ela abre a janela de confirmação. Se o usuário declinar, o `check` termina a regra sem executar o `otherwise`. Se o host retorna o `conflict`, o `refused` ou o `unavailable`, a regra pula o `reset` e executa o `otherwise`. A notificação mostra a string localizada para o código de razão do host. Uma segunda pressão durante a exclusão é descartada.

**Mantenha um painel com as alterações não salvas abertas.**

```json
{"id": "r-keep-open", "on": "panel.close",
 "if": {"left": {"from": "unsaved"}, "op": "yes"},
 "steps": [{"refuse": {"reason": {"value": "unsaved"}}}]}
```

O painel envia um pedido cancelável do `close`. A regra com o `refuse` é executada imediatamente, e a ação do painel retorna o `refused`.

**Adicione e remova contatos em um formulário.**

```json
[{"id": "r-add-contact", "on": "add.press",
  "steps": [{"append": "contacts", "item": {"object": {"id": {"new": "id"}, "name": {"value": ""}}}}]},
 {"id": "r-drop-contact", "on": "contact.detach",
  "steps": [{"remove": "contacts", "id": {"entry": "id"}}]}]
```

A primeira regra adiciona um contato vazio com um novo ID. O papel `contact` usa o `each` para adicionar a sua linha imediatamente. A segunda regra escuta o `detach` de qualquer linha e remove o registro cuja linha o enviou.

**Atualizar em um pedido externo e contagem atualiza.**

```json
{"id": "r-refresh", "on": "outside.refresh",
 "steps": [{"do": "source.refresh"}, {"add": "refreshed", "by": {"value": 1}}]}
```

**Volte para a primeira página quando a consulta mudar.**

```json
{"id": "r-first-page", "on": "data.query", "steps": [{"do": "pagination.go-to-page", "with": {"page": {"value": 1}}}]}
```

Uma nova consulta não altera a página por si só. A regra instrui a paginação a voltar à página um.

## Regras no Studio

O Studio mostra cada regra como dois pontos unidos por um fio. O ponto de saída pertence à parte que emite o evento de desencadeamento. O ponto de entrada pertence à parte alvo do primeiro passo. Editar uma regra deixa as outras regras intactas. Os pontos e fios visualizam a regra. O Studio salva a lista ordenada, e as regras ouvindo para o mesmo evento executado nessa ordem.

## Veja também

- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) explica as chaves, chaves derivadas, papéis e conexões com as quais as regras funcionam.
- O [Dados do servidor](/pt-br/guide/smart-components/data/) descreve as respostas dos hospedeiros e o ciclo de vida do fluxo.
- O [Janelas e painéis](/pt-br/guide/smart-components/layers/) cobre o passo `ask` e a resposta do usuário.
- O [Verificações](/pt-br/guide/smart-components/quality/) explica como ler as curvas no registro de depuração.
