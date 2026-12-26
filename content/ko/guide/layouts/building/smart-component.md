---
title: "레이아웃의 스마트 컴포넌트"
description: "스마트 컴포넌트에 선언적 계약을 정의해 레이아웃의 노드 유형으로 사용합니다."
---

# 레이아웃의 스마트 컴포넌트

이 절에서는 스마트 컴포넌트를 레이아웃의 노드로 등록하는 방법과 렌더링할 때 생성되는 HTML을 살펴봅니다.

## 레이아웃의 스마트 컴포넌트와 복합 컴포넌트

스마트 컴포넌트는 선언적 계약을 통해 레이아웃의 노드 유형이 됩니다. 여기서는 레이아웃에 통합하는 방법을 설명합니다. 컴포넌트의 동작, 이벤트, 상태, 호스트 포트는 [컴포넌트 조합](/ko/guide/smart-components/assemblies/)과 [서버 데이터](/ko/guide/smart-components/data/)를 참고하세요.

레퍼런스에 등재된 컴포넌트라도 레이아웃 슬롯에 삽입하려면 검증을 마친 선언적 계약이 공개되어 있어야 합니다.

## 선언적 계약

스마트 컴포넌트를 레이아웃에 삽입하려면 **선언적 계약을 공개해야 합니다**. 컴포넌트 매니페스트의 `composition.declarative`에 유형 이름, 허용할 설정, 슬롯, 렌더러, 리소스를 정의합니다. Framework는 이 정의로 조립에 사용할 유형 매니페스트를 생성합니다(`compositionTypeFromSmartManifest`).

필수 필드는 `standard`, `type`, `mode`, `profiles`, `props`, `slots`, `renderer`, `assets`입니다. 선택 필드는 `presentation`, `data`, `events`, `persistence`, `host_port`입니다. 마지막 필드는 애플리케이션과의 접점을 정의합니다([포트와 검증 항목](/ko/guide/standards/ports/)).

계약에는 다음 규칙이 적용됩니다.

- `props`에는 `composition.declarative.props`에 열거된 설정만 넣을 수 있습니다. 각 설정은 컴포넌트 매니페스트의 `inputs`에도 선언되어 있어야 합니다. 그 밖의 설정은 컴포넌트의 HTML 속성으로 사용할 수 있더라도 `schema_additional_property` 오류로 거부됩니다.
- 설정값의 타입은 매니페스트에 선언한 속성 타입과 일치해야 합니다. 문자열 속성은 `"size": "1"`처럼 작성합니다. 숫자 `1`을 전달하면 `schema_enum` 오류가 발생합니다. 불리언 속성은 `true` 또는 `false`로 작성합니다.
- 표의 행과 열처럼 애플리케이션이 제공하는 데이터는 컴포넌트 고유의 데이터 계약으로 정의합니다. HTML 속성으로 지정하지 않습니다.
- 이벤트는 매니페스트의 `events`에 선언된 것 중에서 명시적으로 열거합니다.

Framework 배포본에서는 버튼(`smart.button`)이 선언적 계약을 공개합니다. 제품 패키지의 컴포넌트는 각자의 매니페스트에 계약을 공개합니다. 예를 들어 `pro` 패키지의 표는 `smart.data-view` 유형이며 `columns`와 `rows` 데이터를 사용합니다. 현재 지원 항목은 매니페스트의 `composition.declarative`에서 확인하세요. 파일 경로는 `ui` 배포본에서 `distr/smart/<폴더>/smart.manifest.json`, 패키지에서 `src/smart/<폴더>/smart.manifest.json`입니다.

문서의 `smart.button` 노드에 지정할 수 있는 설정은 `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle`, `aria-label`입니다. 각 값은 [버튼 속성](/ko/smart/actions/buttons/)과 같습니다. 버튼의 모양은 `appearance`로 지정합니다. 이전 이름인 `type`은 지원 목록에 없으므로 레이아웃 문서에 사용하지 마세요.

## 스마트 노드의 HTML 렌더링

다음은 버튼 노드입니다.

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "문의하기", "native-type": "button"}
}
```

이 유형의 렌더러는 사용자 정의 요소(`custom-element`)를 사용합니다. 노드는 `<sf-button native-type="button" text="문의하기">` 태그가 되고, 각 설정은 값을 이스케이프한 속성이 됩니다. `render()`는 선언된 리소스(`smart/button`)를 리소스 목록에 추가하고, 브라우저에서 활성화할 노드를 `hydration` 목록에 기록합니다. Loader는 페이지의 다른 스마트 컴포넌트와 같은 방식으로 이 노드를 활성화합니다.

`smart.button`은 내장 유형에 포함되지 않으므로 레지스트리에 추가해야 합니다. 내장 유형에 버튼 유형을 더한 레지스트리는 `extendRegistry`로 구성합니다. 배포본에는 버튼의 코드와 함께 매니페스트가 들어 있습니다.

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

이 예제의 문서 `doc`에는 제목과 두 개의 열을 가진 섹션이 있습니다. 첫 번째 열에는 문단을, 두 번째 열에는 위의 버튼 노드를 배치합니다.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ko",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "회사 소개"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "인터페이스를 만듭니다."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "문의하기", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

이 문서를 렌더링한 `result.html`은 다음과 같습니다.

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">회사 소개</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">인터페이스를 만듭니다.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="문의하기"></sf-button></div></div></div></div></section></main>
```

스마트 노드의 속성은 알파벳순으로 출력됩니다. 노드의 속성을 키 기준으로 정렬해 표준화하므로 원본에 어떤 순서로 적든 `native-type`이 `text`보다 먼저 나옵니다. 명시적으로 지정한 속성은 기본값과 같아도 출력됩니다.

`result.assets`는 `["composition/layout", "smart/button"]`이고, `result.hydration`은 `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`입니다.

페이지에 `result.html`을 삽입하면 Loader가 `<sf-button>`을 찾아 버튼을 로드합니다. 조립 문서에서 버튼은 항상 스마트 노드입니다. 내장 유형에는 CSS 클래스만 사용하는 버튼이 없으므로 이 문서를 표시하는 페이지에는 Loader가 필요합니다. 클래스 기반 버튼(`<button class="sf-button …">`)은 [사용자 정의 유형](/ko/guide/layouts/reference/custom-type/)의 렌더러로만 출력할 수 있습니다. 요소 등록을 기다려야 하는 코드에서는 `SF.whenDefined('sf-button')` 또는 `customElements.whenDefined('sf-button')`를 사용하세요([로더 이벤트](/ko/guide/connection/loader/#로더-이벤트)). 버튼에는 별도의 전용 이벤트가 없습니다. 마우스 클릭과 키보드로 버튼을 누르는 동작은 모두 표준 `click` 이벤트를 발생시키므로 공통 부모에 이벤트를 위임하면 됩니다.

`createRegistry(목록)`는 전달한 목록을 전체 레지스트리로 사용합니다. 버튼 유형만 포함하면 `layout.page`를 인식하지 못해 문서 검증에서 `type_unknown` 오류가 발생합니다. 내장 유형에 사용자 정의 유형을 추가하려면 `extendRegistry`를 사용하세요.

문서에는 JavaScript 이벤트 처리기를 넣지 않습니다. 컴포넌트는 이벤트로 동작을 알리고 프로젝트가 후속 처리를 결정합니다([스마트 컴포넌트](/ko/guide/smart-components/)).

## 함께 보기

- [컴포넌트 조합](/ko/guide/smart-components/assemblies/)과 [서버 데이터](/ko/guide/smart-components/data/)에서 복합 컴포넌트, 라우트, 호스트 포트를 살펴보세요.
- [내장 유형](/ko/guide/layouts/introduction/levels/#내장-유형)에서 `layout.scope`를 확인하세요.
- [규격 찾기](/ko/guide/layouts/reference/specification/)에서 Composition Routing 규격을 확인하세요.
