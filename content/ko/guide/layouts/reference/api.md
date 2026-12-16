---
title: "빌드 및 렌더링 API"
description: "브라우저의 SF.Composition과 ui 배포본의 ESM 모듈로 Recipe를 빌드하고 Document를 검증하고 렌더링합니다."
---

# 빌드 및 렌더링 API

브라우저에서는 `SF.Composition`을 사용합니다. 서버에서는 `ui` 배포본의 ESM 모듈(`distr/core/js/composition/index.mjs`)을 가져오세요. 이 모듈은 `SF.Composition`의 각 멤버를 같은 이름으로 내보내며 객체 자체를 기본 내보내기로 제공합니다. 서버에서 Framework 소스 저장소를 참조할 필요가 없습니다.

| API | 동작 | 반환값 |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | Recipe의 참조를 해석해 문서를 조립합니다. | Promise: `document`, `dependencyReceipt`, `trace`, `diagnostics` |
| `validate(document, registry, options)` | Document를 동기적으로 검증합니다. | `valid`, `diagnostics` |
| `normalize(document, registry, options)` | 검증한 문서를 정규형으로 변환합니다. | Promise: `document`, `digest`, `dependencies`(리소스와 바인딩), `diagnostics` |
| `render(document, context)` | 문서를 검증하고 정규화한 뒤 렌더링합니다. | Promise: `html`, `assets`, `hydration`, `digest`, `diagnostics` |
| `extendRegistry(manifests, renderers)` | 내장 유형에 전달한 유형을 추가합니다. | 레지스트리 |
| `createRegistry(manifests, renderers)` | 전달한 매니페스트만으로 레지스트리를 구성합니다. | 레지스트리 |
| `BUILTIN_TYPE_MANIFESTS` | 내장 유형 목록을 제공합니다. | 내장 유형의 매니페스트 |
| `checkPortValue(type, value)` | [라우트 값의 타입](/ko/guide/layouts/reference/value-types/)에 따라 포트 값을 검증합니다. | 동결된 복사본을 반환하거나 `TypeError`를 던집니다. |
| `VALUE_TYPES` | 허용되는 값 타입을 열거합니다. | 각 타입의 `summary`, `schema`, `check` |
| `checkFragmentDescriptor(descriptor)` | [조각 설명자를 검증](/ko/guide/layouts/building/interface-fragments/#설명자-검증)합니다. | 문제 목록. 비어 있으면 유효합니다. |
| `publishEffects(effects, {origin})` | 포트 응답의 효과를 [페이지 호스트](/ko/guide/layouts/building/interface-fragments/#페이지-호스트)인 `<sf-page-host>`의 출력으로 발행합니다. | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | 스마트 컴포넌트 매니페스트의 [선언적 계약](/ko/guide/layouts/building/smart-component/#선언적-계약)에서 유형 매니페스트를 만듭니다. | 유형 매니페스트 |

브라우저에서 모듈은 `sf-composition-scope`, `sf-page-host`, `sf-fragment` 요소를 자동으로 정의합니다. 각 요소를 정의하는 함수인 `defineCompositionScope()`, `definePageHost()`, `defineFragmentBoundary()`도 모듈에서 내보냅니다. 이 중 `SF.Composition`에 포함된 함수는 첫 번째뿐입니다. 세 함수는 요소 레지스트리(기본값 `customElements`)를 인수로 받으며 이미 정의된 요소를 다시 정의하지 않습니다.

다음은 Recipe에서 HTML을 얻는 예제입니다.

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // 제품이 제공하는 사이트 범위
  inputs,            // simai.composition.inputs 스냅샷
  ports,             // {readReference, readInput} — 제품이 구현하는 소스 읽기 함수
  registry,          // 사용자 정의 유형이 있을 때 사용하는 유형 레지스트리
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

각 인수와 결과는 다음과 같이 사용합니다.

- `ports`는 **소스를 읽는 포트**입니다. 제품이 포트를 구현하고 접근 권한을 확인합니다. 스마트 컴포넌트의 호스트 포트와 용도가 다르며 라우팅 포트도 `compositionPorts`로 따로 전달합니다.
- `registry`를 생략하면 내장 유형만 검증할 수 있습니다. 사용자 정의 유형이나 스마트 노드가 있으면 `extendRegistry([...])`로 내장 유형과 추가 유형을 함께 등록해 검증과 렌더링에 사용하세요. `createRegistry(list)`에는 전달한 목록만 들어갑니다. 내장 유형을 빼면 `layout.page` 등도 `type_unknown` 오류가 발생합니다. 내장 매니페스트는 `SF.Composition.BUILTIN_TYPE_MANIFESTS`에 있습니다. `extendRegistry(list)`는 `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...list])`와 같습니다.
- `render()`는 검증과 정규화를 수행합니다. 유효하지 않은 문서는 `html`이 비어 있고 `diagnostics`에 이유가 기록됩니다. 렌더링 전에 `validate()`와 `normalize()`를 따로 호출할 필요는 없습니다.
- `render()`는 `crypto.subtle`로 `digest`를 계산합니다. 브라우저에서는 HTTPS 또는 localhost 같은 보안 컨텍스트에서 사용할 수 있습니다. localhost 이외의 주소에서 일반 HTTP를 사용하면 `render()`가 `composition_crypto_unavailable` 오류를 던집니다. 어떤 노드의 렌더러가 없으면 해당 노드를 건너뛰고 `renderer_unavailable`을 기록합니다. 진단 항목이 하나라도 있는 결과는 게시하지 마세요.
- `render()` 결과의 `assets`는 HTML이 사용하는 리소스입니다. 스마트 노드에는 `smart/<이름>`, 열에는 `composition/layout`이 들어갑니다. 페이지에 Loader가 있으면 태그를 보고 스마트 컴포넌트를 자동으로 불러옵니다. Loader가 없을 때 `smart/<이름>`은 배포본의 `distr/smart/<이름>/` 폴더에 해당합니다. `composition/layout`이라는 파일은 없습니다. 열 그리드는 [내장 유형](/ko/guide/layouts/introduction/levels/#내장-유형)에서 설명하는 대로 `core.css`의 SIMAI Framework 유틸리티로 표시합니다.
- 제품이 구현하는 `resolveRecipe()`의 `ports`는 접근 권한을 확인한 후 입력과 지정된 버전의 템플릿을 읽습니다. 렌더러는 이 데이터를 다시 조회하지 않습니다.

## render() 컨텍스트

`render(document, context)`의 두 번째 인수에는 다음 키를 지정할 수 있습니다.

| 키 | 용도 |
|:---|:---|
| `registry` | `extendRegistry()` 또는 `createRegistry()`로 만든 유형 레지스트리입니다. 생략하면 내장 유형만 사용할 수 있습니다. |
| `options` | 검증 및 정규화 설정입니다. `limits`로 기본 한도를 바꾸고, `supportedExtensions`에 처리기가 이해하는 필수 확장을 지정합니다. `ports`는 `layout.scope`용 라우팅 포트 매니페스트입니다. `unknown`은 미등록 유형을 처리하는 방법입니다. 기본값 `'refuse'`에서는 `type_unknown` 때문에 검증이 실패합니다. 편집기 캔버스용 `'placeholder'`에서는 이를 경고로 처리하고 데이터와 영역 대신 유형 이름을 표시하는 `.sf-composition-unknown` 요소를 렌더링합니다. 캔버스처럼 이미 주 영역이 있는 페이지에 문서를 삽입할 때는 `embedded`를 `true`로 설정하세요. 그러면 `layout.page`와 주 `layout.region`이 `data-sf-composition-landmark="main"` 속성을 가진 일반 요소로 렌더링되어 페이지에 `<main>`이 하나만 남습니다. 기본값은 `false`이며 불리언이 아닌 값은 오류입니다. |
| `resolveBinding` | 선택 함수 `(binding, {document, node})`입니다. 렌더러는 바인딩의 `target`을 키로 사용해 `resolvedBindings`에서 결과를 읽습니다. |
| `resolveSource` | 이미지를 직접 저장하는 호스트의 선택 함수 `(src, {node})`입니다. 문서는 `content.figure`나 `content.media`에 호스트의 리소스 이름(예: `media:<id>`)을 저장하고, 함수는 렌더링할 때 주소를 반환합니다. 문서의 URL 규칙을 적용하며 페이지와 출처가 같은 `blob:` 주소도 허용합니다. 유효하지 않은 주소는 표시하지 않고 `diagnostics`에 `unsafe_url`을 기록합니다. |
| `media` | 문서 포트의 미디어 참조를 처리하는 선택 함수 `(ref, {node, field})`입니다. `content.figure`와 `content.media`의 `src`, `content.file`의 `href`에는 `media:<id>` 참조를 저장할 수 있습니다. 함수가 없어도 문서는 유효합니다. 함수가 반환하는 주소에는 같은 URL 규칙이 적용됩니다. 함수나 주소가 없으면 블록은 자리 표시자로 그려집니다. 이미지는 원래 비율(비율이 없으면 16:9)의 빈 영역으로, 파일은 링크 없는 이름 행으로 표시하며, 이름이 없는 파일은 페이지에 전혀 그리지 않습니다(편집기에서는 빈 이름의 행). 참조 자체는 이름 대신 표시되지 않습니다. 이 경우 `diagnostics`에 `media_unresolved`가 기록되고 페이지 전체가 렌더링됩니다. |

스마트 노드의 언어는 페이지에서 컴포넌트가 직접 결정하므로 컨텍스트에 전달할 필요가 없습니다. `validate(document, registry, options)`와 `normalize(document, registry, options)`에도 같은 `registry`와 `options`를 전달할 수 있습니다.

## result.html을 페이지에 삽입하기

내장 렌더러와 스마트 노드 렌더러는 텍스트와 속성값을 이스케이프합니다. 렌더링 전 검증 단계에서는 위험한 링크 주소(`unsafe_url`)와 `html`, `script` 같은 필드를 거부합니다. 따라서 내장 유형과 스마트 노드에서 나온 `result.html`은 `innerHTML` 등을 통해 페이지에 마크업으로 삽입할 수 있습니다. 이 결과에는 스크립트가 없으며 Loader가 스마트 요소를 활성화합니다.

[사용자 정의 유형](/ko/guide/layouts/reference/custom-type/)의 HTML은 프로젝트의 렌더러가 생성하므로 노드의 데이터도 해당 렌더러에서 이스케이프해야 합니다. 페이지의 콘텐츠 보안 정책(CSP)은 프로젝트에서 설정합니다.
