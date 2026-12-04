---
title: "Seleção por busca"
description: "Busque e selecione pessoas ou objetos pelo nome. O site fornece os resultados e o campo exibe os itens selecionados como etiquetas."
---

# Seleção por busca

:badge[sf-input-lookup]{variant=outline scheme=on-surface size=1/2} :badge[1.19.0]{variant=outline scheme=on-surface size=1/2}

A pessoa busca pelo nome e escolhe um ou mais resultados em uma lista com avatar, nome e descrição. Cada item selecionado aparece como uma etiqueta que pode ser removida. A busca é feita pelo site, de modo que o tamanho da lista não fica limitado ao que já está na página.

## Exemplo

Para adicionar participantes, digite o início de um nome, por exemplo “Bo”, e selecione o resultado. Remova um participante pela etiqueta. O exemplo aceita até três pessoas e mostra os eventos no registro abaixo.

:::example {id="smart-components/lookup/overview" label="Participantes" preview=sandbox log_console=true log_open=false}
:::

Defina o rótulo e o nome usado no formulário. O site fornece as opções.

```html
<sf-input-lookup label="Participantes" name="members" multiple></sf-input-lookup>
```

## Quando usar

- **Listas longas de pessoas ou registros.** Use a busca quando for mais fácil localizar um participante, responsável, cliente ou produto pelo nome do que percorrer a lista.
- **Opções fornecidas pelo site.** A busca consulta o servidor.

## Quando evitar

- **Até sete opções conhecidas.** Para exibi-las juntas sem busca, use [Botões de opção](/pt-br/smart/forms/radio/) ou [Menu suspenso](/pt-br/smart/navigation/dropdown/).
- **Texto livre.** Para digitação sem seleção em uma lista, use [Campo de texto](/pt-br/smart/forms/inputs/).
- **Opções independentes.** Use [Caixa de seleção](/pt-br/smart/forms/checkbox/).

## Tarefas comuns

### Explicação ao lado do rótulo

`help` • [Referência](#atributos)

`help` acrescenta uma interrogação após o rótulo. Ela abre uma explicação ao ser acionada e não aumenta a altura do rótulo. O nome do botão inclui o assunto, como “Saiba mais sobre os observadores”. A dica `hint` fica sempre visível sob o campo.

:::example {id="smart-components/lookup/help" label="Botão de ajuda ao lado do rótulo"}
:::

### Um ou mais valores

`multiple`, `max-items` • [Referência](#atributos)

Sem `multiple`, o campo adota o valor escolhido e fecha a lista. O nome e o botão de limpar ficam visíveis. No exemplo, escolha uma pessoa responsável.

:::example {id="smart-components/lookup/single" label="Responsável"}
:::

Com `multiple`, as etiquetas seguem a ordem de seleção. A lista continua aberta como em [Exemplo](#exemplo). `max-items` limita a quantidade. Ao tentar ultrapassá-la, a pessoa vê uma mensagem sob a lista, por exemplo, “No máximo 3”.

### Busca fornecida pelo site

`provider`, `min-length`, `max-results`, `exclude` • por padrão `min-length="2"` • [referência](#atributos)

O site atende à busca pela função `provider`. No exemplo, digite “an” para encontrar mais de cinco pessoas e exibir “Mostrar mais”. Digite “zz” para não encontrar ninguém, “falha” para simular um erro com a opção de tentar novamente ou “sem rede” para simular indisponibilidade. `exclude` exclui Anna Petrova dos resultados para que ela não possa convidar a si mesma.

:::example {id="smart-components/lookup/provider" label="Busca no site" preview=sandbox log_console=true log_open=false}
:::

```js
const lookup = document.querySelector('sf-input-lookup[name="invitees"]');
lookup.provider = async (query, {cursor, limit, signal}) => {
  const response = await fetch(`/api/people?q=${encodeURIComponent(query)}&cursor=${cursor ?? ''}&limit=${limit}`, {signal});
  return response.json(); // {items, nextCursor} ou {status: 'unavailable'}
};
```

| Resposta `provider` | O que o homem vê |
| :--- | :--- |
| `{items}` | linhas encontradas; lista vazia — «Nada encontrado» |
| `{items, nextCursor}` | linhas e "Mostrar mais": o próximo chamado receberá `cursor` |
| `{status: 'unavailable'}` | linha neutra «Pesquisa indisponível» |
| erro | linha de erro e botão «Repetir» |

- Enquanto houver menos de `min-length` caracteres, a lista informa quantos faltam e não dispara a consulta.
- Após a pausa de `debounce` (120 ms), o campo chama `provider`. A chamada anterior é cancelada por `signal`, e respostas que cheguem atrasadas são descartadas.
- `max-results` define o número de linhas por consulta. Receber essa quantidade não garante outra página. `nextCursor` indica se ainda há resultados.
- `exclude` remove de cada resposta valores como a própria pessoa ou participantes já adicionados. O componente faz a filtragem.

Para uma lista pequena e fixa, informe as opções em `options`. O componente faz a busca sem `provider`, como nos demais exemplos desta página. `options` e `exclude` aceitam propriedades ou JSON em um elemento filho `<script type="application/json" data-sf-settings>`. `provider` só aceita uma propriedade.

### Itens recentes ao receber foco

`suggest` • [Referência](#atributos)

Com `suggest`, ao receber foco com o campo vazio o componente envia uma busca vazia. A aplicação pode devolver, por exemplo, escolhas recentes ou frequentes. Sem `suggest`, o campo informa quantas letras precisam ser digitadas.

Durante a busca, os resultados anteriores permanecem no lugar com menos destaque. Se a resposta levar mais de um segundo, aparece “Buscando…” com um indicador. A parte correspondente do nome e da descrição aparece com peso médio.

:::example {id="smart-components/lookup/suggest" label="Itens recentes ao receber foco" preview=sandbox log_console=true log_open=false}
:::

### Criação de um registro

`create` • [Referência](#atributos)

Com `create`, a última linha oferece “Criar…” quando não há correspondência exata entre os resultados ou itens selecionados. Acioná-la dispara `sf-input-lookup-create` com o texto digitado. A aplicação cria o registro e responde por `detail.respond()`, com o novo item, que será selecionado, ou com um erro, que aparece abaixo da lista. `create="email"` oferece a inclusão de um endereço apenas se o texto for um e-mail.

Digite “urgente” e escolha a linha de criação. Com apenas “u”, a aplicação recusa a etiqueta porque o nome tem menos de duas letras.

:::example {id="smart-components/lookup/create" label="Criação de etiquetas" preview=sandbox log="input change sf-input-lookup-create" log_console=true log_open=false}
:::

```js
tags.addEventListener('sf-input-lookup-create', (event) => {
  event.detail.respond(api.createTag(event.detail.text)); // {value, label} ou {error}
});
```

### No celular

Em telas abaixo de `lg`, a lista abre em um painel sobre a página, com a busca acima dos resultados. “Concluir” fecha o painel. Abra [Exemplo](#exemplo) e use o controle de largura do exemplo para testar o tamanho de celular.

## Aparência

### Estilo

`appearance` • padrão `bordered` • [referência](#atributos)

A aparência adapta o campo ao fundo, como em [Campo de texto](/pt-br/smart/forms/inputs/#estilo).

:::example {id="smart-components/lookup/appearance" label="Estilos"}
:::

### Tamanho

`size` • padrão `1` • [referência](#atributos)

Use o mesmo tamanho dos outros campos do formulário. O campo de busca tem a mesma altura de campos e botões do tamanho correspondente.

:::example {id="smart-components/lookup/sizes" label="Tamanhos"}
:::

## Estados

### Erro

`required`, `invalid`, `error-message` • [Referência](#atributos)

`required` impede o envio sem uma seleção. A mensagem de erro abaixo do campo orienta a escolha.

:::example {id="smart-components/lookup/state-error" label="Campo com erro"}
:::

### Somente leitura

`readonly` • [Referência](#atributos)

O valor selecionado continua visível e é enviado com o formulário. A busca e os botões de remoção ficam indisponíveis.

:::example {id="smart-components/lookup/state-readonly" label="Somente leitura"}
:::

### Desabilitado

`disabled` • [Referência](#atributos)

Um campo desabilitado não faz buscas, não permite alterações e fica fora do envio do formulário.

:::example {id="smart-components/lookup/state-disabled" label="Campo desabilitado"}
:::

## Uso por código

### Valor e eventos

`value` • [Referência da classe](#eventos)

- Na seleção única, o valor é `{value, label}` ou `null`.
- Na seleção múltipla (`multiple`), o valor é uma lista de `{value, label}` na ordem de escolha. Sem seleção, a lista fica vazia.
- Um item pode incluir `caption` como descrição e `avatar` (`{src}` ou `{initials}`). O componente guarda esses dados no item selecionado para mostrar a etiqueta sem outra consulta.
- O formulário envia somente os valores. Envia uma entrada para um valor único ou uma por valor na seleção múltipla. Os rótulos ficam fora do envio.

O campo usa o mesmo formato de valor que o campo de referência em [Cartão de propriedades](/pt-br/sets/view/properties/).

| Evento | Quando é disparado |
| :--- | :--- |
| `input`, em seguida `change` | O valor foi alterado pelo usuário: escolha, remoção da pala, `Backspace` em um campo de busca vazio |
| `sf-input-lookup-create` | O homem escolheu a linha «Criar «…»»; resposta — `detail.respond()` |

`detail` contém `{value, item, action}` e `action` pode ser `added`, `removed` ou `replaced`. Digitar uma busca não altera o valor selecionado. Atribuir o valor por código, redefinir o formulário ou restaurá-lo pelo navegador não dispara os eventos. Veja o registro abaixo de [Exemplo](#exemplo).

```js
const members = document.querySelector('sf-input-lookup[name="members"]');
members.addEventListener('change', (event) => {
  console.log(event.detail.action, event.detail.value);
});
```

## Acessibilidade

- O campo de busca é um `combobox` com `aria-expanded`, `aria-controls` e `aria-activedescendant`. A lista usa `listbox` e os resultados usam `option` com `aria-selected`.
- As setas percorrem os resultados. `Home` e `End` levam ao primeiro e ao último. `Enter` confirma a seleção. Pressionar `Escape` uma vez fecha a lista e uma segunda vez limpa a busca. Com o campo vazio, `Backspace` remove a última etiqueta.
- O campo ocupa uma posição na ordem de `Tab`. `←` e `→` percorrem as etiquetas. `Delete` e `Backspace` removem a etiqueta. O leitor de tela anuncia, por exemplo, “Anna Petrova, 1 de 3, Delete para remover”.
- A linha de status anuncia a busca, a falta de resultados, erros e o limite de seleção na próxima pausa (`role="status"`).
- Borda, altura e texto acompanham [Campo de texto](/pt-br/smart/forms/inputs/) do mesmo tamanho.

## Referência

### Atributos

| Atributo | Tipo | Padrão | Valores | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `size` | texto | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Tamanho da unidade do campo, como o sf-input (1/3, 1/2, 1, 2, 3): borda, margens e texto do mesmo tamanho; as placas ficam na linha do texto do campo, as imagens nas linhas anteriores. |
| `width` | texto | vazio | vazio, `short`, `medium`, `long` | Largura do campo de acordo com o valor para o qual foi criado: `short` — 20 caracteres de largura da escada (`--sf-field--width-short`; data, número, código), `medium` — 28 (nome, telefone), `long` — 44 (caminho, e-mail, endereço). O campo não é mais largo do que isso nem do que o contêiner abaixo dele; os caracteres seguem o tamanho da fonte, densidade e telefone (160 / 224 / 352 px com texto de 16, 140 / 196 / 308 em densidade compacta e no telefone). Vazio por padrão — toda a largura do contêiner. |
| `appearance` | texto | `bordered` | `bordered`, `filled` | Aparência do campo: com borda ou com preenchimento, os mesmos dois estilos de sf-input. |
| `label` | texto | vazio | — | Nome visível que identifica a busca e sua lista. Quando ausente, o nome vem de aria-label no elemento. |
| `placeholder` | texto | vazio | — | Exibe-se no campo de busca, enquanto este estiver vazio. |
| `hint` | texto | vazio | — | Linha abaixo do campo; ela descreve o campo de busca. |
| `help` | texto | vazio | — | Explicação do «?» (sf-help-mark, tipo C133) após o texto do rótulo (C153 (8)): nível abaixo do valor, como o rótulo; a linha do rótulo mantém a altura. O sinal é chamado conforme o tema («Mais detalhes: [rótulo]»). Vazio — o sinal não existe. |
| `name` | texto | vazio | — | Nome no formulário: uma gravação com valor selecionado ou uma gravação por cada multiple.. São enviados apenas os valores, as rótulos nunca. |
| `multiple` | booleano | não | — | Vários valores — avisos em ordem de seleção; após a seleção, a lista permanece aberta. Sem ele, a seleção torna-se valor e fecha a lista. |
| `chips` | texto | `wrap` | `wrap`, `row` | Somente para seleção múltipla. `wrap` distribui todas as etiquetas no número de linhas necessário, como em formulários. `row` mantém uma linha e resume as demais em “+N”, para filtros, tabelas e cartões (C58). Acionar “+N” ou levar o foco ao campo expande as etiquetas. Ao sair, elas voltam a ocupar uma linha. |
| `max-items` | número | `0` | — | Apenas quando `multiple`: quantas opções é possível selecionar no máximo. Uma escolha adicional é rejeitada com uma linha visível; 0 — sem limite. |
| `min-length` | número | `2` | — | Número mínimo de caracteres, com o qual é solicitado provider; menos — a lista exibe uma dica e não faz nenhuma solicitação. Por options, é buscado em qualquer comprimento. |
| `suggest` | booleano | não | — | Ao receber foco com o campo vazio, chama provider com '' e mostra a resposta, como escolhas recentes ou frequentes. min-length igual a 0 tem o mesmo efeito. Sem essas configurações, a busca por provider mostra a dica min-length ao receber foco sem texto. |
| `max-results` | número | `20` | — | Limite, com o qual é solicitado provider, e o maior número de linhas de uma resposta. |
| `debounce` | número | `120` | — | Quantos milissegundos o campo espera após o último clique de tecla, antes de pedir ao fornecedor. |
| `maxlength` | número | `0` | — | Quantos caracteres o campo de busca aceita no máximo; 0 — sem limite. |
| `create` | texto | vazio | — | Nomes provisórios. Oferece a criação do texto digitado. Sem valor ou com "item", acrescenta uma linha de criação quando a busca não coincide exatamente com um resultado ou item já selecionado. Com "email", oferece adicionar o endereço somente para um e-mail válido. Escolher essa linha dispara sf-input-lookup-create com o texto. A aplicação responde por detail.respond() com o item a selecionar ou uma mensagem de erro, anunciada na próxima pausa. Sem o atributo ou com "false", a opção de criação não aparece. |
| `required` | booleano | não | — | Impede o envio sem seleção (value-missing). |
| `disabled` | booleano | não | — | Não procura, não muda, não recebe foco e não é enviado com o formulário; atua da mesma forma o fieldset. desligado |
| `readonly` | booleano | não | — | O selecionado é exibido e enviado, mas não é alterado: sem busca e botões de exclusão. |
| `invalid` | booleano | não | — | A página controla o erro. O campo usa o estilo de erro e aria-invalid e mostra error-message abaixo. |
| `error-message` | texto | vazio | — | Exibe em vez da dica, enquanto o campo possui erro. |
| `aria-label` | texto | vazio | — | Nome do campo disponível sem legenda visível; ele nomeia o campo de busca e a lista. |
| `options` | lista | `[]` | — | Lista fixa completa no formato `[{value, label, caption?, avatar?, icon?}]`. O componente busca nessa lista sem chamar provider. Defina a propriedade ou use JSON na página (data-sf-settings). A parte correspondente do nome ou da descrição aparece com peso médio. |
| `exclude` | lista | `[]` | — | Valores que não são exibidos nem nas respostas nem no `options`, por exemplo, a própria pessoa ou os participantes atuais. Definidos por uma propriedade ou JSON na página. |
| `provider` | objeto | `null` | — | Busca assíncrona pela função (query, {cursor, limit, signal}). Retorna {items: [{value, label, caption?, avatar?: {src} \| {initials}, icon?, match?: {label?, caption?: [[start, end]]}}], nextCursor?, notice?} ou {status: 'unavailable'}. notice acrescenta uma mensagem abaixo dos resultados, por exemplo, “Mostrando 20 resultados. Refine a busca”. Exceções e promessas rejeitadas indicam erro. signal cancela a consulta anterior e respostas atrasadas são descartadas. Disponível apenas como propriedade. Se a aplicação retornar intervalos em match, o campo destaca o trecho correspondente do nome e da descrição. Para itens de options, o próprio campo calcula o destaque. |
| `value` | objeto | `null` | — | Seleção única: {value, label} ou null. Seleção múltipla: lista de {value, label} na ordem de escolha, ou [] sem seleção. O item escolhido guarda descrição e avatar. Atribuir valor por código ou em JSON pelo atributo value não dispara eventos. Para um único valor, o componente procura o item em options. |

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
| `search(query: string)` | booleano | Define e busca o termo imediatamente, sem a pausa da digitação, e abre a lista. Retorna false se o campo estiver desabilitado ou for somente leitura. |
| `retry()` | booleano | Repete a última chamada a provider com a mesma busca e cursor, como o botão “Tentar novamente”. Retorna false se não houver chamada a repetir. |
| `close()` | booleano | Fechar a lista e interrompe a busca em andamento; o pedido permanece. |

### Eventos

O próprio elemento dispara os eventos, que se propagam pelo DOM. Os verbos dos nomes seguem o [vocabulário comum](/pt-br/guide/smart-components/names/). Consulte os eventos comuns do elemento base em [Modelo do componente](/pt-br/guide/smart-components/model/#interface-básica).

| Evento | `detail` | Quando é disparado |
| :--- | :--- | :--- |
| `input` | `{ value: object, item: object, action: string }` | A seleção mudou ao escolher um item, remover uma etiqueta ou pressionar Backspace com a busca vazia. Ocorre antes de change com o mesmo detail. O input nativo da busca não sai do componente. |
| `change` | `{ value: object, item: object, action: string }` | A pessoa alterou a seleção. O evento ocorre uma vez por inclusão ou remoção, como em select. detail.value é o novo valor, detail.item o item selecionado ou removido e detail.action é added, removed ou replaced. Mudanças por código, redefinição do formulário e restauração pelo navegador não disparam o evento. Um item recém-criado inclui created: true junto de action. |
| `sf-input-lookup-create` | `{ text: string, kind: "item" \| "email", respond: string }` | A pessoa selecionou a opção de criação. detail.text contém o texto sem espaços nas pontas e detail.kind é item ou email. Responda por detail.respond (answer) diretamente ou com uma promessa. Um novo item {value, label, caption?, avatar?, icon?} é selecionado normalmente: input e change indicam action added ou replaced e created true. Para falha, envie {error: message}, Error ou uma mensagem. O campo anuncia o erro na próxima pausa, usando “Não foi possível criar” se não houver texto. Enquanto aguarda, impede nova criação pela mesma linha. |

### Sobre o componente

| | |
| :--- | :--- |
| Tag | `<sf-input-lookup>`, contrato `smart.input-lookup`, versão `1.19.0` |
| Distribuição | versão `ui-da57c86bfa12` do Framework |
| [Maturidade](/pt-br/guide/smart-components/quality/#prontidão-do-componente) | Experimental. O componente tem documentação e testes para seu cenário de uso. Ainda não foi validado em produtos e pode mudar nas próximas versões. |
| Antes de carregar o código | Enquanto o código carrega, um bloco reserva o espaço do componente. O servidor inclui `data-sf-skeleton="block"` na marcação. Consulte [Espaço reservado antes do carregamento](/pt-br/guide/smart-components/first-paint/#espaço-reservado-antes-do-carregamento-do-código). |
| Acessibilidade | Exposto como caixa de combinação. Forneça um rótulo ou `aria-label`. Digitar inicia a busca. `↓` abre a lista e avança, `↑` volta, `Home` e `End` vão ao primeiro e ao último item da lista aberta. `Enter` seleciona o resultado e, em seleção única, fecha a lista. `Esc` fecha a lista e um segundo `Esc` limpa a busca. `Backspace` em uma entrada vazia remove a última etiqueta. `Tab` percorre os botões de remoção e sai do campo. |
| Origem | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/input-lookup` |
| Regra das classes | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-input-lookup` |

## Veja também

- [Menu suspenso](/pt-br/smart/navigation/dropdown/) — lista constante curta sem busca.
- [Campo de texto](/pt-br/smart/forms/inputs/) — campo de entrada do mesmo tamanho e tipo.
