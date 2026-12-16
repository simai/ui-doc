---
title: "사용자 정의 블록"
description: "SIMAI Framework 내장 유형과 함께 페이지 및 레이아웃에서 사용하는 자체 노드 유형을 작성합니다. 템플릿, 생성기, 검증 방법을 제공합니다."
---

# 사용자 정의 블록 만들기

블록은 페이지 편집기에서 작성자가 페이지에 추가하는 ‘제목’, ‘카드’, ‘열’, ‘표’ 같은 요소입니다. SIMAI Framework가 제공하는 블록에 자체 유형을 추가할 수 있습니다. 자체 블록은 기본 블록과 함께 카탈로그에 표시되며 변형, 설정, 데이터를 지정할 수 있습니다. 이 문서는 블록을 구현하는 개발자를 위한 안내입니다.

여기 **블록**은, 작가의 블록 세트 기반의 Composition 노드 자체 유형입니다. 이는 페이지(프로필 `structured-content`) 또는 템플릿(프로필 `ui-layout`)에서 SIMAI 프레임워크의 다른 유형들과 함께 나타나며, 동일한 `SF.Composition.render`이 그 형태를 그리고 동일한 편집자가 관리합니다. 이것을 Recipe 템플릿([블록](/ko/guide/layouts/building/block/))의 블록과 혼동하지 마십시오. 블록은 미리 만들어진 노드와 자체 매니페스트가 없습니다.

이 블록의 특정 형식은 없습니다. 이는 SIMAI Framework에 이미 포함된 내용입니다.

- ** 유형의 매니페스트** (`simai.composition.type-manifest`, 스케줄 1 버전): 이름, 데이터, 매개 변수, 슬롯, 렌더 및 자원 ([유형의 마니페스트](/ko/guide/layouts/reference/type-manifest/));
- 편집자 매뉴얼 (`simai.composition.editor-manifest`, 버전 1): 양식의 매개변수 필드
- 렌더러는 호스트를 등록하는 기능으로, 노드를 HTML로 변환하는 역할을 합니다.
- 샘플 문서 (`simai.composition.structured-content-conformance-case`, 버전 1): 블록이 포함된 문서 및 그에 나타난 그림.

세트는 SIMAI 프레임 워크의 리포지토리, 폴더 [`kits/block/`](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block)에 있습니다 : 시작하는 템플릿, 발전기 및 개발자가 자신의 블록에서 시작하는 검사. 링크는이 문서가 수집 된 출력 `ui-1ed6b6c9a040`로 이동합니다. 이러한 도구는 SIMAI 프레임 워크 (`src/`) 출력 이외에 위치하고 있으며, 배달에 수집되지 않으며 모듈 버전은 변경되지 않습니다.

단지 수집 수단으로 만든 블록의 예는 `sample.quote` (작가와 인용) 및 `sample.cards` (데이터 블록 : 카탈로그의 위치, 옵션, 배치 매개 변수, 지정된 위치 및 호스트에 대한 링크). 그들은 `src/core/kits/block/`에 있으며 전체 공급에 포함됩니다 : `distr/core/kits/block/sample-quote/` 및 `distr/core/kits/block/sample-cards/` `@simai-studio/ui` 패키지. 호스트는 CDN에서 다운로드 할 수 있습니다, 예를 들어 `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## 빠른 시작

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

첫 번째 팀은 템플릿을 사용하여 블록을 만듭니다. 그 다음, `type.json`, `editor.json`, `words.json`, `renderer.mjs`, `style.css` 및 `cases/`을 변경합니다. 두 번째 팀은 현재 블록이 그리는 것을 확인된 예시로 기록하고, 그 결과를 비교합니다. 세 번째 팀은 블록을 검사합니다.

기본적으로 검사는 레포지토리와 동일한 복사본의 `src/`에서 작동합니다. `--framework <폴더>` 깃발은 다른 SIMAI 프레임 워크 컬렉션에서 실행됩니다, 예를 들어 배달 (`--framework ../ui/distr`). `--json` 깃발은 JSON에서 보고서를 인쇄합니다.

## 블록 파일

| 파일 | 형식 | 무엇이 그 안에 있습니까? |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | 이름, 버전, 카테고리, 모드, 프로필, `data_schema`, `props_schema`, 슬롯, 렌더러, 리소스 |
| `editor.json` | `simai.composition.editor-manifest` v1 | 각 파라미터에 따라 |
| `words.json` | `simai.composition.editor-words` v1 | 언어별 필드 라벨 |
| `renderer.mjs` | 모듈 ES | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | 블록의 스타일 테이블, 그 자원 중 하나 |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | 그림과 그리는 것 |

## 네임스페이스

유형 이름은 아래 레지스트리의 두 개 이상의 세그먼트입니다: `<소유자>.<이름>`. 첫 번째 세그먼트는 어떤 종류가 있는지 말합니다.

- `content.*` - SIMAI 프레임 워크의 콘텐츠 유형 ([콘텐츠 유형](/ko/guide/layouts/content-and-data/content-types/));
- `layout.*` - SIMAI 프레임워크 모델의 유형;
- `smart.*` - 컴포지션의 SIMAI 프레임 워크의 스마트 구성 요소;
- `<제품>.*` — 나머지 모든 것, 제품 소유자의 이름으로: `acme.price-card`, `sample.quote`

블록은 SIMAI 프레임 워크의 이름 공간과 이미 SIMAI 프레임 워크에 있는 유형 이름을 결코 취하지 않습니다 : 검사는 서로를 방해합니다 (`type_namespace_reserved`, `type_taken`). 이름 공간은 블록이 서있는 곳이 아닌 이름을 소유하는 사람을 말합니다. 그것이 서있는 곳은 `category` (`content`, `layout`) 및 `profiles`입니다. 콘텐츠 블록은 `category: "content"`이며, 콘텐츠 슬롯이 모두 받아 들여지고, `profiles`에서는 `structured-content` (그리고 `ui-layout`는 패키지에 서있을 수 있다면)를 나열합니다.

## 데이터, 설정, 폼

노드는 도전입니다: `data` – 내용, `props` – 매개변수

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

`data_schema`과 `props_schema`는 허용된 키만 갖는 객체입니다(`type: "object"`, `additionalProperties: false`). Composition 검증기는 `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties`, `additionalProperties: false`만 검증 키워드로 해석합니다(`title`, `description`, `default`은 설명용입니다). `format`, `$ref`, `anyOf` 같은 다른 키워드는 무시되어 작성자가 거부하려던 문서가 검사를 통과할 수 있습니다. 이 때문에 세트 검사는 이런 키워드를 거부합니다(`schema_keyword_unsupported`). 문서 형식 어디에서나 금지된 키(`html`, `script`, `class`, `token`, `password` 등)는 블록 키로도 사용할 수 없습니다(`schema_key_forbidden`).

기본값으로 설정된 파라미터는 저장되지 않습니다. 기본값은 편집자 매니페스트 필드에 존재하며, 키가 없을 때 렌더러는 동일한 값을 그립니다.

### 편집기 매니페스트

각 매개변수와 데이터의 모든 스칼라 키는 노드가 생존하기 위해 필수를 가지고 있습니다. 따라서, 편집자의 한 매니페스트를 기반으로 생성된 형태는 완전한 블록(즉, `form_required_field_missing`)을 만들 수 있습니다.

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version` 필드의 목록을 특정 버전의 유형에 연결합니다. 속성 식별 (`property`) 및 `choices`의 존재는 게시된 필드 유형 중 하나를 선택합니다.

| 보기 | `property` | `choices` | 표시 형태 |
|:---|:---|:---|:---|
| 선택 | `string` 1 또는 2 | 의무적 | 선택 목록 |
| 전체 숫자 | `integer` 1 | 필요하지 않음; 필요 `min` 그리고 `max` | 숫자 필드 |
| 텍스트 | `string` 2 | 선택 사항입니다. 길이는 `max_length`으로 제한해야 하며 최대 2,000자입니다. | 텍스트 필드 |
| 스위치 | `boolean` 1 | 아니요. | 스위치 스위치; `false` 기록되지 않음 |

필드의 선택 키 두 가지:

- `property.format: "media"` — 호스트가 자체 저장소에서 채울 수 있는 주소 필드입니다. 업로드하면 `media:<id>` 참조가 들어갑니다. 이런 필드에 일반 주소를 넣어도 유효합니다. `content.figure`와 `content.media`의 `src`, `content.file`의 `href`가 이렇게 선언되어 있습니다.
- `each: "column"` — 표의 열별 값입니다. 블록의 표 필드 열마다 항목이 하나씩 있는 배열이며, 각 항목은 필드 종류의 값입니다. 선택과 정수만 이 방식을 쓸 수 있고(그 밖에는 `editor_each_kind`), 표 필드가 따로 옆에 있어야 하며 그 필드 자체가 표 필드여서는 안 됩니다(`editor_each_no_table`). 이런 필드는 표와 함께 편집하며 별도의 대체 폼 필드가 없습니다. 배열 대신 값 하나를 넣으면 모든 열에 같은 값을 적용한 것으로 읽습니다.

`owner`는 블록 소유자(`<제품>/<이름>`)입니다. 내장 필드의 소유자는 `simai/framework`이어야 하며, 그렇지 않으면 `editor_owner_foreign`가 반환됩니다. 라벨은 매니페스트에 직접 적지 않고 번역 문자열로 제공합니다. `words.json`에 언어별 `label_key`, `help_key`과 각 선택 항목의 `<label_key>.<choice>`을 지정합니다. 호스트는 다른 컴포넌트와 같은 방식으로 문자열을 등록합니다.

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

검사는 각 블록 노드에 대한 양식을 제어 사례 (`projectEditorFields`, 다음 각 필드에 대한 `renderFieldFallback`)로 구성하고 양식이 제공하는 각 값을 문서에 제시합니다 : 선택의 각 옵션, 스위치의 두 위치, 가장 작은 및 가장 큰 전체. 각 서류를 제시 한 후 문서는 유효해야합니다 (`form_value_breaks_document`).

## 렌더러 등록

`renderer: {"kind": "registered", "name": "sample.quote"}`은 그림이 호스트를 생성한다는 의미입니다. 호스트는 기본 기능에 유형을 추가하고, 해당 이름으로 함수를 등록합니다.

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry`는 SIMAI 프레임 워크의 유형을 유지하고 `createRegistry(list)`는 전체 레지스트리 ([자신의 유형](/ko/guide/layouts/reference/custom-type/))로 목록을 취합니다. 같은 도전은 서버에서 작동합니다 : 렌더는 일반 모듈이며, Composition 환경은 Node에서 작동합니다 (`core/js/composition/index.mjs` 발행 공급).

렌더러는 `{node, slots, locale, context, manifest, resolvedBindings}`을 입력받아 문자열(또는 문자열 프로미스)을 반환합니다.

- `node` - 그것은 이미 검증 된 문서에 보관 된 노드. 그것은 읽고 결코 변경되지 않습니다 : 검사는 각각의 도전을 모니터링합니다 (`renderer_mutates_node`).
- `slots.<이름>` — 자체 렌더러를 사용하여 그린 자식 노드의 HTML 자식 노드; `slots.<이름>List` — 각 자식 노드에 대해 해당 줄의 HTML. 타입에 선언된 모든 슬롯은 HTML에 포함되어야 합니다 (`renderer_slot_dropped`).
- `locale` - 문서의 언어 (`en` 언어가 표시되지 않은 경우).
- 외부 요소는 `data-sf-composition-id="<id 노드>"`, 정확히 한 번 (`renderer_node_id_missing`) 나타냅니다: 레이아웃 편집자, 텍스트 편집자 및 페이지에 드래그하여, 그 위치를 찾습니다.

어디서도 등록되지 않은 유형은 그 자리에 아무것도 그리지 않고 `render`는 `renderer_unavailable`에서 `node:<id>`에 보고합니다. 검사는 이것으로 시작되므로 이미 SIMAI 프레임 워크 렌더가 응답하는 이름은 즉시 (`renderer_name_taken`) 잡아집니다. 블록 웹 구성 요소는 `"kind": "custom-element"`로 선언하고 `name`는 요소 태그를 작성합니다 : 그것은 매개 변수와 함께이 요소로 그려지고 `hydration` 결과 `render`에 들어갑니다; 호스트 요소의 스크립트는 자원으로 연결됩니다.

## 슬롯과 인라인 텍스트 마크업

맹세는 그가 받아들이는 것과 국경을 선언한다([슬롯과 순서](/ko/guide/layouts/building/slots/)):

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types`는 슬롯이 가져 오는 유형을 나열; `categories` (`content`, `layout`, `smart`)는 전체 범주를 가져옵니다. 그 밖의 소녀 노드는 거부됩니다 (`slot_child_type_forbidden`, `slot_child_category_forbidden`), `min` 및 `max` (`slot_cardinality`) 밖의 노드의 수와 마찬가지로.

링크와 링크를 포함한 텍스트는 슬롯에서 `content.paragraph` (또는 다른 콘텐츠 유형) 블록의 자신의 데이터가 아닌. SIMAI 프레임 워크의 내장 텍스트 모델이 보유하고 있습니다 : 텍스트 조각 `strong`, `em` 그리고 `code`첨부 파일 및 첨부 파일([구조화된 텍스트](/ko/guide/layouts/content-and-data/structured-text/)각 링크에는 문서 주소 규칙이 적용되며, 단락의 렌더는 그것을 스크린하고 편집자는 텍스트를 위치에 관리하며, 각 단락은 그것에 따라 `data-sf-composition-id`예를 들어 `sample.quote` 단어는 인용문을 저장하고 저자는 간단한 데이터에 있습니다.

자신의 데이터에 내장 된 텍스트를 유지해야하는 블록은 내장 된 텍스트의 스케줄을 취할 수 있습니다 `content.paragraph` (`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`). 그러나 인증자는 이름에 따라 SIMAI 프레임 워크 유형에 대한 주소 규칙을 적용합니다 : 제품 유형 데이터 - 그리고 링크 및 주소 - 자신의 렌더를 확인합니다. 세트 검사는 내장 된 텍스트의 각 필드에서 `javascript:`에 대한 링크를 제공하고, 스케줄이 통과 한 모든 텍스트 필드에 대한 링크를 제거하고 그것을 그린 결론을 거부합니다.

## 리소스와 안전한 미리보기

`assets`는 HTML 이외에 그림 블록에 필요한 것을 지정합니다. SIMAI 프레임 워크의 일부는 내장 형식 (`component/alerts`, `utility/table-frame`)이라고 부르는 것과 동일합니다; 자신의 블록 스타일 테이블은 이름 공간 (`sample/quote`)에 있습니다. `render`는 전체 문서에 대한 자원 세트를 반환하고 호스트는 목록의 각각을 연결합니다 : 인용없는 페이지는 인용 스타일을 다운로드하지 않습니다. 블록 스타일 테이블은 공개 변수 SIMAI 프레임 워크 (`--sf-primary`, `--sf-on-surface`, `--sf-space-*`)를 읽습니다.

HTML 렌더러는 편집기 내에서 블록 미리보기 기능이자, 사용자가 보는 페이지의 내용이므로, 자체적으로 안전합니다.

- 각 값은 스크린화되어 있습니다 (`& < > " '`);
- 각 주소는 문서의 주소 규칙에 따라 확인되었습니다 (상대적, 부분, `http:`, `https:`, `mailto:`, `tel:`).
- `script`, `style`, `iframe`, `object`, `embed`, `form`, `base`, `meta`, `link` 및 `template`의 요소가 없으며, `on*`의 속성이 없으며, `style`가 아무것도 업로드하거나 수행하지 않습니다.

행동 (카루셀, 계산기)은 호스트가 HTML에 스크립트가 아닌 자원으로 연결하는 사용자 요소입니다. 검사는 각 컨트롤 예제의 추출물과 각 텍스트, 주소 및 내장 필드 (`output_element_forbidden`, `output_event_handler`, `output_unsafe_url`, `output_unsafe_style`)에 붙어있는 적대적인 값에서 추출물을 읽습니다.

## 버전

`version`에서 `type.json` - 블록 버전, `type_version`에서 `editor.json`는 정확히 같은 버전을 지정합니다 (그렇지 않으면 `editor_type_registration_mismatch`). 문서는 유형이 아닌 버전을 지정합니다 : 블록과 함께 저장 된 모든 문서는 유효하고 다음 버전마다 그 이름으로 그려야합니다. 따라서 버전은 일치 검사 세트와 동일하게 변경됩니다 ([버전 및 인쇄](/ko/guide/layouts/reference/versions/)):

- 패치 – 렌더러 수정으로, 모든 테스트 케이스의 HTML을 보존하고, 새로운 테스트 케이스 및 수정된 단어를 포함합니다.
- 선택적인 데이터 키 또는 매개변수가 추가되었으며, `max` 슬롯이 추가되었습니다. 기존의 모든 예제는 변경 없이 통과됩니다.
- **major** - 저장된 문서를 거부하거나 재그림하는 모든 것 : 키가 삭제되거나 이름을 바꾸거나, 새 필수 키가 삭제되거나, 선택 옵션이 삭제되거나, 기존 예제의 HTML이 변경되었습니다. 같은 이름으로 호스트가 먼저 문서를 변경해야합니다; 그렇지 않으면 새 유형 이름이며, 오래된 문서가 포함되어있는 동안 등록됩니다.

렌더링 확인 결과에 따르면, `case_html_mismatch`: 렌더링 오류가 발생했거나, 의도된 변경 사항일 경우, 예시들을 `--update`로 수정하고 버전 업그레이드를 진행합니다.

## 알 수 없는 유형 보존

그 사람을 모르는 호스트는 결코 그 사람을 상상하지 않습니다.

- `validate`이 노드에서 `type_unknown`를 보고, 문서는 유효하지 않으며, `render`는 아무것도 그리지 않습니다: 페이지는 절반으로 그리지 않습니다;
- 이전 콘텐츠 편집자는 `sf-editor-content` ([콘텐츠 편집기](/ko/pro/editor/editor-content/))에 존재하지 않는 요소를 "기본 요소"로 표시하고, 해당 데이터와 바이트 슬롯을 바이트 단위로 저장하고, 단순히 이동하거나 삭제합니다. 텍스트 편집기도 유사하게, 알 수 없는 내장 요소를 처리합니다.
- 알 수 없는 유형은 그대로 보존합니다. 호스트가 문서에서 노드를 잃기 전에 검증으로 해당 유형을 확인할 수 있습니다.

따라서 블록이없는 호스트가 블록을 경험하고 저장할 때 변경되지 않고 돌아갑니다. 검사는 실행 환경에서 이것을 요구합니다 : 블록이없는 호스트는 전체 예제 문서를 제거합니다 (`unknown_not_refused`, `unknown_drawn`), 슬롯 내부의 알려지지 않은 블록 유형은 동일하게 제거되고 도착한 것처럼 유지됩니다 (`unknown_child_accepted`, `unknown_child_drawn`, `unknown_child_changed`), 렌더는 각 구멍을 바이트 (`renderer_mutates_node`)로 남겨 둡니다.

## 템플릿과 생성기

`node kits/block/new.mjs <제품>.<이름> <폴더>`은 `kits/block/template/` 템플릿(`product.block-name` 블록)을 새 폴더에 복사합니다. 파일의 유형과 렌더러 이름, 라벨 키, 필드 소유자, 리소스 이름(`<제품>/<이름>`), 클래스 이름을 새 블록에 맞게 바꿉니다. SIMAI Framework 네임스페이스를 사용할 수 없으며(`block_namespace_reserved`), 비어 있지 않은 폴더를 덮어쓰지 않습니다(`block_folder_not_empty`). 이후 스키마, 필드, 문자열, HTML을 수정하고 검증 사례를 작성한 뒤 검사에 통과할 때까지 확인합니다.

## 검증

`node kits/block/check.mjs <블록의 폴더>`는 자신의 환경에서 5 그룹을 시작 Composition SIMAI 프레임 워크 :

| 그룹 | 무엇을 확인하는가 |
|:---|:---|
| `manifest` | `type.json` 발표된 방식에 따라, 검증 키워드를 가진 폐쇄된 이름 공간, `editor.json` 를 통해, 그리고 필드 유형 `validateEditorManifest` |
| `renderer` | `renderer.mjs` 기능을 수출; 등록없이 유형은 아무것도 그리지 않고, 등록 후 그의 `id`와 슬롯으로 블록을 그립니다. |
| `form` | 각각의 필수적인 스칼라에는 필드가 있으며, 각 노드에 대한 템플릿이 생성됩니다. 각 제안된 값은 문서를 유효하게 유지합니다. 단어들 |
| `output` | 각 규칙의 조합 예제를 위한 모든 확인: `valid`, HTML, 진단, 리소스; 모든 출력과 모든 부정적인 값은 안전하게 표시됨 |
| `unknown` | 불안정성 규칙 위 |

실행할 수 없는 그룹이 나타나고 (`SKIP`, 이유 포함), 블록이 통과되지 않습니다. 경고 (`WARN`)는 추가해야 할 내용을 명시합니다: 필드가 없는 파라미터, 예시를 보여주지 않는 선택 옵션, 블록이 거부하는 예시의 부재.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

종료 코드: 0은 블록이 완료되었음을 나타내고, 1은 블록이 완료되지 않았음을 나타내며, 2는 검사 실행에 실패했을 경우를 나타냅니다. 데이터 세트 테스트 (`tests/block-author-kit.test.mjs`)는 예시, 템플릿 및 예시의 손상된 복사본을 사용하여 검사를 실행합니다.

## 참고 항목

- [자신의 유형](/ko/guide/layouts/reference/custom-type/) - 유형 및 렌더 등록.
- [유형의 마니페스트](/ko/guide/layouts/reference/type-manifest/) - 필드 `simai.composition.type-manifest`.
- [진단](/ko/guide/layouts/reference/diagnostics/) - 문서 오류 코드를 읽는 방법.
- [GitHub에서 블록 작성자 세트](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) - 템플릿, 발전기 및 검사.
- [GitHub에서 블록의 예](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) — `sample.quote` 그리고 `sample.cards`.
