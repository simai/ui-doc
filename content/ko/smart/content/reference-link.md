---
title: "참조 링크"
description: "실제 주소로 연결하고 경로, 출처 또는 섹션 번호를 링크 옆에 표시합니다."
---

# 참조 링크

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

참조 링크는 실제 주소로 연결하고 그 옆에 경로, 출처, 문서 번호 같은 짧은 정보를 표시합니다. 독자가 이동할 위치를 미리 알아야 할 때 사용하세요. 본문의 일반 링크나 주소 없는 작업에는 필요하지 않습니다.

클래스로 같은 요소를 구현하려면 [참조 링크](/ko/components/content/reference-link/)을 참고하세요. 컴포넌트가 사용하는 클래스로 JavaScript 없는 정적 마크업도 작성할 수 있습니다.

## 예제

:::example {id="smart-components/reference-link/overview" label="카드형 링크와 테두리 없는 링크"}
:::

## 마크업

링크에는 레이블과 주소가 필요합니다.

```html
<sf-reference-link label="가이드" text="ui.simai.io/ru/guide/" href="https://ui.simai.io/ru/guide/"></sf-reference-link>
```

`label`는 보이는 링크 텍스트입니다. 동작보다 목적지를 구체적으로 적으세요. `text`는 경로, 도메인, 섹션 번호 등 옆에 표시할 정보입니다. 이동 가능한 링크에는 `href`가 필수입니다. 생략하면 레이블만 표시합니다. `label` 및 `text` 슬롯으로 레이블과 부가 정보를 마크업으로 바꿀 수 있습니다.

`target`로 링크를 열 창을 지정합니다. 기본값은 `_self`입니다. 다른 창을 지정하면 컴포넌트가 `rel="noopener noreferrer"`을 자동으로 추가합니다. `target="_blank"`이면 레이블 뒤에 새 탭 아이콘이 나타나고, 접근 가능한 이름에 페이지 언어로 ‘(새 탭에서 열림)’이 추가됩니다.

## 변형

### 테두리 없음

`appearance` • 기본값 `card` • [참조 문서](#속성)

`appearance`로 모양을 선택합니다.

- `card` — 배경, 테두리, 안쪽 여백이 있는 기본 링크입니다.
- `plain` — 텍스트 너비만 차지하는 링크입니다. 레코드 카드의 필드나 표 셀처럼 이미 테두리가 있는 곳에 사용하세요.

:::example {id="smart-components/reference-link/plain" label="모양 card 및 plain"}
:::

### 아이콘

`icon` • 기본값 `arrow_forward` • [참조 문서](#속성)

`icon`는 레이블 앞의 아이콘입니다. 기본값은 `arrow_forward` 화살표입니다. 별도 레이블 옆에 표시할 때 `icon=""`를 빈 값으로 지정하면 아이콘을 숨깁니다.

:::example {id="smart-components/reference-link/icon" label="아이콘"}
:::

### 크기

`size` • [참조 문서](#속성)

`size`(`1/2`, `1`, `2`)로 링크를 해당 크기의 양식 요소와 같은 높이로 만들어 필드와 한 줄에 배치합니다.

:::example {id="smart-components/reference-link/sizes" label="크기 1/2, 1 및 2"}
:::

### 텍스트 한 줄에 맞추기

`line` • [참조 문서](#속성)

`line`(`1/2`, `1`, `2`)는 테두리 없는 링크의 높이를 해당 크기의 텍스트 한 줄에 맞춥니다. 표 셀에 사용할 때 행이 높아지는 것을 방지합니다.

:::example {id="smart-components/reference-link/line" label="텍스트 한 줄에 맞추기"}
:::

## 상태

### 비활성

`disabled`, `href` • [참조 문서](#속성)

`disabled`는 레이블만 표시합니다. 요소는 포커스를 받지 않고 클릭을 무시합니다. 이동할 주소가 없다면 `href`도 제거하세요.

:::example {id="smart-components/reference-link/state-disabled" label="주소 없는 비활성 링크"}
:::

## 동작

### 클릭

`onClick(handler)`는 일반 `click` 이벤트에 핸들러를 등록합니다. 컴포넌트에는 자체 이벤트가 없습니다. 링크를 눌러 보세요. 예제의 핸들러가 이동을 취소하고 주소를 로그에 기록합니다.

:::example {id="smart-components/reference-link/click" label="클릭 핸들러" preview=sandbox log_console=true log_open=false}
:::

## 접근성

- 링크의 접근 가능한 이름은 `label`입니다. 옆에 표시되는 `text`의 정보는 이름에 포함되지 않습니다. 이 정보가 없으면 링크를 이해하기 어려울 때는 두 의미를 담은 `aria-label`을 지정하세요.
- 새 탭에서 열리는 링크(`target="_blank"`)는 이를 직접 알립니다. 링크 이름에 ‘(새 탭에서 열림)’이 추가됩니다.
- 아이콘은 장식용이며 스크린 리더에서 숨깁니다.
- 링크에는 `Tab`로 한 번에 접근하고 `Enter`로 이동합니다. 비활성 링크는 `Tab` 순서에서 제외되며 `aria-disabled="true"`로 표시합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `appearance` | 문자열 | `card` | `card`, `inline`, `plain` | `card`는 테두리, 배경색, 안쪽 여백을 갖춘 블록입니다. 이름을 최대 두 줄로 표시하며 포인터를 올리거나 포커스를 받으면 밑줄이 생깁니다. `inline`는 본문 링크(C147)입니다. 주변의 텍스트 크기를 따르고 문장과 함께 줄바꿈되며 항상 밑줄을 표시합니다. 유형 아이콘(`icon`, 기본값 없음)과 레코드 번호(`text`)는 이름 옆에 차분한 색으로 표시됩니다. `plain`는 레코드 필드나 표 셀 등 블록 안에서 텍스트 너비만 차지하는 링크입니다. 포인터를 올리면 밑줄이 생기고 `line` 또는 `size`를 지정하면 한 줄로 유지하면서 넘친 부분을 말줄임표로 표시합니다. |
| `copy` | 예/아니요 | 아니요 | — | 카드 끝에 ‘링크 복사’ 아이콘 버튼을 표시해 전체 주소를 복사합니다(복사 컴포넌트의 `data-sf-copy` 경로, C48). 카드에서만 사용할 수 있으며 기본적으로 꺼져 있습니다. |
| `disabled` | 예/아니요 | 아니요 | — | 포커스를 받지 않고 이동할 수 없는 링크를 표시합니다. |
| `href` | 문자열 | 비어 있음 | — | 실제 이동 대상입니다. 활성 링크에는 필수입니다. |
| `icon` | 문자열 | `arrow_forward` | — | 이름 앞의 유형 아이콘입니다. 생략하면 카드형, 크기 지정형, 행 안의 링크에는 화살표가 표시되고 본문형(`inline`)에는 아이콘이 없습니다. 빈 값으로 설정하면 모든 형태에서 아이콘을 숨깁니다. |
| `label` | 문자열 | 비어 있음 | — | 목적지를 알려 주는 링크 레이블입니다. |
| `line` | 문자열 | 비어 있음 | 비어 있음, `1/2`, `1`, `2` | 카드 없이 링크 높이를 지정한 텍스트 한 줄에 맞춥니다. 표 셀에 배치할 때 행 높이가 늘어나지 않습니다. |
| `size` | 문자열 | 비어 있음 | 비어 있음, `1/2`, `1`, `2` | 필드 옆이나 표 셀 안에 표시할 링크 크기입니다(예: `1`). 비워 두면 카드 여백을 적용합니다. |
| `state` | 문자열 | 비어 있음 | 빈 값, `missing`, `forbidden` | 대상이 사라진 이유입니다. `missing`는 삭제됨, `forbidden`는 접근 권한 없음을 뜻합니다. 텍스트를 흐리게 표시하고 끊어진 링크 아이콘과 페이지 언어로 된 이유(‘삭제됨’, ‘접근 권한 없음’)를 이름 뒤에 붙입니다. `href` 주소로 이동할 수 없습니다. 빈 값이면 활성 링크입니다. |
| `target` | 문자열 | `_self` | — | 브라우저가 링크를 열 대상입니다. `_blank`는 텍스트 뒤에 `arrow_outward` 아이콘을 붙이고 접근 가능한 이름에 페이지 언어로 ‘(새 탭에서 열림)’을 추가합니다. |
| `text` | 문자열 | 비어 있음 | — | 레이블 옆에 표시할 경로, 출처 또는 번호입니다. 카드와 행에서는 반대쪽 끝에, 본문에서는 이름 뒤에 차분한 색의 레코드 번호로 표시합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블을 대신하는 접근 가능한 이름입니다. 문맥 없이 레이블을 읽을 때 설명이 더 필요한 경우 지정합니다. 비워 두면 레이블이 이름이 됩니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `onClick(handler: function, options?: object\|boolean)` | 객체 | 태그의 `click`에 핸들러를 등록합니다. |

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-reference-link>`, 계약 `smart.reference-link` 버전 `1.3.6` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 링크로 읽습니다. 레이블 또는 `aria-label`를 권장합니다. 키보드 조작은 `Tab`입니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## 함께 보기

- [참조 링크](/ko/components/content/reference-link/) — 클래스를 사용한 동일한 링크.
