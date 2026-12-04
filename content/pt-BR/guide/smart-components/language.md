---
title: "Idioma"
description: "Use arquivos de idioma para rótulos, textos em tempo de execução, códigos de mensagens e listas fixas. Veja como o Framework seleciona o idioma, aplica alterações, resolve traduções ausentes e trata o plural."
---

# Idioma

O componente distribui os textos que aparecem na interface em arquivos `lang/<language>.json`. O manifesto contém os nomes técnicos. Veja como definir arquivos de idioma, mensagens selecionadas por código e rótulos de listas fixas, além da escolha do idioma, das traduções alternativas e das formas de plural.

## Arquivo de idioma

```json
{
  "title": "Lista de registros",
  "settings": {"collection": "Seção"},
  "values": {"selected": "Selecionados", "total": "Registros"},
  "events": {"open": {"label": "Registro aberto", "carries": {"id": "ID do registro"}}},
  "actions": {"refresh": {"label": "Atualizar"}, "delete": {"label": "Excluir registro", "with": {"ids": "IDs dos registros"}}},
  "keys": {"chosen": "Registro selecionado"},
  "roles": {
    "search": {"title": "Pesquisar", "settings": {"label": "Buscar um registro"}},
    "confirm": {"title": "Confirmação", "words": {
      "delete": {"one": "Excluir {n} registro?", "other": "Excluir {n} registros?"}}},
    "toast": {"words": {"delete-failed": "Falha ao excluir"}}
  },
  "rules": {"r-open": "Abrir registro"},
  "runtime": {
    "decrement": "Diminuir valor",
    "inherited": "herdado",
    "close": "Fechar",
    "total": {"one": "{n} registro", "other": "{n} registros"}
  }
}
```

| Seção | O que ele rótulo |
|:---|:---|
| `title` | O próprio componente |
| `settings`, `values`, `events`, `actions` | Membros da interface exibidos no Estúdio, a documentação e o registro |
| `keys` | Chaves de montagem propriedade do `logic` |
| `roles` | Títulos de papel, rótulos de configuração fixadas no `roles.<role>.settings.<setting>`, mensagens de regra no `roles.<role>.words.<code>`, e rótulos de lista fixadas no `roles.<role>.items.<value>` e `roles.<role>.columns.<key>` |
| `rules` | Cada regra, pelo seu `id` |
| `runtime` | Texto das exibições do componente na página |

- Marque os campos de carga útil do evento e os parâmetros de ação com termos do glossário compartilhado. O Studio combina um parâmetro com um campo de carga útil com o mesmo termo e marca-o como corresponde.
- A validação relata rótulos que faltam.
- Os nomes introduzidos no Estúdio vão para o arquivo de idioma do conjunto. Os títulos de papel e as rótulos de configuração fixas vão para `roles`. Os nomes das regras vão para `rules`.
- Para um verbo específico do componente (`"own-verb": true`), armazenar a sua rótulo no `events.<name>.label` no arquivo de idioma.

## Textos do componente em tempo de execução

Armazene strings tais como. Valor de diminuição,. Herdado, e. Fermar sob o `runtime`.

- A compilação registra as strings com o `SF.language`.
- Uma configuração pode usar uma string de execução como padrão, por exemplo `"default-from": "runtime.decrement"`.
- Uma configuração pode seguir a língua da página com o `"from-page": "lang"`. Use formatação específica de local para exibir números. Os valores do formulário enviado sempre usam um formato independente de local.

## Mensagens selecionadas por códigos de regra

Uma regra passa um código e uma contagem para uma parte. O arquivo de idioma do conjunto fornece a mensagem para esse código. Veja o [Regras](/pt-br/guide/smart-components/rules/#as-regras-transmitem-códigos).

- Um item do papel `words.<code>` pode conter uma única string ou formulários plurales com o `{n}` como marcador de número. As categorias vêm do `Intl.PluralRules`: `zero`, `one`, `two`, `few`, `many`, e `other`. Inclua o `other`. Cada formulário, exceto o `zero`, deve conter o `{n}`.
- Quando uma parte recebe `code` e `count`, ele procura o `roles.<role>.words.<code>` em seu arquivo de linguagem do conjunto e seleciona o formulário plural para a contagem no idioma do elemento.
- Use um identificador técnico no caso do kebab para o código. Para um código desconhecido, a parte recai sobre o host Ìs `message`, em seguida, para o seu próprio texto, e registra um aviso.
- O Check 12 requer uma tradução em cada arquivo de idioma enviado para cada código fornecido como constante em uma regra, como `{"value": "delete-failed"}`. O host possui códigos lidos a partir da sua resposta, como `{"from": "reason"}` em um evento `failed` ou `{"outcome": "reason"}` em um ramo de reposição. Forneça mensagens pelas razões que a montagem espera.

No ambiente de teste da tela de administrador, as regras passaram três códigos com formulários plurales para a janela de confirmação, cinco códigos para uma notificação na página e um para um brinde.

## Rótulos para listas fixas

Um papel pode fornecer uma lista fixa de opções, abas, itens do grupo de botão ou colunas da tabela. Mantenha os valores que as regras comparam e o hospedeiro armazena no manifesto. Coloque as suas rótulos de exibição no arquivo de idioma.

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

```json
"roles": {
  "status": {"title": "Status", "items": {"open": "Aberto", "won": "Ganho", "lost": "Perdido"}},
  "table":  {"title": "Negócios", "columns": {"title": "Negócio", "amount": "Valor"}}
}
```

- No manifesto, uma entrada de lista contém o seu valor de identificação e campos técnicos. As entradas em `items` e `options` usam `value` ou `id` se as entradas da parte não tiverem `value`, como no `sf-tabs`. As colunas usam `key`. Verifique 12 rejeitou entradas fixas contendo texto de exibição em `label`, `text`, `title`, `hint`, `placeholder` ou `description`. Também rejeita strings de texto simples usados como entradas.
- Armazene as rótulos em `roles.<role>.items.<value>` e `roles.<role>.columns.<key>`. Cada rótulo deve se referir a uma entrada fixa nesse papel, e cada entrada deve ter uma rótulo em cada arquivo de idioma enviado.
- A parte recebe a lista com rótulos no idioma do elemento. Seu formato de entrada determina se a rótulo aparece em `label` ou `text`.
- Uma lista ligada a uma chave de dados vem do hospedeiro, juntamente com suas rótulos. Essas rótulos estão fora do arquivo de idioma do componente.

## Prioridade dos idiomas

A decisão do projeto de 26 de outubro de 2026 dá **a língua de uma região de página precedência sobre a língua em toda a página**. A ordem de busca é:

1. Texto fornecido diretamente ao elemento através de um atributo ou configuração.
2. O `[lang]` mais próximo abaixo do `<html>`.
3. O idioma selecionado com `SF.language.use(<language>)`, que também define o `<html lang>`.
4. `<html lang>`.
5. `en`.

As variantes regionais resolvem para a língua de base, por exemplo `ru-RU` para `ru`.

```html
<html lang="ru">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- uses Russian -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- uses English,
                                                      even after SF.language.use('ru') -->
    </section>
  </body>
</html>
```

## Mudar o idioma durante a execução

O SIMAI Framework usa um observador para ver os atributos do `lang` ao longo do documento. Quando um atributo muda, o Framework remarca os elementos abaixo dele. Os componentes seguem as alterações do `[lang]` sem uma recarga de página ou uma chamada para o `SF.language.use`.

## Traduções ausentes

Quando uma tradução está faltando no tempo de execução, o componente tenta o inglês, então a sua língua fonte, e finalmente mostra a tecla. Os dois últimos retalhos registram um aviso. Uma tecla não conta como texto orientado para o usuário.

## Formas de plural

Uma entrada `runtime` que aceita uma contagem é um objeto de formulários plurales. O `Intl.PluralRules` seleciona a categoria para o idioma do elemento. Para o arquivo em inglês mostrado acima, as strings resultantes são:

| Contar | Categoria | Mostrar texto |
|:---|:---|:---|
| 1 | `one` | 1 registro |
| 3 | `other` | 3 registros |
| 25 | `other` | 25 registros |
| 1.5 | `other` | Registros de 1.5 |

## Distribuir textos junto ao componente

- A compilação envia cada componente aos arquivos `lang/<language>.json` e os usa para registrar strings para o conjunto. Cada string pertence a um componente.
- A compilação gera marcação estática para cada idioma enviado em `static/<template>/<example>.<language>.html`.
- No momento da compilação, cada arquivo de idioma é verificado para rótulos para toda a interface e todas as chaves pertencentes ao `logic`, todas as strings do `runtime` da língua fonte, uma mensagem para cada código constante em uma regra, e uma rótulo para cada entrada de lista fixa.

## Veja também

- O [Acessibilidade](/pt-br/guide/smart-components/accessibility/) cobre as strings anunciadas pelos leitores de tela.
- O [Janelas e painéis](/pt-br/guide/smart-components/layers/) explica o manejo de linguagem para uma camada renderizada através de um portal.
- [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/) contém o glossário dos termos de dados.
