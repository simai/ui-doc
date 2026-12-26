---
title: "Fragmentos de interface"
description: "Um fragmento é um componente inteligente composto inserido em uma região nomeada. Seu descritor declara regiões, porta, entradas e saídas, acesso, chaves de URL e orçamento."
---

# Fragmentos de interface

Uma interface de trabalho pode ser montada com **fragmentos**, como uma lista de arquivos, uma árvore de pastas, um contador de notificações ou o cartão de um registro. Um fragmento é um componente inteligente composto colocado em uma região nomeada da página, como `content`. Possui uma única porta do host para conversar com a aplicação e portas de composição publicadas para conversar com os vizinhos. Distingue-se de uma página, um modelo ou uma inclusão do servidor com comportamento próprio. O fragmento de Recipe, por sua vez, é uma parte reutilizável do plano de montagem (consulte o [glossário de Recipe](/pt-br/guide/layouts/building/recipe-templates-and-variants/#glossário-de-recipe)). O padrão [`simai.interface-fragment`](/pt-br/guide/standards/map/#fragmento-de-interface-simai-interface-fragment) 1.0.2 define as regras do fragmento de interface.

## Como os fragmentos se conectam

Os fragmentos funcionam sem conhecer uns aos outros:

- Um fragmento não chama métodos de outro, não acessa a porta do host dele e não o procura no DOM.
- Ele comunica mudanças pelas suas saídas publicadas e recebe informações pelas entradas declaradas.
- A página é um único `layout.scope`, e os fragmentos são suas extremidades. A página declara as rotas entre as portas.
- Uma rota conecta duas extremidades existentes com o mesmo tipo de valor (consulte [Tipos de valor das rotas](/pt-br/guide/layouts/reference/value-types/)).

O valor transferido entre fragmentos informa o que mudou e onde, sem carregar os dados em si. Uma lista de arquivos envia `files-moved` com os identificadores e as pastas. A árvore de pastas recebe o evento e relê as pastas afetadas por sua própria porta do host, com suas permissões. Os efeitos das respostas da aplicação chegam pelo mesmo mecanismo, através do [host da página](#host-da-página).

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## Host da página

A aplicação pode incluir **efeitos** (`effects`) na resposta da porta para indicar o que mais mudou na página após a execução de uma intenção. Por exemplo, mover arquivos pode alterar a lista, a árvore de pastas e um contador. O elemento `<sf-page-host>` publica os efeitos. Ele é uma extremidade de `layout.scope` sem entradas, com uma saída por tipo de valor da página. Cada saída usa o nome do tipo sem versão: `record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation` ou `preference-changed`. O host não chama os fragmentos diretamente. As rotas declaradas pela página entregam os efeitos.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

O servidor normalmente gera a marcação da região a partir do documento de composição. O exemplo já a mostra pronta. `<sf-page-host>` é oculto e não tem entradas. Cada extremidade da rota usa o tipo conforme declarado pela porta. As saídas do host usam as etiquetas anteriores (`collection-changed.v1`), e a lista de arquivos usa o nome sem versão. As duas formas indicam o mesmo tipo e a rota é válida (consulte [Nome do tipo](/pt-br/guide/layouts/reference/value-types/#nome-do-tipo)).

Os efeitos formam uma lista de `{type, value}` em que `type` é o nome do tipo sem versão (`record-changed`). A etiqueta anterior (`record-changed.v1`) é aceita até 2026-12-01 e usa a mesma saída. `SF.Composition.publishEffects(effects, {origin})` publica os efeitos com o host do `sf-composition-scope` que contém `origin`, normalmente o fragmento que recebeu a resposta. Se `origin` não for fornecido ou estiver fora de um escopo, a função procura o único host da página.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

Cada efeito é validado pelo seu tipo. Valores inválidos e tipos não publicados pelo host são rejeitados, mas os demais são entregues. A função retorna `{published, refused}`. `published` lista os tipos publicados. `refused` contém entradas `{type, reason}` com `type_not_published`, `value_invalid` (inclui `message`) ou `no_page_host` quando não há um único host. Os itens recusados são informados por `sf-page-host-refused` com `detail: {refused}`. O próprio elemento `<sf-page-host>` também oferece `publish(effects)`.

## Descritor do fragmento

Cada fragmento publica um **descritor** JSON com `"schema": "simai.interface-fragment.v1"`. Ele declara tudo o que o fragmento troca ou requer.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "O pedido foi alterado na lista."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "Remover o pedido da lista."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| Campo | Significado | Regra |
|:---|:---|:---|
| `schema` | Etiqueta de formato | `simai.interface-fragment.v1` ou `simai.interface-fragment` com `"schema_version": 1` |
| `id` | Nome do fragmento | Pelo menos duas partes separadas por ponto, com letras latinas minúsculas, dígitos e hífens, como `shop.order-list` |
| `element` | Tag do elemento | Nome de elemento personalizado com hífen, como `shop-order-list` |
| `regions` | Regiões onde o fragmento pode ser colocado | De um a oito nomes únicos. Uma letra minúscula seguida de até 31 letras minúsculas, dígitos ou hífens |
| `port` | Padrão e versão da porta do host | `{standard, version}`, com a versão completa, como `1.0.4` |
| `outputs` | Saídas | Até 16 portas. `value` é o nome de um tipo de valor registrado, sem versão (`record-changed`) ou, até 2026-12-01, com a etiqueta anterior (`record-changed.v1`). `summary` descreve a porta em até 1.000 caracteres |
| `inputs` | Entradas | Mesmas regras de `outputs` |
| `operation` | Permissão de operação necessária para mostrar o fragmento | Uma letra minúscula seguida de até 127 letras minúsculas, dígitos, pontos, sublinhados, dois-pontos ou hífens |
| `url_state` | Chaves de URL controladas pelo fragmento | Até 16 chaves únicas. Uma letra minúscula seguida de até 63 letras minúsculas, dígitos, sublinhados ou hífens |
| `budget` | Orçamento | `kb`: de 0 a 2.048 quilobytes além da base comum. `first_answer_ms`: de 0 a 10.000 milissegundos até a primeira resposta |

Todos os campos são obrigatórios. Campos que não constam na tabela geram erro. Nas portas, só são aceitas as chaves `value` e `summary`.

## Validar o descritor

`SF.Composition.checkFragmentDescriptor(descriptor)` retorna a lista de problemas. Se estiver vazia, o descritor é válido. A função não corrige nem converte valores. O módulo `distr/core/js/composition/index.mjs` oferece a mesma chamada para que as verificações do pacote, a página e os testes usem uma única regra. A etiqueta de formato está em `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`, e a versão 1.2.0 do esquema está na distribuição `ui` (`distr/core/contracts/interface-fragment.v1.schema.json`).

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: 'Remover o pedido.'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

O pacote verifica cada descritor antes da publicação. Só coloque na página fragmentos com descritores válidos.

## Limite do fragmento

Envolva o fragmento em `<sf-fragment>`, um **limite** que impede que a falha de um fragmento afete os demais:

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

O limite substitui o fragmento no mesmo lugar por um estado de erro (`<sf-empty-state kind="error">` com botão “Tentar novamente”) quando:

- Um componente inteligente interno falha na renderização. O componente emite `sf-component-error` com `detail: {phase, message, element}` e recebe o atributo `data-sf-error`. O erro continua sendo registrado no console.
- O elemento do fragmento, o primeiro elemento personalizado dentro do limite, não está definido após `load-timeout` milissegundos (padrão 10000).

O fragmento que saiu é desconectado com suas rotas e ouvintes. Os demais fragmentos e rotas continuam funcionando. O limite recebe `data-sf-fragment-state="error"` e emite `sf-fragment-error` com `detail: {fragment, phase, message}`. `fragment` é o valor de `data-sf-fragment` e `phase` é `render` ou `load`. “Tentar novamente” restaura a marcação original e reinicia o fragmento. A página recebe `sf-fragment-retry` com `detail: {fragment}`. O título do erro usa o idioma da página.

## Estados, acesso e endereço

- **Cinco estados.** Como os demais componentes inteligentes, o fragmento mostra carregamento, dados disponíveis, vazio, sem acesso e erro. Durante o carregamento, exibe um [esqueleto](/pt-br/guide/smart-components/first-paint/#esqueleto-de-carregamento) na própria região.
- **Isolamento de falhas.** Se a carga ou a renderização falhar, o fragmento é substituído no mesmo lugar por um erro com opção de tentar novamente (consulte [Limite do fragmento](#limite-do-fragmento)).
- **Acesso antes da inclusão.** Se o usuário não tiver permissão para `operation`, omita o fragmento ou exiba o estado “sem acesso”. Não mostre controles que o host recusará.
- **Estado na URL.** Pastas, filtros, registros selecionados e outros estados compartilháveis ou recuperáveis ficam no endereço sob as chaves de `url_state`. Dois fragmentos da mesma página não podem ser proprietários da mesma chave.
- **Saída da página.** Ao [substituir uma região](/pt-br/guide/layouts/building/region-navigation/), os fragmentos removidos são desconectados e liberam rotas, ouvintes e temporizadores.

## Orçamento e versões

As verificações do pacote medem o orçamento declarado. Se o fragmento ultrapassá-lo, não passa na verificação. A região carrega os recursos dos fragmentos e não solicita novamente um recurso já presente na página.

O descritor acompanha as versões da porta. Uma versão secundária só pode acrescentar saídas, entradas ou chaves de URL opcionais. Remover, renomear ou mudar o tipo de um valor exige uma nova versão principal.

## Veja também

- [Componentes compostos no layout](/pt-br/guide/layouts/building/composite-smart-component/): o componente composto como tipo de layout.
- [Tipos de valor das rotas](/pt-br/guide/layouts/reference/value-types/): tipos e regras de rejeição.
- [Navegação por regiões da página](/pt-br/guide/layouts/building/region-navigation/): substituir a região de conteúdo sem recarregar a página inteira.
- [Dados do servidor](/pt-br/guide/smart-components/data/): a porta do host do fragmento.
- [Fragmentos de interface (`simai.interface-fragment`)](/pt-br/guide/standards/map/#fragmento-de-interface-simai-interface-fragment): requisitos do padrão.
