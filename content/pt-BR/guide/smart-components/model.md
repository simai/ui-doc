---
title: "Modelo de componentes"
description: "Conheça a terminologia do padrão, as quatro partes da interface, os verbos e tipos, valores padrão e controlados, resultados e cancelamentos de ações, efeitos colaterais e versões da interface."
---

# Modelo de componentes

A página, a composição que contém o componente e o Studio interagem com ele pela mesma interface. Uma parte e uma composição expõem o mesmo tipo de interface.

## Termos

| Termo | Marca estúdio | Significado |
|:---|:---|:---|
| Componente | Componente | Uma tag `sf-…` com uma interface, marcação, comportamento, aparência, exemplos e strings localizados |
| Parte | Parte | Um componente sem partes próprias |
| Montagem | Montagem | Um componente construído a partir de peças, com um ônibus separado para cada instância |
| Parte de montagem | Parte | Um componente atribuído a um papel em uma montagem |
| Papel | — | Uma posição nomeada em uma montagem que define o que a sua parte deve ser capaz de fazer |
| Interface | Interface | As configurações, valores, eventos e ações do componente |
| Configuração | Configuração | Um entrada fornecido através de um atributo ou propriedade |
| Valor | Valor | Indicar o componente detém e expõe, como `checked` ou `selected` |
| Evento | Evento | Algo que o componente reporta, como `open` ou `saved` |
| Ação | Ação | Uma operação que o componente executa sob pedido, como `refresh` ou `open {id}` |
| Ônibus | Ônibus | Os dados e regras pertencentes a uma instância de montagem |
| Chave de dados | Dados | Um valor nomeado no ônibus com um tipo e um dono |
| Ligação | Ligação | Uma conexão entre uma configuração ou valor da parte e uma chave de dados |
| Conector | Conector | Uma conexão oferecida pela própria peça |
| Regra | Regra | Passos a executar quando um evento ocorre e uma condição permanece |
| Virar | Virar | Um evento e todas as regras que ele ativa |
| Modelo | Modelo | Um arquivo de marcação. Um componente pode ter vários modelos. |
| Layout | Layout | Um modelo de montagem que posiciona as suas peças |
| Manifesto | Descrição | O contrato de componentes líquíveis por máquina em `component.json` |
| Exemplo | Exemplo | Um conjunto de configurações nomeada e um resultado esperado |
| Chave derivada | — | Uma chave calculada a partir de outras chaves, sem gravador |
| Escopo da instância | — | Tudo começou por uma instância, com uma vida limitada por essa instância |
| Impressão digital do contrato | — | Um hash da interface do componente, comparado no tempo de carga |
| Pacote | — | Componentes liberados juntos sob um prefixo compartilhado |

## As quatro partes da interface

| Parte | Direção | Finalidade | No elemento |
|:---|:---|:---|:---|
| `settings` | Em | Valores fornecidos de fora | Atributos e propriedades |
| `values` | Fora | Indicar o componente detém e expõe | Propriedades somente de leitura e o evento `change` |
| `events` | Fora | Ocorre os relatórios do componente | Eventos do DOM declarados como verbos no manifesto |
| `actions` | Em | Operações realizadas a pedido | Métodos gerados que as regras de montagem podem chamar |

Por exemplo, a interface `sf-switch` inclui:

| Parte | O que o interruptor fornece |
|:---|:---|
| Configurações | `size`, `label`, `description`, `help`, `disabled`, `name`, `value` |
| Valores | `checked` e `effective-checked`, o estado que o usuário vê após a herança ser resolvida |
| Eventos | `change` |
| Ações | Nenhuma ação específica do componente. O código externo pode escrever o `checked` como uma configuração. |
| Família, nome, teclado e variável CSS | `family: switch`. O nome acessível vem do `label` ou `aria-label`. `Space` comuta o `checked`. A variável CSS é o `--sf-switch-checked-background-color`. |

- Passe as configurações `list` e `object` apenas como propriedades. Outras configurações têm um atributo e uma propriedade camelCase correspondente.
- Um valor editável pelo usuário, como `checked` ou `value`, também pode ser escrito de fora como uma configuração do mesmo nome. Declare-o uma vez no `values`.
- **Declare eventos como verbos**, como `open`, `saved` ou `change`. A compilação deriva o nome DOM `<tag>-<verb>`. Veja [Nomes de eventos](/pt-br/guide/smart-components/page/#nomes-de-eventos).
- Uma montagem (`"kind": "assembly"`) adiciona `keys`, `roles`, `layouts` e `rules`. Veja [Composições de componentes](/pt-br/guide/smart-components/assemblies/).

## Interface básica

Cada elemento compartilha uma interface base. O padrão declara uma vez, para que os manifestos de componentes possam omitê-la:

| Parte | Nomes |
|:---|:---|
| Configurações | O `template` seleciona o modelo de renderização. Outras configurações são `root-class` e `root-style`. |
| Ações | `focus`, `blur`, `connect-port {port}` (também conhecido como `setHostPort`) |
| Valores | O `shown` indica que o elemento está visível num contêiner aberto. O `started` indica que a montagem o iniciou. |
| Eventos | `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error` |

A interface base possui eventos de renderização do ciclo de vida. Um componente não os duplica com nomes como `modal:ready` ou `modal:update`. Os nomes dos componentes devem ser distintos dos nomes da interface base para evitar colisões com ações geradas.

## Tipos

| Tipo | O que ele armazena |
|:---|:---|
| `string` | Uma cadeia |
| `enum` | Um dos `values` declarados |
| `boolean` | Verdadeiro ou falso |
| `number` | Um número. Pode declarar `"integer": true`, `min`, `max` e `step`. |
| `list` | Uma lista. Pode descrever os campos de registro com `"of": {"<field>": "<type>"}`. |
| `object` | Um objeto |
| `state` | Um dos [sete estados de dados](/pt-br/guide/smart-components/data/) |
| `id` | Uma string ou inteiro. Comparado como uma string e retornado no seu tipo original. |
| `icon` | Um nome de ícone assinalado contra a fonte do ícone |
| `date` | Uma cadeia de datas ISO 8601 |

Duas bandeiras se aplicam a qualquer tipo:

- `"optional": true` trata **unset** como um estado distinto, diferente de uma string vazia ou `false`. Um atributo Booleano tem três formas: ausente, presente ou explicitamente definidas para `"false"`.
- O `"nullable": true` permite que o `null`, por exemplo, represente um número ausente ou um limite não limitado.

Um campo de carga útil do evento ou um parâmetro de ação também pode usar o `enum` com uma lista de `values`.

## Valores padrão, atuais e efetivos

Um valor editável pelo usuário tem dois estados:

- O **predefinido** vem de um atributo. Restaurar o formulário restaura-o.
- O **valor atual** é uma propriedade.

O manifesto declara o `"default-from": "<attribute>"`. O atributo reflete o valor atual somente quando o `"reflect": true` está definido.

Quando um valor opcional é desativado, o estado mostrado pode diferir do estado armazenado. O componente então declara um valor `effective-<name>` para o estado mostrado. Por exemplo, o `effective-checked` em um interruptor expõe a posição herdada até que o seu próprio valor esteja definido.

## Valores controlados

Um valor pode declarar o `"controlled": true`. Quando um usuário tenta alterá-lo, o componente envia uma solicitação do `change` com o valor desejado. Ele mostra o novo valor apenas após a configuração ser escrita de volta. A classificação da tabela funciona assim: o usuário clica num cabeçalho de coluna e o hospedeiro muda a ordem de ordenação.

## Ações e resultados

- Passe os parâmetros `with` em **um objeto**, na sua ordem declarada. Eles também podem ser passados posicionalmente.
- Uma ação retorna um **outcome**: `applied` ou `refused {reason}`. Uma ação que espera pelo host retorna a resposta do host: `applied`, `conflict`, `refused` ou `unavailable`. O método gerado retorna o resultado. A interface não suporta a encadeamento do método.
- Uma ação pode declarar o `"emits": "<event>"`. Em seguida, representa um equivalente programático de um pedido do usuário e envia o evento exatamente uma vez.
- A página lê valores através de propriedades. Os métodos de leitura como `getModalRoot`, `getSlotHtml` e `getInputElement` estão fora da interface.
- Para um valor que pode ser escrito como uma configuração, omite a ação `set-<name>`. O componente gera-o se uma regra precisar dele.
- **O resultado `cancelled`.** Uma ação pendente pode devolver o `cancelled` se o usuário parar, uma execução mais recente o substitui ou a sua instância é removida da página. Cancelamento pula o ramo de retenção porque o usuário ou página terminou a operação.
- Uma ação pode declarar como as chamadas sobrepostas são tratadas com `concurrency`, `timeout` e `retry`. As regras usam os mesmos campos. Veja o [Execuções simultâneas](/pt-br/guide/smart-components/rules/#execuções-simultâneas).

```json
"actions": {"refresh": {"concurrency": "latest", "timeout": 10000, "retry": {"times": 2, "delay": 500}}}
```

```js
const outcome = await document.querySelector('#orders').refresh();
if (outcome.answer !== 'applied') {
  console.warn(outcome.reason);
}
```

## Efeitos colaterais

Em `side-effects`, declare todos os efeitos que o componente tem fora do seu próprio elemento, por exemplo `"side-effects": ["locks-page", "portal"]`.

| Efeito | Significado |
|:---|:---|
| `locks-page` | Impediu que a página role |
| `portal` | Move conteúdo renderizado até o final do `body` |
| `network` | Faz suas próprias solicitações de rede |

A validação rejeita efeitos não declarados. Um componente sem `network` recebe conteúdo através de uma parte fonte ou da porta hospedeira.

## Versão da interface

O campo `version` necessário usa a versão semântica para a interface do componente, independentemente da versão SIMAI Framework. O nome da rótulo permanece o mesmo em todas as versões.

| Mudança de interface | Impacto da versão |
|:---|:---|
| Remover, alterar ou renomear uma configuração, valor, evento, campo de carga útil, ação ou parâmetro | Versão principal |
| Adicionar um membro | Versão menor |
| Mudar os valores de strings, exemplos ou valores padrão localizados | Excluído da impressão digital da interface |

A compilação calcula a impressão digital da interface e a compara com a versão anterior. Veja o [Impressão digital do contrato](/pt-br/guide/smart-components/folder/#impressão-digital-do-contrato).

## Veja também

- O [Na página](/pt-br/guide/smart-components/page/) mostra a interface em HTML e JavaScript.
- O [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/) mostra onde declarar a interface.
- O [Comparação com o modelo anterior](/pt-br/guide/smart-components/comparison/) mapeia as propriedades e métodos de componentes anteriores para a interface atual.
