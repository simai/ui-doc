---
title: "Blocos personalizados"
description: "Crie um tipo de bloco para o catálogo do editor: defina o manifesto, o esquema, a renderização e os recursos e execute as verificações."
---

# Blocos personalizados: crie um bloco

Um bloco é um item que um autor insere no editor de página, como um título, cartão, layout de coluna ou tabela. Os desenvolvedores podem estender o SIMAI Framework com blocos personalizados. Eles aparecem ao lado de blocos embutidos no catálogo do editor e podem ter suas próprias variantes, parâmetros e dados.

Nesta página, um **bloco** é um tipo de nó do Composition criado com o kit de autoria de blocos. Ele pode ser usado em páginas (perfil `structured-content`) ou layouts (perfil `ui-layout`), junto com os tipos do SIMAI Framework. O mesmo `SF.Composition.render` renderiza o bloco e os mesmos editores permitem alterá-lo. Já um bloco de receita ([Bloco](/pt-br/guide/layouts/building/block/)) é um modelo que combina nós existentes, sem manifesto próprio.

Blocos personalizados usam os formatos existentes do SIMAI Framework:

- **Manifesto do tipo** (`simai.composition.type-manifest`, versão 1 do esquema): nome, dados, parâmetros, slots, renderizador e recursos ([Manifesto de tipo](/pt-br/guide/layouts/reference/type-manifest/));
- Manifeto do editor (`simai.composition.editor-manifest`, versão do esquema 1): campos da forma dos parâmetros.
- Renderizador, que registra a aplicação: uma função que transforma um nó em HTML.
- exemplos de teste (`simai.composition.structured-content-conformance-case`, versão do esquema 1): documentos que incluem um bloco e o que eles representam.

O conjunto de ferramentas está disponível no repositório do SIMAI Framework, na pasta [`kits/block/`](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block): um modelo inicial, um gerador e uma verificação que o desenvolvedor executa em seu bloco. O link direciona para o código fonte do release `ui-1ed6b6c9a040`, onde esta documentação está contida. Essas ferramentas estão fora do código fonte do SIMAI Framework (`src/`) e não fazem parte da entrega, nem alteram as versões dos módulos.

Exemplos de blocos criados apenas com as ferramentas de configuração: `sample.quote` (citação do autor) e `sample.cards` (bloco de dados: posição no catálogo, opções, parâmetros de layout, local nomeado e vinculação aa aplicação). Estão localizados em `src/core/kits/block/` e fazem parte da entrega completa: `distr/core/kits/block/sample-quote/` e `distr/core/kits/block/sample-cards/` no pacote `@simai-studio/ui`. A aplicação pode carregá-los a partir de um CDN, por exemplo `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## Início rápido

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

O primeiro comando gera um bloco a partir do modelo. Editar `type.json`, `editor.json`, `words.json`, `renderer.mjs`, `style.css`, e `cases/`. O segundo comando registra a saída atual do bloco nos casos de conformidade. Revise o diff. O terceiro comando verifica o bloco.

Por padrão, o verificador usa `src/` no mesmo checkout do repositório. Use o `--framework <Pasta>` para verificar contra uma versão diferente do SIMAI Framework, como uma distribuição liberada (`--framework ../ui/distr`). Use `--json` para imprimir o relatório como JSON.

## Bloquear arquivos

| Arquivo | Formato | Conteúdo |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | Nome, versão, categoria, modo, perfis, `data_schema`, `props_schema`, slots, renderizador e ativos |
| `editor.json` | `simai.composition.editor-manifest` v1 | Um campo por parâmetro |
| `words.json` | `simai.composition.editor-words` v1 | Rótulos de campo por idioma |
| `renderer.mjs` | módulo ES | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | A folha de estilo do bloco, declarada como um de seus ativos |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | Um documento e sua produção esperada |

## Namespaces

Um nome de tipo tem dois ou mais segmentos minúsculos, como em `<Proprietário>.<nome>`. O primeiro segmento identifica o proprietário:

- O `content.*` identifica os tipos de conteúdo do SIMAI Framework (ver [Tipos de conteúdo](/pt-br/guide/layouts/content-and-data/content-types/) ).
- `layout.*` identifica os tipos de layout do SIMAI Framework.
- `smart.*` identifica componentes inteligentes do SIMAI Framework na Composição.
- `<produto>.*` identifica todos os outros tipos usando o nome do produto proprietário, como em `acme.price-card` e `sample.quote`.

O verificador rejeita espaços de nomes e nomes do Framework que já pertencem a um tipo de Framework (`type_namespace_reserved`, `type_taken`). O espaço de nomes identifica o proprietário. O `category` (`content` ou `layout`) e o `profiles` determinam onde o bloco pertence. Um bloco de conteúdo declara `category: "content"`. Qualquer slot de conteúdo pode aceitá-lo. O seu `profiles` inclui o `structured-content` e, se também funcionar em layouts, o `ui-layout`.

## Dados, parâmetros e a forma

Um nó é uma invocação. Seu `data` detém o conteúdo e seu `props` detém os parâmetros.

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

Ambos `data_schema` e `props_schema` são objetos fechados (`type: "object"`, `additionalProperties: false`). O validador de composição lê apenas estas palavras-chave: `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties`, e `additionalProperties: false`. Também aceita `title`, `description`, e `default` como anotações. Ele silenciosamente ignorar outras palavras-chave, como `format`, `$ref`, e `anyOf`, permitindo documentos através do qual o autor pretendia rejeitar. O kit rejeita, portanto, palavras-chave não suportadas (`schema_keyword_unsupported`). Chaves proibidas em todo o formato do documento, como `html`, `script`, `class`, `token`, e `password`Também são proibidos em um bloco (`schema_key_forbidden`).

Omitir um parâmetro quando for igual ao seu padrão. Declare o padrão em seu campo de manifesto editor, e ter o renderizador usar esse valor quando a chave está ausente.

### Manifesto do editor

Forneça um campo para cada parâmetro e cada chave de dados escalar que o nó requer. Um formulário construído a partir do manifesto editor sozinho deve ser capaz de criar um bloco completo. Caso contrário, o verificador informa `form_required_field_missing`.

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version` liga a lista de campo para uma versão do tipo exato. A identidade da propriedade ( `property`) e a presença de `choices` selecionam uma visão de campo publicada:

| Aparência | `property` | `choices` | Gradiente |
|:---|:---|:---|:---|
| Escolha | `string` 1 ou 2 | Necessário | Lista de seleção |
| inteiro | `integer` 1 | Nenhuma. Requer `min` e `max`. | Campo de número |
| Texto | `string` 2 | Nenhuma. Requer `max_length` (até 2000). | Campo de texto |
| Interruptor | `boolean` 1 | não | Interruptor. Omite `false` ao escrever o valor. |

Duas chaves de campo opcionais:

- `property.format: "media"`: o campo contém um endereço que o host pode preencher a partir do seu armazenamento; o upload gera uma referência `media:<id>`. Um endereço comum nesse campo também é válido. É assim que são declarados `src` em `content.figure` e `content.media` e `href` em `content.file`.
- `each: "column"`: um valor por coluna da tabela: uma matriz, com uma entrada para cada coluna do campo de tabela do bloco, e cada entrada segue o tipo do campo. Só escolha e número inteiro permitem isso (caso contrário, `editor_each_kind`), e o campo de tabela deve estar ao lado, não ser o próprio campo (`editor_each_no_table`). Esse campo é editado junto com a tabela: ele não tem campo de formulário alternativo. Um único valor em vez de uma matriz é aceito e vale para cada coluna.

Defina `owner` para o proprietário do bloco (`<produto>/<nome>`). Os campos integrados pertencem ao `simai/framework`. Um proprietário incorreto produz `editor_owner_foreign`. Etiquetas da loja em `words.json`. Para cada idioma, forneça `label_key`, `help_key` e `<label_key>.<choice>` para cada escolha. A aplicação registra-los como qualquer componente de cordas localizadas:

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

Para cada nó de bloco nos casos de conformidade, o verificador constrói sua forma usando `projectEditorFields` e depois `renderFieldFallback` para cada campo. Ele tenta cada valor que o formulário oferece no documento: cada escolha, ambas as posições de comutação e os inteiros mínimo e máximo. O documento deve permanecer válido após cada substituição (`form_value_breaks_document`). Isso captura escolhas que o esquema de tipo não permite.

## Registrando o renderizador

`renderer: {"kind": "registered", "name": "sample.quote"}` especifica um renderizador fornecido pela aplicação. A aplicação adiciona o tipo ao lado dos built-ins e registra uma função com esse nome:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

O `extendRegistry` mantém os tipos internos do SIMAI Framework. `createRegistry(list)` trata a lista fornecida como todo o registro (veja [Tipos personalizados](/pt-br/guide/layouts/reference/custom-type/)). A mesma chamada funciona no servidor. O renderizador é um módulo comum, e o tempo de execução Composição é executado em Node (`core/js/composition/index.mjs` na distribuição liberada).

O renderizador recebe `{node, slots, locale, context, manifest, resolvedBindings}` e retorna uma string ou uma promessa que resolve para uma string:

- `node` é o nó validado como armazenado no documento. Trate-o como somente leitura. O verificador detecta alterações após cada chamada (`renderer_mutates_node`).
- `slots.<nome>` detém o HTML produzido pelo renderizador de cada criança para todo o slot. `slots.<nome>List` contém uma corda separada por criança. Inclua todos os slots declarados no tipo HTML (`renderer_slot_dropped`).
- `locale` é a linguagem do documento (padrão `en`).
- Coloque `data-sf-composition-id="<id Nó>"` no elemento externo exatamente uma vez (`renderer_node_id_missing`). Os editores de layout, o editor de texto e os controles de arrastar e soltar usam-no para encontrar o nó na página renderizada.

Um tipo não registrado não produz nenhuma saída em sua posição, e `render` relata `renderer_unavailable` no `node:<id>`. O verificador testa isso primeiro, então ele pega um nome já tratado por um renderizador Framework (`renderer_name_taken`). Para um bloco de componentes web, declare `"kind": "custom-element"` e coloque sua tag em `name`. O renderizador emite esse elemento com parâmetros como atributos e o inclui na lista `hydration` devolvida pela `render`. A aplicação carrega o script do elemento como um ativo.

## Slots e formatação de texto em linha

Declare o que um slot aceita e seus limites (ver [Slots e ordem](/pt-br/guide/layouts/building/slots/) ):

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types` lista tipos aceitos. `categories` (`content`, `layout`, `smart`) aceita categorias inteiras. O validador rejeita crianças fora desses tipos ou categorias (`slot_child_type_forbidden`, `slot_child_category_forbidden`) e contagens de crianças fora de `min` e `max` (`slot_cardinality`). Blocos de folhas declaram não haver slots.

Armazenar texto formatado e links em um slot contendo `content.paragraph` ou outro tipo de conteúdo. O modelo de texto SIMAI Framework integrado lida com textos executados com `strong`, `em` ou `code`, links em execução e componentes em linha (ver [Texto estruturado](/pt-br/guide/layouts/content-and-data/structured-text/)). A política de URL do documento se aplica a cada link, o renderizador de parágrafo escapa e os editores usam o `data-sf-composition-id` de cada parágrafo para edição em linha. O exemplo `sample.quote` armazena a citação desta forma e mantém o autor em dados simples.

Se um bloco precisar de texto em linha em seus próprios dados, ele pode reutilizar o esquema de texto em linha `content.paragraph` (`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`). O validador aplica a política de URL aos tipos de Framework pelo nome, então o renderizador para um tipo de produto deve validar seus próprios dados, incluindo links e URLs. O kit verifica todos os campos de texto em linha e todos os campos de string cujo esquema permite inserindo um link `javascript:`. Rejeita a saída que renderiza esse link.

## Ativos e visualizações seguras

O `assets` identifica os recursos que o bloco renderizado precisa além do HTML. Nomeie os recursos do Framework como os tipos incorporados (`component/alerts`, `utility/table-frame`). Nomeie a folha de estilo do bloco em seu próprio namespace (`sample/quote`). `render` retorna os ativos para todo o documento, e a aplicação carrega cada recurso na lista. Uma página sem uma cotação não carrega os estilos de citação. A folha de estilo do bloco usa variáveis públicas do SIMAI Framework (`--sf-primary`, `--sf-on-surface`, `--sf-space-*`) para seguir o tema, incluindo o modo escuro.

O renderizador HTML aparece tanto na pré-visualização do editor quanto na página do leitor. Torne a saída segura por conta própria:

- Escape cada valor (`& < > " '`).
- Verifique cada URL contra a política de URL do documento: URLs relativas, fragmentos, `http:`, `https:`, `mailto:` e `tel:`.
- Exclua elementos `script`, `style`, `iframe`, `object`, `embed`, `form`, `base`, `meta`, `link` e `template`, atributos `on*` e atributos `style` que carregam ou executam qualquer coisa.

Implemente um comportamento como um carrossel ou contador em um elemento personalizado cujo código a aplicação carrega como um ativo. O verificador inspeciona a saída de cada caso de conformidade e exercita cada texto, URL e campo de conteúdo em linha com valores hostis (`output_element_forbidden`, `output_event_handler`, `output_unsafe_url`, `output_unsafe_style`).

## Versões

`version` em `type.json` é a versão de bloco. `type_version` em `editor.json` deve corresponder exatamente ( `editor_type_registration_mismatch` ). Um documento nomeia o tipo sem uma versão. Cada documento salvo contendo o bloco deve permanecer válido e renderizar da mesma forma com versões subsequentes sob esse nome. Use as mesmas regras de controle de versão que o kit de conformidade (veja [Versões e hashes](/pt-br/guide/layouts/reference/versions/) ):

- **patch** – correção do renderizador, que preserva o HTML de todos os exemplos de teste, um novo exemplo de teste e palavras corrigidas.
- — Adicionado um novo campo de dados ou parâmetro opcional, adicionado uma opção de seleção, elevado o slot `max`; todos os exemplos anteriores passam sem alterações.
- — tudo que desvia ou reimposta um documento salvo: a chave foi removida ou renomeada, uma nova chave obrigatória, uma opção de seleção foi removida, o HTML de um exemplo existente foi alterado. Para que isso funcione, é necessário que a aplicação transfira seus documentos primeiro; caso contrário, o novo nome é criado e o antigo permanece registrado enquanto os documentos o contêm.

O verificador relata uma diferença como `case_html_mismatch`. Se o renderizador estiver errado, conserte-o. Se a mudança for intencional, atualize os casos com `--update` e solte a versão.

## Tipos desconhecidos permanecem opacos

Um host lida com um tipo desconhecido da seguinte forma:

- `validate` informa `type_unknown` no nó e marca o documento inválido. O `render` não produz saída, portanto os usuários nunca veem uma página parcialmente renderizada.
- O editor de conteúdo original (`sf-editor-content` ([Editor de conteúdo](/pt-br/pro/editor/editor-content/))) mostra um nó desconhecido como um espaço reservado, armazena seus dados e slots de bytes, e apenas o move ou o exclui por completo; o editor de texto também age da mesma forma com um elemento interno desconhecido.
- A validação alerta a aplicação para o tipo desconhecido antes que os dados possam ser perdidos.

Um documento pode, portanto, passar por um host onde seu bloco não está disponível e ser salvo sem alterar esse bloco. O verificador verifica se um host sem o bloco rejeita todo o documento de exemplo (`unknown_not_refused`, `unknown_drawn`). Um tipo desconhecido dentro do slot do bloco também deve ser rejeitado e preservado como recebido (`unknown_child_accepted`, `unknown_child_drawn`, `unknown_child_changed`). O renderizador deve deixar intactos todos os nós byte-por-byte (`renderer_mutates_node`).

## Modelo e gerador

`node kits/block/new.mjs <produto>.<nome> <Pasta>` copia `kits/block/template/` (o bloco `product.block-name`) para um novo diretório. Ele substitui o nome do bloco onde quer que os arquivos o usem: digite e renderizer nomes, chaves de etiqueta, proprietário do campo e nome do ativo (`<produto>/<nome>`), e nomes de classe. O gerador rejeita os namespaces do SIMAI Framework (`block_namespace_reserved`) e se recusa a substituir um diretório não vazio (`block_folder_not_empty`). Edite os esquemas, campos, strings e HTML, escreva casos de conformidade e execute o verificador até que eles passem.

## Teste

O `node kits/block/check.mjs <Pasta de bloco>` executa cinco grupos de verificações contra o tempo de execução da Composição do SIMAI Framework:

| Grupo | O que verifica |
|:---|:---|
| `manifest` | Valida `type.json` contra o esquema publicado, verifica o namespace e esquemas fechados para palavras-chave suportadas, valida `editor.json` com `validateEditorManifest` e verifica as visualizações de campo. |
| `renderer` | Verifica se o `renderer.mjs` exporta uma função. O tipo não produz saída antes do registro e renderiza o bloco com seu `id` e slots após o registro. |
| `form` | Verifica se cada escalar necessário tem um campo, o formulário constrói para cada nó de exemplo, todos os valores oferecidos mantêm o documento válido e as cordas localizadas estão presentes. |
| `output` | Verifica cada caso contra as regras do kit de conformidade para `valid`, HTML, diagnósticos e ativos. Verifica se cada saída e cada valor hostil renderiza com segurança. |
| `unknown` | Verifica as regras de opacidade acima. |

Um grupo que não pode executar relatórios `SKIP` com uma razão, e o bloco falha o cheque. A `WARN` um campo para um parâmetro, um caso que torna uma escolha, uma cadeia ausente ou um caso que o bloco deve rejeitar.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

O código de saída é 0 se o bloco passar, 1 se ele falhar ou 2 se o cheque não puder ser executado. Os testes kit (`tests/block-author-kit.test.mjs`) executar o verificador no exemplo, o modelo, e deliberadamente quebrado cópias do exemplo.

## Veja também

- O [Tipos personalizados](/pt-br/guide/layouts/reference/custom-type/) abrange o registro de tipo e renderizador.
- [Manifesto de tipo](/pt-br/guide/layouts/reference/type-manifest/) descreve os campos em `simai.composition.type-manifest`.
- [Diagnósticos](/pt-br/guide/layouts/reference/diagnostics/) explica códigos de erro do documento.
- [Configuração de um bloco de autor no GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) — modelo, gerador e verificação.
- [Exemplos de repositórios no GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) — `sample.quote` e `sample.cards`.
