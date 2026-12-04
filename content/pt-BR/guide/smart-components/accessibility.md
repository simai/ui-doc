---
title: "Acessibilidade"
description: "Declare o papel, o nome acessível e as ações de teclado de um componente inteligente. Especifique os anúncios da composição para leitores de tela e as verificações no navegador de cada exemplo."
---

# Acessibilidade

O manifesto descreve a acessibilidade do componente de forma que testes automatizados possam verificá-la. Ele declara o papel, a origem do nome acessível, a função de cada tecla e o que deve ser anunciado pelo leitor de tela. Veja a seção `accessibility` de partes e composições e as verificações executadas no navegador.

## Seção `accessibility`

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## Identificar a origem do nome acessível

- `name.from` lista fontes de nome em ordem de prioridade, como uma configuração, uma fenda e `aria-label`. Cada exemplo deve fornecer uma fonte de nome.
- **O nome deve corresponder exatamente.**O nome acessível calculado é igual à primeira fonte não vazia no `from`, sem palavras adicionais.
- Coloque texto de ajuda, descrições e dicas na descrição acessível através do `aria-describedby`. Por exemplo, colocando uma descrição de switch. dentro do seu `<label>` faz com que um leitor de tela anuncie a descrição como parte do nome.

## Chaves e seus efeitos

O `accessibility.keys` mapeia cada chave para um dos efeitos suportados:

| Efeito | O que a chave faz |
|:---|:---|
| `reach` | Move o foco para o elemento para que o usuário possa alcançá-lo por teclado. |
| `toggle:<state>` | Comuta um estado, por exemplo `toggle:checked`. |
| `step:<±n or ±page>` | Muda o valor por um passo ou uma página. |
| `to:<min, max, first, or last>` | Move para o objetivo especificado. |
| `focus:<next, prev, first, or last>` | Move o foco para o item especificado. |
| `open`, `close` | Abre ou fecha o componente. |
| `commit`, `revert` | Commit ou reverte a entrada. |
| `select` | Seleciona um item. |
| `activate` | Ativa uma parte que age como um botão, como uma linha, carta, telha ou passo. |
| `remove` | Remove o último valor selecionado de um campo multivalor, por exemplo quando o usuário pressiona Backspace em um campo de pesquisa vazio. |

Se uma tecla estiver ativa apenas com certas configurações, declare a condição com o `when`:

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

O campo de nível superior `keyboard` também pode declarar atalhos para elementos específicos, incluindo o hospedeiro, `row`, `cell`, `header` e `panel`:

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

O nome `keyboard` permite que ambas as declarações coexistam em um manifesto de montagem, onde o `keys` já descreve dados de montagem.

Pelo menos um exemplo deve exercer cada chave declarada. Documentar uma chave que o componente não suporta é um erro.

## Anúncios da composição

- Uma assembléia declara seu papel e nome acessível como qualquer outro componente.
- O `accessibility.announces` lista os valores que a montagem anuncia, por exemplo o `{"total": "polite"}`. A montagem renderiza uma região ao vivo e atualiza o seu texto quando um valor listado muda.

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```

- Use mensagens localizadas para estados como `loading` e `ready`. Por exemplo, o leitor de tela pode anunciar “Carregando a lista” ou “25 registros encontrados”.
- Uma montagem que torna um título toma o seu nível a partir do `heading-level`. Sem essa opção, ele renderiza uma rótulo de grupo. O exemplo seguinte usa o `sf-record-list` como uma rótulo ilustrativa. A distribuição não inclui-a.

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## Verificações no navegador

Para cada exemplo, as verificações verificam que:

- A árvore de acessibilidade expõe o papel e nome esperados, e o nome coincide exatamente com a sua fonte.
- Pressionando cada tecla no `accessibility.keys` produz o efeito declarado.
- O elemento focado ou uma das suas partes mostra um anel de foco visível.
- Cada alteração de valor aparece na árvore de acessibilidade (`checked`, `expanded`, `valuenow` ou `selected`) ou na região viva.
- o axe-core não relata violações classificadas `serious` ou superiores. As regras de nível de página, como `heading-order`, `region` e `landmark-*`, correm contra toda a página de exemplo.

As verificações também verificam que o manifesto declara efeitos colaterais e especifica uma versão.

## Veja também

- O [Idioma](/pt-br/guide/smart-components/language/) explica de onde vêm as mensagens do leitor de tela.
- O [Janelas e painéis](/pt-br/guide/smart-components/layers/) cobre o foco em camadas.
- O [Verificações](/pt-br/guide/smart-components/quality/) descreve o conjunto completo de verificações de componentes.
