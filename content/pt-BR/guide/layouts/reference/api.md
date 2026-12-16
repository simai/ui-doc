---
title: "API de montagem e renderização"
description: "A API está disponível como `SF.Composition` no navegador e como módulo ESM na distribuição `ui`."
---

# API de montagem e renderização

No navegador, a API está em `SF.Composition`. A distribuição `ui` também a disponibiliza como módulo ESM (`distr/core/js/composition/index.mjs`), com os mesmos nomes exportados e o próprio objeto como exportação padrão. Assim, o produto pode usá-la no servidor sem precisar do repositório de fontes do Framework. Veja as operações principais:

| Operação | Função | Retorno |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | Expande o Recipe | Promise com `document`, `dependencyReceipt`, `trace` e `diagnostics` |
| `validate(document, registry, options)` | Valida o Document de forma síncrona | `valid` e `diagnostics` |
| `normalize(document, registry, options)` | Valida e converte para a forma canônica | Promise com `document`, `digest`, `dependencies` (recursos e vínculos) e `diagnostics` |
| `render(document, context)` | Valida, normaliza e renderiza | Promise com `html`, `assets`, `hydration`, `digest` e `diagnostics` |
| `extendRegistry(manifests, renderers)` | Combina os tipos integrados e os tipos fornecidos | Registro |
| `createRegistry(manifests, renderers)` | Cria o registro completo apenas com os manifestos fornecidos | Registro |
| `BUILTIN_TYPE_MANIFESTS` | — | Manifestos dos tipos integrados |
| `checkPortValue(type, value)` | Valida o valor da porta pelo seu [tipo de valor de rota](/pt-br/guide/layouts/reference/value-types/) | Cópia imutável do valor ou `TypeError` |
| `VALUE_TYPES` | — | Lista fechada de tipos de valor. Cada tipo tem `summary`, `schema` e `check` |
| `checkFragmentDescriptor(descriptor)` | Verifica o descritor de um [fragmento de interface](/pt-br/guide/layouts/building/interface-fragments/#validar-o-descritor) | Lista de problemas. Uma lista vazia indica um descritor válido |
| `publishEffects(effects, {origin})` | Publica os efeitos de uma resposta da porta nas saídas do [host da página](/pt-br/guide/layouts/building/interface-fragments/#host-da-página), `<sf-page-host>` | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | Gera o manifesto de tipo a partir do manifesto do componente inteligente (consulte [Contrato declarativo](/pt-br/guide/layouts/building/smart-component/#contrato-declarativo)) | Manifesto de tipo |

No navegador, o módulo define os elementos `sf-composition-scope`, `sf-page-host` e `sf-fragment`. Ele também exporta as funções que os definem: `defineCompositionScope()`, `definePageHost()` e `defineFragmentBoundary()`. Apenas a primeira está em `SF.Composition`. Essas funções aceitam um registro de elementos, por padrão `customElements`, e não definem novamente um elemento registrado.

O exemplo mostra o caminho completo do Recipe até o HTML:

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // escopo do site fornecido pelo produto
  inputs,            // snapshot simai.composition.inputs
  ports,             // {readReference, readInput} — leitura das fontes implementada pelo produto
  registry,          // registro de tipos, se houver tipos próprios
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

Observe os seguintes detalhes:

- `ports` contém as **portas de leitura das fontes**, implementadas pelo produto com verificação de acesso. Elas são distintas das portas do host dos componentes inteligentes e das portas de roteamento, fornecidas separadamente em `compositionPorts`.
- Sem `registry`, a validação só reconhece os tipos integrados. Para validar e renderizar um documento com um tipo personalizado ou nó inteligente, use o registro gerado por `extendRegistry([...])`, que combina os integrados e os adicionados. `createRegistry(lista)` inclui apenas os tipos da lista. Se você omitir os tipos integrados, `layout.page` e os demais serão desconhecidos (`type_unknown`). Os manifestos integrados estão em `SF.Composition.BUILTIN_TYPE_MANIFESTS`. `extendRegistry(lista)` equivale a `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...lista])`.
- `render()` já valida e normaliza o documento. Se o documento for inválido, `html` fica vazio e `diagnostics` explica o motivo. Não é necessário chamar `validate()` e `normalize()` antes.
- `render()` calcula `digest` com `crypto.subtle`. No navegador, é necessário um contexto seguro: `https` ou `localhost`. Em uma página `http` de outro host, `render()` lança `composition_crypto_unavailable`. Se faltar o renderizador de um nó, ele será ignorado com o diagnóstico `renderer_unavailable`. Só publique resultados sem diagnósticos.
- Em `render()`, `assets` enumera os recursos necessários para o HTML: `smart/<nome>` para os nós inteligentes e `composition/layout` para as colunas. O Loader carrega automaticamente os componentes inteligentes pelas tags. Sem Loader, `smart/<nome>` corresponde à pasta `distr/smart/<nome>/` da distribuição. Não há um arquivo chamado `composition/layout`: a grade usa os utilitários de `core.css` (consulte [Saída dos renderizadores integrados](/pt-br/guide/layouts/introduction/levels/#tipos-integrados)).
- O produto implementa `ports` em `resolveRecipe()` para verificar o acesso e ler as entradas e as revisões exatas dos modelos. O renderizador não volta a buscar os dados.

## Contexto de `render()`

O segundo argumento de `render(document, context)` é um objeto com estas chaves:

| Chave | Conteúdo |
|:---|:---|
| `registry` | Registro de tipos produzido por `extendRegistry()` ou `createRegistry()`. Sem ele, apenas os tipos integrados são conhecidos |
| `options` | Opções de validação e normalização. `limits` substitui os limites padrão. `supportedExtensions` indica as extensões obrigatórias aceitas. `ports` fornece os manifestos de portas de roteamento de `layout.scope`. `unknown` controla os tipos não registrados: `'refuse'` (padrão) invalida o documento com `type_unknown`; `'placeholder'`, para a tela de edição, registra um aviso e exibe um marcador `.sf-composition-unknown` com o nome do tipo, sem dados nem regiões. Ative `embedded: true` se o documento for inserido em uma página que já tenha área principal. Nesse caso, `layout.page` e a `layout.region` principal são renderizados como elementos comuns com `data-sf-composition-landmark="main"`, mantendo um único `<main>`. `embedded` é `false` por padrão e só aceita booleanos |
| `resolveBinding` | Função opcional `(binding, {document, node})`. O renderizador recebe seu resultado em `resolvedBindings`, na chave correspondente ao `target` do vínculo |
| `resolveSource` | Função opcional `(src, {node})` para hosts que armazenam as próprias imagens. Em `content.figure` e `content.media`, o documento guarda uma referência como `media:<id>`, e a função devolve a URL durante a renderização. A URL segue a política de endereços do documento, que também aceita URLs `blob:` da mesma origem. Endereços recusados não são exibidos e geram `unsafe_url` em `diagnostics` |
| `media` | Função opcional `(ref, {node, field})` para referências a mídia da porta do documento. `content.figure` e `content.media` guardam `media:<id>` em `src`, e `content.file` em `href`. O documento é válido mesmo sem a função. Durante a renderização, a URL retornada segue a mesma política de endereços. Sem função ou sem URL, o bloco aparece como substituto: uma imagem como uma área vazia com a proporção original (16:9 se a proporção estiver ausente); um arquivo como uma linha com o nome e sem link; um arquivo sem nome não é renderizado na página (no editor, aparece como uma linha com nome vazio). A referência nunca é exibida no lugar do nome. O diagnóstico é `media_unresolved` e a página inteira é renderizada |

Os componentes inteligentes identificam o idioma na própria página. Não é preciso fornecê-lo no contexto. `validate(document, registry, options)` e `normalize(document, registry, options)` aceitam os mesmos `registry` e `options`.

## Inserir `result.html` na página

Os renderizadores integrados e o de nós inteligentes escapam os textos e os valores dos atributos. A validação rejeita endereços inseguros (`unsafe_url`) e campos como `html` e `script` antes da renderização. Assim, o `result.html` desses tipos pode ser inserido como marcação, por exemplo por `innerHTML`. A saída não contém scripts. O Loader ativa os elementos inteligentes.

Para tipos personalizados, o renderizador do projeto gera o HTML e é responsável por escapar os dados do nó (consulte [Tipos personalizados](/pt-br/guide/layouts/reference/custom-type/)). O projeto também define a política de segurança de conteúdo (CSP) da página.
