---
title: "Composições de componentes"
description: "Monte uma tela, cartão ou painel com componentes inteligentes. Conecte as partes por papéis e chaves de dados, repita-as por registro e gerencie layouts, eventos, escopo e persistência."
---

# Composições de componentes

Uma composição é um componente formado por outros, como uma tela, um cartão ou um painel. Por dentro, ela organiza **partes**, **dados** e **regras**. Para o restante do aplicativo, expõe a mesma interface em quatro partes de qualquer componente. Esta página trata de dados, papéis, vínculos, layouts, limites da composição e escopo de instância. As regras têm uma página própria.

Para criar uma montagem, descreva-a num manifesto e registre-a com o `SF.Assembly.define(manifest, {layouts, lang})`. Você poderá então usar a sua rótulo na página como qualquer outro componente. A distribuição ainda não inclui as montagens. Os rótulos `sf-record-list`, `sf-source`, `sf-search-field`, `sf-field-group` e `sf-contact-row` são ilustrativas.

## Exemplo de lista de registros com busca

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="Em uma montagem de lista de registros, as conexões transportam dados entre partes e uma regra manipula o evento aberto"}
flowchart TB
    subgraph links["Vínculos: uma parte grava uma chave e outra a lê"]
        direction LR
        search["Busca"] --> query(["query"]) --> source["Fonte"] --> items(["items"]) --> list["Lista"]
    end
    subgraph moment["Regra r-open: ao abrir um registro"]
        direction LR
        rule{{"define chosen e emite open"}} --> chosen(["chosen"])
        rule --> out["Evento externo: open"]
    end
    list -- "evento open" --> rule
:::

Quando o usuário digita, o campo de pesquisa escreve `query`. A fonte recebe a nova consulta e escreve `items`, e os reendereços da lista. As conexões manipulam toda esta sequência. As regras tratam eventos individuais: quando um registro se abre, lembre-se do seu ID e informe o pai. Quando o pai solicita uma atualização, peça à fonte que atualize.

O parque de jogos do ui- admin usa esta abordagem para uma tela completa com um menu, cabeçalho de página, lista de registros e painel de registro com seções carregadas por preguiçosos. A lista suporta pesquisa, filtros, triagem, paginação e visualizações salvas. Suas três montagens passam validação e todos os 35 cenários do navegador sem qualquer JavaScript específico da tela.

## Cada chave de dados tem um responsável

Uma montagem declara suas chaves. Cada chave tem um tipo e exatamente **um proprietário** que a escreve.

| Proprietário | Quem escreve a chave |
|:---|:---|
| Nome do papel | A parte nesse papel, através de uma conexão a partir de um dos seus valores. |
| `parent` | O pai. A chave representa uma configuração na própria montagem. |
| `logic` | As regras do conjunto. O estúdio chama isto de variável. |
| `derived` | Não há gravador. A montagem calcula a chave a partir de outras chaves. |

- Uma chave de propriedade do `logic` requer um valor `initial` do seu tipo declarado. Sua rótulo vem do `keys.<key>` no arquivo da língua.
- O tipo `state` contém um dos sete estados de dados: `idle`, `loading`, `ready`, `empty`, `error`, `refused` ou `unavailable`.
- Escrevendo uma chave não declarada, escrevendo uma chave de fora do seu proprietário, ou escrevendo um valor do tipo errado faz com que o tempo de execução rejeite e logue a gravação.
- Cada instância de montagem tem suas próprias chaves. Duas assembléias podem usar os mesmos nomes independentemente.

## Chaves derivadas

Uma chave pode ser calculada a partir de outras chaves:

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from` é uma condição de leitura ou de condição construída a partir das operações que regulam o suporte, como `sum`, `object`, `choose`, `eq` ou `all`. Veja [Leituras e suas origens](/pt-br/guide/smart-components/rules/#leituras-e-suas-origens). Não há expressões arbitrárias, funções ou loops. Para outros cálculos, use um valor calculado em uma parte do `behaviour.js` ou deixe que o hospedeiro faça o trabalho.
- As peças, regras e pais não podem escrever uma chave derivada diretamente.
- A execução calcula as teclas derivadas após aplicar um turno e escreve e antes de propagar os resultados através de acoplamentos. Todas as partes, portanto, vêem um estado consistente. Um resultado inalterado não se propaga novamente.
- As teclas derivadas não têm efeitos colaterais. A validação rejeita ciclos entre elas.
- Se duas regras responderem ao mesmo evento, configurando uma bandeira para `true` ou `false`, expressar a condição uma vez como uma chave derivada.

:::diagram {engine=mermaid title="Formulário condicional: a escolha escreve o tipo, e a chave derivada é-companhia habilita o campo de ID do contribuinte"}
flowchart LR
    choice["Escolher pessoa física ou jurídica"] --> kind(["kind"])
    kind --> derived{{"is-company: kind é igual a company"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["Campo de identificação fiscal"]
:::

## Papéis e conexões

Um **binding** mantém o estado em sincronia. Ele conecta uma tecla a uma configuração de parte para leitura, ou um valor de parte para uma chave para escrita. Uma parte inserida posteriormente recebe o valor atual imediatamente. Os valores iguais não são enviados duas vezes.

| Entrada em `bind` | Direção |
|:---|:---|
| `"settings.<setting>": "<key>"` | Chave → configuração de peça |
| `"values.<value>": "<key>"` | Valor da parte → chave. A parte é dono da chave. |

- Cada conexão é verificada contra a interface da parte.
- Uma parte só pode preencher um papel se suportar os acoplamentos do papel.
- As partes leem e escrevem chaves e executam pedidos de regras. Eles não ligam uns aos outros diretamente nem escutam eventos uns dos outros.

Um papel aceita os seguintes campos:

| Campo | Finalidade |
|:---|:---|
| `part` | Etiqueta de parte, opcionalmente fixada a uma versão maior, como o `"sf-view-table@2"`. |
| `accepts` | Interface que a peça deve implementar, como o `"map-view@1"`. |
| `bind` | Ligações às chaves. |
| `settings` | As configurações constantes passaram para a peça. |
| `start` | Quando começar a parte. Veja [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/). |
| `if`, `hidden` | Quando remover ou esconder a peça, como descrito abaixo. |
| `each` | Repita o papel de cada registro em uma lista. |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **Constante configurações.** Um papel pode passar valores fixos como `"settings": {"name": "inn", "required": true}`. Cada configuração é validada contra a interface da parte como uma conexão. Coloque o texto fixo orientado para o usuário no arquivo de idioma do conjunto em `roles.<role>.settings.<setting>`. A parte recebe-o em seu próprio idioma. Para o texto que vem de dados, tais como um nome de registro ou mensagem de máquina, ligue a configuração à chave que o contém.
- **Listas fixas.** Para escolhas, abas fixas e colunas de tabela, especifique apenas valores e teclas, como em `"options": [{"value": "open"}, {"value": "won"}]` e `"columns": [{"key": "title"}]`. Armazene rótulos no arquivo do idioma. Veja o [Rótulos para listas fixas](/pt-br/guide/smart-components/language/#rótulos-para-listas-fixas).
- **Ligarações apagadas.** Uma conexão pode atrasar a entrega: `{"key": "query", "debounce": 250}`. A chave muda imediatamente. A parte recebe o valor após 250 ms sem alterações adicionais. O único operador de conexão é o `debounce`.
- **Parte versão principal.** Pin uma versão principal com `"part": "sf-view-table@2"`. No tempo de carga, o tempo de execução rejeita uma versão principal diferente e reporta `major-mismatch` com ambas as versões. Veja [Impressão digital do contrato](/pt-br/guide/smart-components/folder/#impressão-digital-do-contrato).
- **Lendo vários valores juntos.** Se uma parte precisa de vários valores ao mesmo tempo, lide-a a uma chave valorizada por objeto com um dono. Isto evita coordenar várias chaves com diferentes donos.
- **Papeles baseados em interfaces.** Use o `"accepts": "<interface>@<major>"` para verificar uma declaração de parte do `implements`, assim como para conteúdo de slot. Uma parte do pacote de parceiros pode juntar-se a uma montagem através de um papel baseado em interfaces ou um slot. Veja o [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/).

## Mostrar e ocultar partes

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| Campo | Efeito | Quando usá-lo |
|:---|:---|:---|
| `if` | Enquanto false, remove a parte do DOM, os valores do formulário enviados e a validação. A instância mantém o seu estado para quando retorna. As regras para o seu papel não são executadas enquanto estiver ausente. | A parte é irrelevante, como um campo de identificação do contribuinte da empresa para um indivíduo. |
| `hidden` | Embora seja verdade, mantém a parte no DOM com o atributo `hidden` e desativa todos os campos de formulários dentro dele. Esses campos não enviam valores nem blocos de submissão. | O usuário pode trazer a peça de volta imediatamente. |

- `if` e `hidden` pegam uma chave booleana ou sua negação, `!<key>`.
- A definição do `if="<key>"` em um elemento de layout aplica a condição a cada papel dentro dele.
- Um campo escondido apenas com o CSS ainda pode enviar um valor vazio ou uma submissão de blocos com um erro que o usuário não pode ver. Use o `if` ou o `hidden` para controlar a sua participação no formulário.

## Um papel para cada registro

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- O `each` nomeia uma chave de lista cujos registros têm um `id`. Escreva o `<x-role name="contact">` uma vez no layout. A montagem repete o papel para cada registro em ordem de lista.
- Cada parte ocupa o papel `contact[<record-id>]`. Suas entradas `bind` podem ler `entry.<field>`.
- Quando a lista muda, a montagem combina com as partes por ID de registro. Um registro que permanece mantém o seu elemento, entrada do usuário e identificadores. Remover um registro remove a sua parte e termina com o escopo da parte.
- Regras ouvem o `contact.<event>` de qualquer registro. Uma leitura como o `{"entry": "<field>"}` acessa o registro cuja parte emitiu o evento.
- Use os passos `append` e `remove` para modificar uma lista de regra. Uma parte que possui uma lista pode escrevê-la diretamente.
- Um slot por registro repete o conteúdo fornecido pela página. Um papel por registro repete peças pertencentes à montagem.

### Dentro de um painel de contêiner

Quando um papel com o `each` coloca o seu `<x-role>` dentro de um painel de contêineres, o conjunto repete todo o painel em ordem de registro. Isto funciona com um elemento `role="tabpanel"`, um elemento `<details>` ou uma seção `sf-accordion`. Cada painel recebe o `data-entry="<record-id>"`. O contêiner usa a mesma lista para os seus itens e mostra o painel de registro selecionado.

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- Escreva o painel uma vez no layout. Verifique se o seu contêiner toma a lista de funções através do `"settings.items": "<key from each>"`.
- Um contêiner marca um painel fechado `hidden`. Uma parte com o `start: "opened"` dentro dele começa quando o usuário abre a sua aba.
- O painel de registro no ambiente de teste usa este padrão para seções fornecidas por host, com uma aba e uma parte por seção.

## Layouts

Um layout é um modelo HTML de montagem. Ele coloca papéis usando o `<x-role>` e pode exibir valores chave. Mudar os layouts move as partes e preserva o seu estado. Para um papel com o `each`, o conjunto repete o `<x-role>` para cada registro.

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## Interface da composição

Uma montagem expõe os mesmos quatro membros da interface como parte.

| Membro | Declaração | Dentro da montagem |
|:---|:---|:---|
| `settings` | Declare uma chave propriedade do `parent`. | As regras podem reagir a alterações através do `outside.<setting>`. |
| `values` | Defina o `"value": "<key>"` no valor. | O valor expõe essa chave, que retém o seu único proprietário. |
| `events` | Use um passo `emit` em uma regra. | — |
| `actions` | Declare a ação. | As regras respondem ao `outside.<action>`. |

O pai pode ligar as configurações e valores, ouvir eventos e solicitar ações assim como faria com uma parte ordinária. Não precisa de acesso aos internos da montagem.

A página passa a porta do hospedeiro para a montagem de nível superior uma vez. O tempo de execução entrega-o para as partes anidadas. Veja o [Portas dentro de composições](/pt-br/guide/smart-components/data/#portas-dentro-de-composições).

## Limites da composição

- Os eventos da interface de parte param no limite da montagem. Um passo `emit` envia explicitamente um evento de montagem para fora.
- Eventos DOM ordinários como `change`, `input` e `click` de um campo de formulário dentro da montagem podem cruzar o limite. Um evento de interface declarado com `"carries": "native"` também pode cruzar.
- Uma ação desmantelada por qualquer regra é logada. Ela não se propaga para o pai.
- A página vê apenas os eventos da própria montagem como sua interface de eventos públicos.

## IDs de instância

Um ID de instância é o seu caminho **role**.

| Localização | ID |
|:---|:---|
| Na página | `page/<host id or data-sf-role>` |
| Dentro de uma montagem | `<parent ID>/<role>` |
| Parte por- registro | `<parent ID>/<role>[<record ID>]` |

- Os modelos derivam IDs para `for`, `aria-controls` e `aria-labelledby` do caminho. Substitua cada sequência de caracteres não letrados por `-`, em seguida, anexar `--<local name>`. Um contador mudaria quando as instâncias são reordemadas, e o marcado entregue pelo servidor não poderia reproduzir.
- Uma instância de nível superior sem `id` ou `data-sf-role` produz um aviso e recebe o `<tag>[<n>]` de acordo com a ordem do documento.
- Os caminhos duplicados produzem um erro de log. A segunda instância não começa.
- Uma instância encontra o pai através do host de montagem mais próximo no DOM, mesmo antes que esse host seja definido. Seus turnos esperam pelo pai para começar.

## Anúncios para leitores de tela

Como qualquer componente, uma montagem declara seu papel e nome acessível em `accessibility`. Valores da lista a anunciar em `accessibility.announces`. A configuração `heading-level` fornece o nível de cabeçalho. Veja [Acessibilidade](/pt-br/guide/smart-components/accessibility/).

## Escopo da instância

Cada instância, incluindo uma parte, uma montagem ou uma parte por registro, tem um **scope**. O tempo de execução fornece este sinal de abortamento para o comportamento e montagem da instância.

- Tudo o que a instância inicia pertence ao seu escopo, incluindo os ouvintes de eventos na página e outros nós, temporizadores, solicitações, fluxos, observadores e qualquer camada que ele registre.
- Remover a instância da página termina o seu escopo, a menos que seja reinserido no mesmo quadro. Um escopo também termina quando um registro deixa um papel por registro ou sua montagem contendo é removida. Todo trabalho ligado ao escopo é cancelado imediatamente.
- Um passo à espera quando o escopo terminar devolve o `cancelled`. Uma mutação já enviada para o hospedeiro não é revertida. O tempo de execução registra e descarta qualquer resposta tardia.
- Uma parte desmontada pelo `if` ou movida durante uma mudança de layout mantém o seu escopo.
- O `behaviour.js` recebe o escopo e passa para tudo o que ele começa:

```js
// scope é o sinal de cancelamento fornecido pelo runtime ao comportamento da instância
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

Verifique 36 monta e remove uma instância 100 vezes e conta o que resta.

## Um modelo de composição

Uma montagem é o modelo de composição de tempo de execução. Recipe e Document, os documentos de composição usados por Docara e Larena, podem compilar para as montagens com papéis, tipos de chave padrão, encadernações e regras. Eles também podem servir como formatos de armazenamento e publicação. Eles não têm escopo de tempo de execução, encadernações, eventos ou regras separados.

## Histórico e persistência

Na produção, o ônibus armazena apenas o estado atual. O seu histórico é um registro de desenvolvimento. Uma tecla pode declarar as seguintes bandeiras:

| Marcador | Finalidade |
|:---|:---|
| `"undoable": true` | Desfazer e refazer o histórico |
| `"persist": "url"` | Ligações profundas e navegação do botão de Volta |
| `"persist": "local"` | Lembrar a visão preferida do usuário |
| `"persist": "host"` | Armazene uma preferência no aplicativo |

- **Apenas a montagem de nível superior persiste com as teclas.** As teclas de montagem embutidas permanecem na memória, e o registro registra isto.
- **O suporte para desfazer é adiado neste tempo de execução.** Uma tecla pode declarar o `undoable` e ainda funciona sem histórico de desfazer. O tempo de execução registra uma nota quando a montagem está definida.
- **A persistência de Host ainda não tem transporte.** Alvos de armazenamento que não sejam `url` e `local` retornam à memória e produzem um aviso de log.

## Pontos de conexão

Uma parte pode declarar pontos de conexão, que são conexões padrão para as chaves de vocabulário. Eles usam o mesmo formato do `bind`:

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- Inserir a peça em uma montagem conecta automaticamente estas conexões.
- Um papel pode sobrepor um ponto de conexão.
- Um ponto de conexão nomeia uma chave fixa que a compilação pode validar. As chaves selecionadas no tempo de execução não podem servir como pontos de conexão.
- O Studio mostra a conexão automática em cinza com uma rótulo. O usuário pode abri-la e editar.

## Veja também

- O [Regras](/pt-br/guide/smart-components/rules/) cobre gatilhos, passos e ordem de execução.
- O [Dados do servidor](/pt-br/guide/smart-components/data/) descreve o papel e os estados de dados do `source`.
- O [Slots](/pt-br/guide/smart-components/slots/) explica como a página fornece uma parte.
