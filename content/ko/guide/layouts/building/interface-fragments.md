---
title: "인터페이스 조각"
description: "페이지의 이름 있는 영역에 복합 스마트 컴포넌트를 배치하고, 포트와 접근 권한, URL 키, 리소스 예산을 선언합니다."
---

# 인터페이스 조각

업무 화면은 파일 목록, 폴더 트리, 알림 수, 레코드 카드 같은 **인터페이스 조각**으로 구성할 수 있습니다. 각 조각은 `content`처럼 이름이 있는 페이지 영역에 배치한 복합 스마트 컴포넌트입니다. 애플리케이션과는 정확히 하나의 호스트 포트를 통해 통신하고, 이웃 조각과는 공개된 컴포지션 포트를 통해 통신합니다. 인터페이스 조각은 페이지나 템플릿, 자체 동작을 가진 서버 측 삽입물이 아닙니다. 조립 계획에서 재사용하는 [Recipe 조각](/ko/guide/layouts/building/recipe-templates-and-variants/#recipe-용어)과도 구별하세요. 인터페이스 조각의 규칙은 [`simai.interface-fragment`](/ko/guide/standards/map/#인터페이스-프래그먼트-simai-interface-fragment) 1.0.2에서 정의합니다.

## 조각 연결 방식

각 조각은 다른 조각의 구현을 알 필요가 없습니다.

- 다른 조각의 메서드나 호스트 포트를 호출하거나 DOM에서 해당 조각을 찾지 않습니다.
- 이웃에 알릴 내용은 공개된 출력으로 보내고, 구독하는 값은 선언된 입력으로 받습니다.
- 페이지 전체가 하나의 `layout.scope`이고 조각은 그 안의 연결 끝점입니다. 포트 사이의 라우트는 페이지에서 선언합니다.
- 라우트가 연결하는 두 끝점은 실제로 존재해야 하며 양쪽의 [값 타입](/ko/guide/layouts/reference/value-types/)이 일치해야 합니다.

조각 사이에 전달하는 값은 무엇이 어디에서 바뀌었는지를 알려 줍니다. 실제 레코드 데이터는 전송하지 않습니다. 예를 들어 파일 목록이 식별자와 폴더 정보를 담은 `files-moved`를 보내면, 폴더 트리는 자신의 호스트 포트와 권한으로 필요한 폴더를 다시 읽습니다. 애플리케이션 응답에 포함된 변경 사항도 [페이지 호스트](#페이지-호스트)를 거쳐 같은 방식으로 전달됩니다.

```json
{
  "id": "files-page",
  "type": "layout.scope",
  "props": {"routes": [
    {"id": "moved-to-tree",
     "from": {"endpoint": "files", "port": "moved"},
     "to": {"endpoint": "folders", "port": "moved"}}
  ]}
}
```

## 페이지 호스트

애플리케이션은 포트 응답의 `effects`에 **작업의 파급 효과**를 담아 요청한 작업으로 페이지의 어느 부분이 함께 바뀌었는지 알릴 수 있습니다. 파일을 옮기면 목록뿐 아니라 폴더 트리와 개수도 바뀔 수 있습니다. 이를 발행하는 요소는 `<sf-page-host>`입니다. 이 요소는 `layout.scope` 안의 끝점이며, 페이지가 지원하는 값 타입마다 출력 하나를 갖습니다. 출력 이름에는 버전을 붙이지 않습니다. 사용 가능한 이름은 `record-changed`, `record-removed`, `collection-changed`, `files-moved`, `counter`, `navigation`, `preference-changed`입니다. 호스트는 조각을 직접 호출하지 않습니다. 페이지가 선언한 라우트가 변경 사항을 전달합니다.

```html
<sf-composition-scope data-sf-routes='[{"id": "files-refresh",
    "from": {"endpoint": "host", "port": "collection-changed", "value": "collection-changed.v1"},
    "to": {"endpoint": "files", "port": "changed", "value": "collection-changed"}}]'>
  <sf-page-host data-sf-endpoint="host"></sf-page-host>
  <sf-fragment data-sf-fragment="shop.file-list">
    <shop-file-list data-sf-endpoint="files"></shop-file-list>
  </sf-fragment>
</sf-composition-scope>
```

보통 서버가 컴포지션 문서로부터 영역의 마크업을 생성합니다. 위 코드는 생성된 결과입니다. `<sf-page-host>`는 화면에 보이지 않으며 입력 포트가 없습니다. 라우트 양쪽에는 각각의 포트에 선언된 형식대로 타입을 적습니다. 예를 들어 호스트의 출력은 이전 표기인 `collection-changed.v1`을 쓰고 파일 목록은 버전 없는 이름을 쓸 수 있습니다. 둘은 같은 타입이므로 유효한 라우트입니다([타입 이름](/ko/guide/layouts/reference/value-types/#타입-이름)).

파급 효과는 `{type, value}`의 목록입니다. `type`에는 `record-changed`처럼 버전 없는 이름을 사용합니다. 이전 표기인 `record-changed.v1`의 호환 기한은 2026년 12월 1일이며, 호환 기간에는 같은 출력으로 전달됩니다. `SF.Composition.publishEffects(effects, {origin})`은 `origin` 요소가 속한 `sf-composition-scope` 안에서 호스트를 찾습니다. 보통 응답을 받은 조각을 `origin`으로 전달합니다. 이를 생략했거나 해당 요소가 영역 밖에 있으면 페이지의 유일한 호스트를 사용합니다.

```js
const answer = await host.raise('files.move', payload, {signal});
const {published, refused} = SF.Composition.publishEffects(answer.effects ?? [], {origin: fileList});
```

각 항목은 해당 타입에 따라 개별적으로 검증됩니다. 값이 잘못되었거나 호스트가 발행하지 않는 타입이면 해당 항목만 거부하고 나머지는 전달합니다. 반환값은 `{published, refused}`입니다. `published`는 발행한 타입 목록이고 `refused`는 `{type, reason}` 목록입니다. `reason`은 `type_not_published`, `value_invalid`(`message` 포함), 또는 호스트가 없거나 여러 개일 때의 `no_page_host`입니다. 호스트는 거부된 항목을 `detail: {refused}`가 담긴 `sf-page-host-refused` 이벤트로 알립니다. `<sf-page-host>` 요소 자체에도 같은 기능의 `publish(effects)` 메서드가 있습니다.

## 조각 설명자

각 조각은 `"schema": "simai.interface-fragment.v1"`이 지정된 JSON **설명자**를 공개합니다. 여기에는 조각이 주고받는 값과 실행에 필요한 조건을 빠짐없이 선언합니다.

```json
{
  "schema": "simai.interface-fragment.v1",
  "id": "shop.order-list",
  "element": "shop-order-list",
  "regions": ["content"],
  "port": {"standard": "simai.composite-host-port", "version": "1.0.4"},
  "outputs": {
    "changed": {"value": "record-changed", "summary": "목록에서 주문이 변경되었습니다."}
  },
  "inputs": {
    "removed": {"value": "record-removed", "summary": "목록에서 주문을 제거합니다."}
  },
  "operation": "orders.read",
  "url_state": ["status", "page"],
  "budget": {"kb": 40, "first_answer_ms": 300}
}
```

| 필드 | 의미 | 규칙 |
|:---|:---|:---|
| `schema` | 형식 식별자 | `simai.interface-fragment.v1` 또는 `simai.interface-fragment`와 `"schema_version": 1`의 조합 |
| `id` | 조각 이름 | 소문자 라틴 문자, 숫자, 하이픈으로 구성된 두 개 이상의 부분을 점으로 구분합니다. 예: `shop.order-list` |
| `element` | 요소 태그 | 하이픈이 포함된 사용자 정의 요소 이름. 예: `shop-order-list` |
| `regions` | 조각을 배치할 수 있는 페이지 영역 | 서로 다른 이름 1~8개. 소문자로 시작하며 뒤에 소문자, 숫자, 하이픈을 최대 31자까지 쓸 수 있습니다. |
| `port` | 호스트 포트 표준과 버전 | `{standard, version}`. 버전은 `1.0.4`처럼 전체 번호를 적습니다. |
| `outputs` | 출력 포트 | 최대 16개. 각 포트의 `value`는 지원 목록의 값 타입이며 버전 없는 이름(`record-changed`)을 사용합니다. 이전 표기(`record-changed.v1`)의 호환 기한은 2026년 12월 1일입니다. `summary`는 최대 1,000자의 설명입니다. |
| `inputs` | 입력 포트 | `outputs`와 같은 규칙을 따릅니다. |
| `operation` | 조각을 표시하는 데 필요한 접근 권한을 나타내는 작업 | 소문자로 시작하며 뒤에 소문자, 숫자, 점, 밑줄, 콜론, 하이픈을 최대 127자까지 쓸 수 있습니다. |
| `url_state` | 조각이 소유하는 URL 키 | 중복 없이 최대 16개. 소문자로 시작하며 뒤에 소문자, 숫자, 밑줄, 하이픈을 최대 63자까지 쓸 수 있습니다. |
| `budget` | 리소스 예산 | `kb`는 공통 기반을 제외한 추가 용량(0~2,048KB), `first_answer_ms`는 첫 응답까지의 시간(0~10,000ms)입니다. |

표의 필드는 모두 필수이며, 목록에 없는 필드는 오류로 처리합니다. 입력과 출력 포트에 허용되는 키는 `value`와 `summary`뿐입니다.

## 설명자 검증

`SF.Composition.checkFragmentDescriptor(descriptor)`는 발견한 문제의 목록을 반환합니다. 빈 목록이면 설명자가 유효합니다. 함수는 값을 수정하거나 타입을 변환하지 않습니다. `distr/core/js/composition/index.mjs` 모듈에서도 같은 함수를 제공하므로 패키지 검사, 페이지, 테스트에 동일한 규칙을 적용할 수 있습니다. 형식 식별자는 `SF.Composition.FRAGMENT_DESCRIPTOR_SCHEMA`에 있습니다. 스키마 1.2.0은 `ui` 배포본의 `distr/core/contracts/interface-fragment.v1.schema.json`에 포함되어 있습니다.

```js
SF.Composition.checkFragmentDescriptor(descriptor); // []

SF.Composition.checkFragmentDescriptor({
  ...descriptor,
  regions: [],
  inputs: {removed: {value: 'files.v9', summary: '주문을 제거합니다.'}},
  script: 'init.js'
});
// [
//   'script: undeclared',
//   'regions: one to eight region names',
//   'inputs.removed: unknown value type files.v9'
// ]
```

패키지를 출시하기 전에 각 설명자를 검사합니다. 설명자가 유효해야 조각을 페이지에 배치할 수 있습니다.

## 조각의 오류 경계

페이지에서 조각을 `<sf-fragment>`로 감싸면 **오류 경계**가 생깁니다. 조각 하나가 실패해도 다른 조각은 계속 작동합니다.

```html
<sf-fragment data-sf-fragment="shop.order-list" load-timeout="10000">
  <shop-order-list data-sf-endpoint="orders"></shop-order-list>
</sf-fragment>
```

다음 경우에는 오류 경계가 해당 위치의 조각을 재시도 버튼이 있는 오류 상태(`<sf-empty-state kind="error">`)로 교체합니다.

- 내부 스마트 컴포넌트의 렌더링이 실패한 경우입니다. 컴포넌트는 `detail: {phase, message, element}`가 담긴 `sf-component-error` 이벤트와 `data-sf-error` 속성으로 이를 알립니다. 오류는 콘솔에도 기록됩니다.
- 오류 경계 안의 첫 번째 사용자 정의 요소인 조각 요소가 `load-timeout`밀리초 안에 등록되지 않은 경우입니다. 기본값은 10,000입니다.

제거된 조각의 라우트와 이벤트 리스너는 해제되지만 다른 조각과 그 라우트는 그대로 작동합니다. 오류 경계에는 `data-sf-fragment-state="error"`가 설정되고 `detail: {fragment, phase, message}`가 담긴 `sf-fragment-error` 이벤트가 발생합니다. `fragment`는 `data-sf-fragment`의 값이고 `phase`는 `render` 또는 `load`입니다. 재시도 버튼을 누르면 원래 마크업을 복원해 조각을 다시 시작하고 `detail: {fragment}`가 담긴 `sf-fragment-retry` 이벤트가 발생합니다. 오류 제목은 페이지 언어에 맞춰 표시됩니다.

## 상태, 접근 권한과 URL

- **다섯 가지 상태.** 조각은 다른 스마트 컴포넌트처럼 로딩, 데이터 있음, 데이터 없음, 접근 거부, 오류 상태를 표시합니다. 로딩 중에는 영역을 비워 두지 않고 그 안에 [스켈레톤](/ko/guide/smart-components/first-paint/#스켈레톤)을 표시합니다.
- **오류 격리.** 로딩이나 렌더링에 실패한 조각은 같은 위치에서 재시도할 수 있는 오류 상태로 교체됩니다([조각의 오류 경계](#조각의-오류-경계)).
- **배치 전 권한 확인.** 사용자가 `operation`을 수행할 권한이 없으면 조각을 배치하지 않거나 접근 거부 상태로 표시합니다. 호스트가 거부할 작업의 컨트롤은 노출하지 않습니다.
- **URL에 상태 저장.** 폴더, 필터, 선택한 레코드처럼 공유하거나 다시 열어야 하는 상태는 `url_state`에 선언한 키로 URL에 저장합니다. 한 페이지의 두 조각이 같은 키를 소유할 수 없습니다.
- **페이지에서 제거될 때.** [페이지 영역을 교체할 때](/ko/guide/layouts/building/region-navigation/) 제거되는 조각은 연결을 해제하고 자신의 라우트, 리스너, 타이머를 정리합니다.

## 예산과 버전

패키지 검사에서 설명자에 명시한 예산을 측정합니다. 예산을 초과하는 조각은 검사를 통과하지 못합니다. 각 영역에는 그 안의 조각에 필요한 리소스를 로드하며, 이미 페이지에 있는 리소스는 다시 요청하지 않습니다.

설명자는 포트의 버전 정책을 따릅니다. 부 버전에서는 선택적 출력, 입력, URL 키만 추가할 수 있습니다. 기존 항목을 삭제하거나 이름 또는 값 타입을 바꾸려면 주 버전을 올려야 합니다.

## 함께 보기

- [레이아웃의 복합 컴포넌트](/ko/guide/layouts/building/composite-smart-component/)에서 복합 컴포넌트를 레이아웃 유형으로 사용하는 방법을 살펴보세요.
- [라우트 값의 타입](/ko/guide/layouts/reference/value-types/)에서 타입 목록과 거부 규칙을 확인하세요.
- [페이지 영역 간 탐색](/ko/guide/layouts/building/region-navigation/)에서 전체 페이지를 다시 로드하지 않고 콘텐츠 영역을 교체하는 방법을 확인하세요.
- [서버 데이터](/ko/guide/smart-components/data/)에서 조각의 호스트 포트를 살펴보세요.
- [인터페이스 조각 표준(`simai.interface-fragment`)](/ko/guide/standards/map/#인터페이스-프래그먼트-simai-interface-fragment)에서 표준 요구 사항을 확인하세요.
