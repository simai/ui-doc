---
title: "라우트 값의 타입"
description: "layout.scope 라우트에서 전달할 수 있는 값의 형태, 크기 제한, 검증 오류를 설명합니다."
---

# 라우트 값의 타입

`layout.scope` 라우트로 한 컴포넌트의 출력에서 다른 컴포넌트의 입력으로 보내는 값은 정해진 타입 중 하나여야 합니다. 각 타입에는 스키마와 검증 함수가 있습니다. 검증 함수는 값을 변경할 수 없는 복사본으로 반환하거나 `TypeError`를 던집니다. 타입을 자동으로 변환하지 않습니다. 출력과 입력의 타입이 다르면 라우트가 `route_type_mismatch` 오류로 거부됩니다.

## 타입 이름

`record-ids`, `record-removed`, `collection-changed`처럼 타입 이름에는 버전을 붙이지 않습니다. 예전 표기인 `record-ids.v1`도 같은 타입을 가리킵니다. Composition Routing 1.1.0에서 이전 표기의 지원 기한은 2026년 12월 1일입니다. 이 규칙은 포트 매니페스트, 프래그먼트 설명, 라우트, `static sfPorts`, 포트 응답의 효과에 모두 적용됩니다. 제거 일정은 [변경 기록](/ko/guide/connection/change-lifecycle/#변경-기록)의 `value-types-without-version` 항목을 참고하세요. 라우트는 버전을 제외한 이름을 비교하므로 `record-ids` 출력과 `record-ids.v1` 입력을 연결할 수 있고 그 반대도 가능합니다.

Framework 내장 `sf-table` 매니페스트와 `<sf-page-host>`의 출력은 이전 표기를 사용합니다. 이들과 연결되는 라우트에서는 두 표기를 모두 허용합니다. `SF.Composition.VALUE_TYPES`의 키도 이전 표기입니다.

## 공통 규칙

- 코드, 포트 매니페스트 스키마(`distr/core/contracts/composition-port-manifest.v1.schema.json`), 프래그먼트 설명 스키마 1.2.0(`distr/core/contracts/interface-fragment.v1.schema.json`)은 같은 타입 목록을 사용합니다. 두 스키마 모두 두 가지 표기를 허용합니다. 브라우저에서는 `SF.Composition.VALUE_TYPES`에서 각 타입의 `summary`, `schema`, `check(value)`를 확인할 수 있습니다.
- JSON으로 표현한 값의 크기는 최대 64 KiB입니다. 한도를 넘으면 값 전체를 거부합니다.
- 객체에는 해당 타입이 정의한 키만 넣을 수 있습니다. 추가 키가 있거나 필수 키가 빠지면 검증에 실패합니다.
- 레코드 식별자는 제어 문자가 없는 1~256자의 문자열이거나 JavaScript의 안전한 정수 범위에 있는 정수입니다. 리비전에도 같은 규칙이 적용되지만 문자열 길이는 최대 128자입니다.
- 컬렉션 이름은 제어 문자가 없는 1~128자의 문자열입니다.
- 짧은 레이블(`reason`, 카운터의 `key`)은 영문 소문자로 시작합니다. 그 뒤에는 영문 소문자, 숫자, 마침표, 밑줄, 콜론, 하이픈을 최대 127자까지 쓸 수 있습니다. 예를 들면 `created`, `requests.new`입니다.

## 복합 컴포넌트 안에서 전달하는 값

다음 타입은 한 표에서 선택한 행을 다른 표의 컨텍스트로 사용하는 경우처럼 하나의 작업을 구성하는 여러 부분을 연결합니다.

| 타입 | 값 | 거부 조건 |
|:---|:---|:---|
| `record-ids` | 순서가 있는 레코드 식별자 배열. 최대 1,000개이며 빈 배열은 선택한 항목이 없다는 뜻입니다. | 배열이 아님, 1,000개 초과, 잘못된 식별자, 중복 |
| `record-id` | 레코드 식별자 하나. 선택한 항목이 없으면 `null`입니다. | 잘못된 식별자 |
| `text` | 최대 2,000자의 일반 텍스트. 마크업이나 쿼리로 해석하지 않습니다. | 문자열이 아님, 2,000자 초과 |
| `boolean` | 불리언 `true` 또는 `false` | `0`, `1`, `"true"`를 비롯한 그 밖의 값 |

## 페이지에서 전달하는 값

같은 페이지의 [인터페이스 프래그먼트](/ko/guide/layouts/building/interface-fragments/)끼리는 다음 타입으로 **무엇이 어디에서 바뀌었는지** 알립니다. 원본 데이터는 전송하지 않습니다. 예를 들어 `record-changed`를 받은 프래그먼트는 자신의 접근 권한으로 호스트 포트를 통해 레코드를 다시 읽습니다.

| 타입 | 값의 형태 | 의미 |
|:---|:---|:---|
| `record-changed` | `{collection, id, revision, fields?}` | 레코드가 변경되어 리비전이 `revision`이 되었습니다. 선택 항목인 `fields`에는 변경된 필드의 키를 중복 없이 최대 256개 넣습니다. |
| `record-removed` | `{collection, id}` | 컬렉션에서 레코드가 삭제되었습니다. |
| `collection-changed` | `{collection, reason}` | 컬렉션이 변경되어 목록을 다시 읽어야 합니다. `reason`에는 `created`, `imported`, `reordered`, `settings` 같은 레이블을 씁니다. |
| `files-moved` | `{ids, from, to}` | 파일이 이동했습니다. `ids`에는 서로 다른 식별자를 1~1,000개 넣습니다. `from`과 `to`는 폴더이며 `null`은 루트입니다. |
| `counter` | `{key, value}` | 카운터 값이 변경되었습니다. `key`는 `notifications`, `requests.new` 같은 레이블이고 `value`는 0 이상의 정수입니다. |
| `navigation` | `{url, region}` | 지정한 영역에서 같은 사이트의 경로로 이동합니다. `url`은 경로, `region`은 영역 이름입니다. |
| `preference-changed` | `{key}` | 사용자가 표시 설정을 변경했습니다. `key`는 `SF.Preferences` 키입니다(예: `sf-table/<키>`, `sf-table/*`, `sf-admin-menu/main`). 설정값 자체는 전달하지 않습니다. |

다음 조건에서는 값이 거부됩니다.

- `record-changed`: `revision` 누락, `values` 같은 추가 키, 빈 컬렉션 이름, `fields`의 중복 항목.
- `record-removed`: `id`가 없거나 `id: null`인 경우.
- `collection-changed`: `reason`이 없거나 `Created!`처럼 레이블 규칙에 어긋나는 경우.
- `files-moved`: `ids`가 비어 있거나 중복된 경우, 폴더 값이 식별자 또는 `null`이 아닌 경우.
- `counter`: `value`가 음수나 소수인 경우, `key`에 대문자가 있는 경우.
- `navigation`: 경로는 슬래시 하나로 시작해야 하며 최대 2,048자입니다. 다른 사이트 주소(`https://…`), 스킴을 생략한 주소(`//…`), `javascript:`는 허용하지 않습니다. 영역 이름은 영문 소문자로 시작하며 뒤에는 영문 소문자, 숫자, 하이픈을 최대 31자까지 쓸 수 있습니다.
- `preference-changed`: 빈 키, 공백을 포함한 키, 추가 키 `value`는 허용하지 않습니다. 키 길이는 최대 256자입니다.

## 값 검증

`SF.Composition.checkPortValue(type, value)`는 `sf-composition-scope`가 값을 전달하기 전에 수행하는 것과 동일한 검증을 수행합니다. 성공하면 동결된 복사본을 반환하고 실패하면 `TypeError`를 던집니다. 서버에서도 `distr/core/js/composition/index.mjs` 모듈로 같은 함수를 호출할 수 있습니다.

```js
const moved = SF.Composition.checkPortValue('files-moved', {
  ids: [41, 42],
  from: null,
  to: 'f-2'
});
Object.isFrozen(moved); // true

try {
  SF.Composition.checkPortValue('navigation', {url: '//other.example/', region: 'content'});
} catch (error) {
  error instanceof TypeError; // true: 다른 사이트의 주소
}
```

컴포넌트는 `detail: {port, value}`를 담은 `sf-port-output` 이벤트로 값을 보내고 `sfPortInput(port, value, meta)` 메서드로 받습니다. 요소의 포트와 타입은 `static sfPorts = {outputs, inputs}`에 선언합니다. `sf-composition-scope`는 출력 타입에 따라 값을 검증합니다. 값이 유효하지 않으면 전달을 중단하고 라우트를 오류 상태로 전환합니다.

## 함께 보기

- [역할과 연결](/ko/guide/smart-components/assemblies/#역할과-바인딩)에서 `layout.scope` 라우트를 살펴보세요.
- [인터페이스 프래그먼트](/ko/guide/layouts/building/interface-fragments/)에서 프래그먼트와 입출력 정의를 확인하세요.
- [인터페이스 프래그먼트 표준](/ko/guide/standards/map/#인터페이스-프래그먼트-simai-interface-fragment)에서 `simai.interface-fragment`의 요구 사항을 확인하세요.
- [진단](/ko/guide/layouts/reference/diagnostics/)에서 문서 검증 오류 코드를 확인하세요.
