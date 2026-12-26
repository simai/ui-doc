---
title: "Ciclo de vida das alterações"
description: "Saiba como o framework descontinua nomes públicos, agenda a remoção e registra as alterações que os projetos precisam fazer."
---

# Ciclo de vida das alterações

Quando muda o nome público de um atributo, valor, evento, classe, token, utilitário, opção, propriedade ou componente, o framework registra o substituto e anuncia a data de remoção. O nome anterior continua funcionando durante um período de compatibilidade. Veja como aplicar as mudanças em [Como atualizar o projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto).

O repositório `ui-source` define as regras do ciclo de vida em `contracts/lifecycle-policy.json` e na norma `simai.change-lifecycle`.

## Remoção programada

Todo nome descontinuado tem uma **data de remoção no calendário**. O framework a anuncia ao descontinuar o nome. Assim, o projeto sabe quando adotar o nome canônico, independentemente da numeração das versões.

## Duas etapas

1. **Compatibilidade** (`compat`). O nome descontinuado funciona como um alias. O registro de alterações indica o substituto e a data de remoção. Os exemplos da documentação usam o nome canônico. A referência de cada componente lista os nomes anteriores em uma tabela. Ao ler um alias em uma página em execução, o componente registra seu uso em `SF.deprecations`. Os avisos no console ficam desativados por padrão. Veja [Como encontrar nomes descontinuados em uma página](#como-encontrar-nomes-descontinuados-em-uma-página).
2. **Remoção** (`removed`). O código que reconhecia o nome antigo sai da distribuição. O componente deixa de lê-lo e de registrá-lo em `SF.deprecations`. A entrada no registro de alterações é preservada para permitir a atualização de projetos fixados em qualquer versão anterior.

## Calendário de remoções

**A limpeza ocorre no primeiro dia de cada mês.**

- O nome é removido na **primeira limpeza que ocorrer pelo menos 30 dias após a descontinuação**.
- Cada entrada pode receber **uma prorrogação de até 30 dias**. Antes do prazo, identifique o produto que ainda depende do nome e indique quando ele será migrado.
- **Sete dias antes da limpeza**, as verificações do framework emitem avisos sobre entradas próximas da remoção. Esses avisos não fazem as verificações falharem.

Por exemplo, 30 dias após 9 de outubro é 8 de novembro. A limpeza seguinte é em **1º de dezembro**. Um nome descontinuado em 30 de setembro é removido em 1º de novembro.

Uma entrada cujo prazo de compatibilidade já venceu impede a publicação de uma versão. Assim a distribuição respeita as datas anunciadas.

## Registro de alterações

O **registro de alterações** é o arquivo `contracts/changes/journal.json`, legível por máquina, no [repositório público `simai/ui-source`](https://github.com/simai/ui-source). Ele usa o formato `simai.change-journal`. Tanto o registro quanto a [ferramenta `sf-upgrade`](/pt-br/guide/connection/updating/#a-ferramenta-sf-upgrade) ficam em `ui-source`. A distribuição `ui` não inclui o registro. Esse arquivo, que só recebe novas entradas, é a lista completa das mudanças que exigem ajustes no projeto.

O objeto JSON tem três campos: o nome do formato, uma referência à política de ciclo de vida e a lista de entradas:

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

Os scripts leem as entradas em `records`. Cada entrada contém os seguintes dados:

| Campo | Significado |
|:---|:---|
| `id`, `summary`, `recorded_on` | O que mudou, por quê e quando a alteração foi registrada |
| `kind` | Parte afetada da API: `attribute`, `value`, `event`, `class`, `token`, `utility`, `option`, `property`, `component`, `behaviour`, `format` (nome de formato de dados) ou `global` (nome em `window.SF`) |
| `items` | Cada nome anterior (`from`), seu substituto (`to`) e o `component` afetado. Sem `component`, a entrada vale para todos os componentes. |
| `deprecated_on`, `remove_after` | Datas de descontinuação e remoção. A entrada se aplica a todas as versões cujo registro de origem já a contém. Identifique esse registro pelo campo `build_inputs.source.commit` do registro de versão. |
| `stage` | `compat` ou `removed` |
| `rewrite` | Substituição automática como `rename-attribute`, `rename-value`, `rename-event`, `rename-class` ou `replace-component`. Use `manual` quando forem necessários ajustes manuais e `none` quando não houver nada a substituir. |
| `examples`, `manual` | Exemplo antes e depois e instruções para ajustes manuais |
| `extended_to`, `extension_reason` | Novo prazo e motivo da prorrogação, quando aplicável |
| `removed_on`, `removed_in_pair` | Data e versão em que o nome foi removido |

Esta entrada abreviada inclui um componente em `items`:

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

Consulte `rewrite` para saber se a mudança pode ser automatizada, `remove_after` para conhecer o prazo e `examples` para ver o código esperado. Veja o [exemplo de aplicação de uma entrada](/pt-br/guide/connection/updating/#exemplo-aplicar-uma-entrada-do-registro-de-alterações).

Consulte o próprio registro para obter a lista atual de entradas. Ela muda a cada mês.

## Como encontrar nomes descontinuados em uma página

Os componentes inteligentes registram os atributos e valores descontinuados que leem por meio de aliases. Consulte a lista no navegador:

```js
SF.deprecations.list();
```

Cada linha informa o componente, o tipo de nome (atributo ou valor), o nome anterior, o substituto canônico e o número de ocorrências. Para ativar os avisos no console, adicione este atributo ao elemento raiz:

```html
<html data-sf-deprecations="warn">
```

Outra opção é definir `SF.deprecations.warn = true`.

A lista tem o seguinte alcance:

- `SF.deprecations` está disponível assim que `core.js` é executado, mesmo em páginas sem componentes inteligentes. As entradas aparecem quando os componentes leem nomes antigos.
- A lista abrange os atributos e valores de atributos interpretados pelos componentes inteligentes.
- Só aparecem nomes lidos como aliases. Alguns componentes tratam os nomes antigos diretamente, sem registrá-los, mesmo com `data-sf-deprecations="warn"`. Um exemplo é o valor de estado passado por `scheme` em `sf-badge`. Na referência do componente, a coluna de estado da tabela de nomes anteriores indica os aliases registrados. Para fazer uma busca completa, execute `sf-upgrade` mesmo que a lista esteja vazia.
- Use [`sf-upgrade`](/pt-br/guide/connection/updating/#a-ferramenta-sf-upgrade) para localizar classes, utilitários, tokens e nomes de eventos descontinuados no código-fonte do projeto. Por exemplo, a entrada `token-heading-font-unused` remove do Core, após 1º de dezembro de 2026, as variáveis sem uso `--sf-heading--font-family`, `--sf-heading--font-weight` e `--sf-heading--font-style`. Para títulos (`h1`–`h6` e `sf-h-1` a `sf-h-6`), use `--sf-heading--family` e `--sf-heading--weight`. Para títulos grandes `sf-display-*`, use `--sf-display--family` e `--sf-display--weight` ou aplique ao título uma classe do projeto. Transfira os valores para essas variáveis e remova as anteriores do tema. Veja [Todas as variáveis](/pt-br/guide/colour/all-tokens/).
