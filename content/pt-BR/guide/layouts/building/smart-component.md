---
title: "Componentes inteligentes no layout"
description: "Os componentes inteligentes podem ser usados como tipos de nó em um layout por meio de um contrato declarativo."
---

# Componentes inteligentes no layout

Este capítulo mostra como um componente inteligente se torna um nó do layout e qual HTML ele gera na renderização.

## Componentes inteligentes e compostos no layout

Os componentes inteligentes entram no layout como tipos de nó por meio de um contrato declarativo. Este capítulo explica como isso funciona. Para consultar o comportamento dos componentes, seus eventos, estados e portas do host, veja [Montagens](/pt-br/guide/smart-components/assemblies/) e [Dados do servidor](/pt-br/guide/smart-components/data/).

A presença de um componente na referência não garante que ele possa ser inserido em um slot. Para isso, ele precisa de um contrato declarativo publicado e validado.

## Contrato declarativo

Para que um componente inteligente possa ser inserido em um layout, ele precisa **publicar um contrato declarativo**. Seu manifesto deve conter a seção `composition.declarative`, que informa o nome do tipo, as configurações permitidas, os slots, o renderizador e os recursos. O Framework cria o manifesto do tipo de composição a partir dessa seção com `compositionTypeFromSmartManifest`.

São obrigatórios `standard`, `type`, `mode`, `profiles`, `props`, `slots`, `renderer` e `assets`. São opcionais `presentation`, `data`, `events`, `persistence` e `host_port` (ponto de integração com o aplicativo, descrito em [Portas e conjuntos de verificações](/pt-br/guide/standards/ports/)).

Siga as regras do contrato:

- `props` só aceita configurações listadas em `composition.declarative.props`. Cada uma deve estar declarada em `inputs` no manifesto do componente. Qualquer outra configuração, mesmo que o componente aceite o atributo no HTML, é rejeitada com `schema_additional_property`;
- o valor deve ter o mesmo tipo do atributo no manifesto. Para strings, escreva, por exemplo, `"size": "1"` (o número `1` é rejeitado com `schema_enum`). Para valores booleanos, use `true` ou `false`;
- os dados fornecidos pelo aplicativo, como as linhas e colunas de uma tabela, são definidos nos contratos de dados do próprio componente, e não nos atributos;
- os eventos são listados explicitamente e vêm de `events` no manifesto.

Na distribuição do Framework, o botão (`smart.button`) publica um contrato declarativo. Os componentes de um pacote de produto publicam os contratos nos respectivos manifestos. Por exemplo, a tabela do pacote `pro` usa o tipo `smart.data-view` e os dados `columns` e `rows`. Para saber quais contratos estão disponíveis, consulte `composition.declarative` nos manifestos (`distr/smart/<pasta>/smart.manifest.json` na distribuição `ui` e `src/smart/<pasta>/smart.manifest.json` no pacote).

No documento, o nó `smart.button` aceita `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle` e `aria-label`. Os valores são os mesmos dos atributos do botão (consulte [Botões](/pt-br/smart/actions/buttons/)). Use `appearance` para definir a aparência. O nome antigo, `type`, não faz parte da lista e deve ser omitido do documento.

## Do nó inteligente ao HTML

O exemplo mostra o nó de um botão:

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "Entrar em contato", "native-type": "button"}
}
```

O renderizador desse tipo usa um elemento personalizado (`custom-element`). O nó gera a tag `<sf-button native-type="button" text="Entrar em contato">`, e as configurações viram atributos cujos valores têm os caracteres especiais escapados. `render()` adiciona o recurso declarado (`smart/button`) à lista de recursos e registra o nó em `hydration`, a lista de nós que devem ser ativados no navegador. O Loader os ativa como qualquer outro componente inteligente da página.

`smart.button` precisa ser adicionado ao registro. Use `extendRegistry` para reunir os tipos integrados e o tipo do botão em um único registro. O manifesto acompanha o código do botão na distribuição:

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

Neste exemplo, o documento `doc` contém uma seção com um título e duas colunas. A primeira tem um parágrafo e a segunda contém o nó de botão do exemplo anterior.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "pt-BR",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "Sobre a empresa"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Criamos interfaces."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "Entrar em contato", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

Para esse documento, `result.html` contém o seguinte:

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">Sobre a empresa</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">Criamos interfaces.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="Entrar em contato"></sf-button></div></div></div></div></section></main>
```

Os atributos do nó inteligente aparecem em ordem alfabética. As propriedades são normalizadas com as chaves ordenadas, por isso `native-type` vem antes de `text`, independentemente da ordem original. As propriedades definidas explicitamente permanecem como atributos mesmo quando têm o valor padrão.

`result.assets` — `["composition/layout", "smart/button"]`,
`result.hydration` — `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

Depois que `result.html` é inserido na página, o Loader encontra `<sf-button>` e carrega o botão. No documento de composição, o botão é sempre um nó inteligente. Os tipos integrados não incluem um botão baseado em classes CSS, por isso a página precisa do Loader. Para gerar um botão com classes (`<button class="sf-button …">`), use o renderizador de um [tipo personalizado](/pt-br/guide/layouts/reference/custom-type/). O código que depende do elemento pronto pode aguardar `SF.whenDefined('sf-button')` ou `customElements.whenDefined('sf-button')` (consulte [Eventos do Loader](/pt-br/guide/connection/loader/#eventos-do-loader)). O botão não define eventos próprios. Tanto o mouse quanto o teclado disparam um `click` comum, que pode ser tratado por delegação em um elemento ancestral compartilhado.

`createRegistry(lista)` usa a lista fornecida como o registro completo. Um registro que só contenha o botão desconhece `layout.page` e rejeita o documento com `type_unknown`. Use `extendRegistry` para acrescentar um tipo aos tipos integrados.

O documento não contém manipuladores JavaScript. O componente informa a ação por meio de um evento e o projeto decide como reagir (consulte [Componentes inteligentes](/pt-br/guide/smart-components/)).

## Veja também

- [Montagens](/pt-br/guide/smart-components/assemblies/) e [Dados do servidor](/pt-br/guide/smart-components/data/): componentes compostos, rotas e portas do host.
- [Tipos integrados](/pt-br/guide/layouts/introduction/levels/#tipos-integrados): o tipo integrado `layout.scope`.
- [Onde encontrar a especificação](/pt-br/guide/layouts/reference/specification/): pacote Composition Routing.
