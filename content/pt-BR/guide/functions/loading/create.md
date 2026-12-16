---
title: "Criar um elemento"
description: "Crie um elemento de componente pelo nome com SF.create ou SF.createAsync. Forneça atributos, manipuladores de eventos e conteúdo filho."
---

# Criar um elemento

Use o `SF.create` quando um script precisa construir um elemento, como um botão numa linha de tabela ou um campo numa janela. Em uma chamada, você pode fornecer um nome de rótulo curta, atributos, gestores de eventos e filhos. O `SF.createAsync` também carrega o código do componente e aguarda a definição da rótulo.

## Como usar

```js
const button = SF.create('button', {
  text: 'Salvar',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: 'Novo'});
list.append(tag);
```

| Parâmetro | Comportamento |
|:---|:---|
| `name` | Um nome de framework curto (`button` para `sf-button`) ou uma rótulo de pacotes completa. Um nome antigo para uma tag renomeada cria um elemento com o seu nome atual. Um nome vazio levanta o `SF.create(name, params): name is required`. |
| Chaves `params` | Cada chave fornece um atributo. O `appearanceKind` torna-se `appearance-kind`, e o `className` torna-se `class`. Um valor do `true` define um atributo vazio. Os valores do `false`, `null` ou `undefined` omitem-o. Os arrays são unidos com espaços. Um objeto `style` torna-se uma cadeia de estilo inline. |
| `onName` com uma função | Registo um gerenciador de eventos. Por exemplo, o `onClick` ouve para o `click`, e o `onSfTabsChange` ouve para o `sf-tabs-change`. |
| `attrs`, `attributes` | Forneça os mesmos atributos em um objeto separado. |
| `dataset` | Define atributos `data-*`. Por exemplo, `{rowId: 7}` defina `data-row-id="7"`. |
| `children` | Nodos e strings a inserir dentro do elemento. Arrays de nido são aplanados. |
| `html`, `textContent` | Conteúdo de cadeias, interpretado como marcador para `html` ou como texto simples para `textContent`. |

O `SF.create` retorna o elemento imediatamente. O `SF.createAsync` retorna uma promessa que se resolve ao elemento uma vez que a sua rótulo é definida. O seu script insere o elemento na página.

## Disponibilidade

`SF.create` e `SF.createAsync` estão disponíveis após `sf-loader-init`. Espere pelo Loader com [`await SF.ready`](/pt-br/guide/functions/loading/ready/).

## Exemplo

O botão cria um campo de quantidade através do `SF.createAsync` e o anexa a uma linha. O log mostra a rótulo e se foi definida no momento da inserção.

:::example {id="guide/functions/create" label="Criar um elemento" preview=sandbox log_console=true}
:::

## Casos especiais

- O `SF.create` cria o elemento sem carregar código. Uma nova rótulo componente permanece indefinida até que o Loader o descubra. Use o `SF.createAsync` se precisar de um elemento definido imediatamente.
- Atributos contêm strings. Atribuir um objeto ou array de dados a uma propriedade de elemento após a criação.
- `html` insere marcação como fornecida. Sanifique o conteúdo de uma fonte externa primeiro com o [`SF.sanitizeHtml`](/pt-br/guide/functions/text/sanitize-html/).

## Veja também

- O [Aguardar um elemento](/pt-br/guide/functions/loading/when-defined/) espera por uma rótulo já na marcação.
- O [Carregamento sob demanda](/pt-br/guide/functions/loading/loader/) carrega o código sem criar um elemento.
