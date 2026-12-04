---
title: "변경 사항"
description: "‘포장 완료 → 배송 인계’처럼 필드 변경을 텍스트로 보여 줍니다. 문장 안이나 필드 목록에 표시하고 긴 텍스트는 버튼으로 두 블록을 펼칩니다."
---

# 변경 사항

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

필드 변경은 ‘포장 완료 → 배송 인계’처럼 이전 값과 새 값을 보여 줍니다. 이전 값은 옅은 색, 새 값은 본문 색의 굵은 글씨입니다. 한 줄에 두 개의 상자가 생기지 않도록 배지를 쓰지 않고, 오류나 삭제처럼 읽히는 취소선도 쓰지 않습니다. 값이 없으면 ‘비어 있음’으로 표시합니다. 타임라인 이벤트, 로그의 ‘변경’ 열, 알림, 버전 기록에서 사용할 수 있습니다.

## 예제

:::example {id="smart-components/change/overview" label="문장과 목록에서의 표시" preview=sandbox}
:::

## 마크업

필드가 하나이면 `before` 및 `after`에 값을, `label`에 필드 이름을 지정합니다.

```html
<p>안나 코토바가 상태를 변경했습니다
  <sf-change label="상태" before="포장 완료" after="배송 인계"></sf-change></p>
```

한 번에 여러 필드를 수정한 경우 `changes`에 `{label, before, after}` 목록을 전달합니다. 속성에는 JSON을, 스크립트에서는 프로퍼티를 사용하세요. 숫자는 텍스트로 표시하며 `null` 또는 빈 문자열은 ‘비어 있음’으로 표시합니다.

```html
<sf-change layout="list"
  changes='[{"label":"무게","before":"4,2 kg","after":"4,6 kg"},
            {"label":"창고","before":"모스크바 북부","after":"모스크바 남부"}]'></sf-change>
```

표시할 변경이 없으면 아무것도 렌더링하지 않고 요소에 `data-empty` 속성을 설정합니다.

## 변형

### 문장 안에 표시하기

`layout` • 기본값 `inline` • [참조 문서](#속성)

`inline`는 변경 전후 값을 문장 안에 배치합니다. 화살표가 새 값의 첫 단어와 함께 이동하므로 줄 끝에 홀로 남지 않습니다. ‘4.6kg’, 전화번호, 이름처럼 짧은 값은 한 덩어리로 표시하고 긴 값은 일반 텍스트처럼 줄바꿈해 영역을 넘지 않습니다. `show-label`를 지정할 때만 ‘담당자: …’처럼 필드 이름을 표시하세요. 표 셀이나 알림에는 유용하지만 문장 안에서 이미 필드를 언급했다면 생략합니다.

:::example {id="smart-components/change/inline" label="문장 안의 값과 필드 이름" preview=sandbox}
:::

### 목록으로 표시하기

`layout` • 기본값 `inline` • [참조 문서](#속성)

`list`는 한 번에 수정한 여러 필드를 표시합니다. 가장 긴 이름에 맞춘 이름 열과 그 옆의 변경 전후 값으로 구성됩니다. 너비가 24rem 미만이면 이름이 해당 값 위에 놓입니다.

:::example {id="smart-components/change/list" label="한 번에 수정한 필드 네 개" preview=sandbox}
:::

### 긴 텍스트

`reveal` • 기본값 `auto` • [참조 문서](#속성)

80자를 넘는 값은 문장 안에 넣지 않습니다. ‘변경 사항 표시’를 누르면 그 자리에서 ‘이전’과 ‘이후’ 두 블록이 열리고 ‘변경 사항 숨기기’로 닫습니다. `reveal="none"`는 항상 두 값을 문장 안에 표시합니다.

:::example {id="smart-components/change/long" label="펼치기와 한 줄 표시" preview=sandbox}
:::

## 적용

### 변경 확인

[변경 확인](/ko/smart/actions/confirm-change/)도 같은 컴포넌트로 ‘현재 값과 변경 예정 값’을 표시하므로 승인 대기 중인 수정과 타임라인에 기록된 수정이 같은 형태로 보입니다.

:::example {id="smart-components/change-confirm/overview" label="응답 대기 중인 변경" preview=sandbox}
:::

## 접근성

- 화살표는 이미지(`aria-hidden`)입니다. 두 값 사이에 숨겨진 단어를 넣어 스크린 리더가 ‘포장 완료에서 배송 인계로’처럼 읽습니다.
- 목록은 설명 목록(`dl`)입니다. 이름이 용어이며 전후 값 쌍이 설명입니다.
- 펼치기 버튼은 블록의 열림 상태(`aria-expanded`)와 제어할 블록(`aria-controls`)을 알립니다. 블록에는 ‘이전’, ‘이후’ 레이블이 있습니다.
- 빈 값은 ‘비어 있음’으로 읽습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `before` | 문자열 | 비어 있음 | — | 변경 전의 텍스트 값입니다. 빈 값은 ‘비어 있음’으로 읽습니다. 속성으로만 지정합니다(C279). `element.before`는 브라우저의 기본 `ChildNode` 메서드이므로 스크립트와 서버의 `data-sf-settings` 블록은 공통 `changes` 목록으로 전달합니다(단일 변경도 항목 하나의 목록). 블록에 `before`가 있으면 건너뛰고 콘솔 경고를 표시합니다. |
| `after` | 문자열 | 비어 있음 | — | 변경 후의 텍스트 값입니다. 빈 값은 ‘비어 있음’으로 읽습니다. 속성으로만 지정합니다(C279). `element.after`는 브라우저의 기본 `ChildNode` 메서드이므로 스크립트와 서버의 `data-sf-settings` 블록은 공통 `changes` 목록으로 전달합니다(단일 변경도 항목 하나의 목록). 블록에 `after`가 있으면 건너뛰고 콘솔 경고를 표시합니다. |
| `label` | 문자열 | 비어 있음 | — | 필드 이름입니다(예: ‘상태’). `show-label`를 지정할 때만 두 값 앞에 표시합니다. `layout="list"`에서는 각 변경의 이름을 설명 목록의 용어로 사용합니다. |
| `show-label` | 예/아니요 | 아니요 | — | 표 셀이나 알림에서 두 값 앞에 ‘상태: ’와 같은 레이블을 표시합니다. 문장에서 이미 이름을 언급했다면 생략하세요. |
| `layout` | 문자열 | `inline` | `inline`, `list` | `inline`는 ‘포장 완료 → 배송 인계’를 문장 안에 표시하고 화살표를 새 값에 붙입니다. `list`는 이름 열과 전후 값의 설명 목록이며 너비가 24rem 미만이면 이름을 값 위에 표시합니다. |
| `reveal` | 문자열 | `auto` | `auto`, `none` | `auto`는 `layout="inline"`에서 80자를 넘는 값을 문장 안에 표시하지 않고 ‘변경 사항 표시’ 버튼으로 그 자리에서 ‘이전’, ‘이후’ 블록을 펼칩니다. `none`는 항상 문장 안에 표시합니다. |
| `changes` | 목록 | `[]` | — | 한 번에 수정한 `{label, before, after}` 항목을 `layout="list"` 형식으로 표시합니다. 프로퍼티, 서버의 JSON 블록 또는 JSON을 담은 `changes` 속성으로 전달합니다. 숫자는 텍스트로, `null`와 빈 문자열은 ‘비어 있음’으로 표시합니다. `layout="inline"`에서 `before` 및 `after`가 없으면 첫 번째 변경을 사용합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성에는 같은 이름을 카멜 표기법으로 바꾼 프로퍼티가 대응합니다(`icon-start` — `iconStart`). `template` 속성의 프로퍼티는 `templateName`입니다. `before` 및 `after`는 속성으로만 지정하고 스크립트에서는 `changes` 프로퍼티를 사용하세요.

### 메서드

공개 메서드가 없습니다.

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-change>`, 계약 `smart.change` 버전 `1.2.5` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더 전용 역할은 없습니다. 레이블 또는 `aria-label`를 권장합니다. 긴 값이 접혀 있으면 `Tab`로 ‘변경 사항 표시’ 버튼에 접근하고 `Enter` 또는 `스페이스`로 펼치거나 숨깁니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/change` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-change` |

## 함께 보기

- [시간](/ko/smart/content/time/) — 변경 시점.
- [타임라인](/ko/smart/content/list-timeline/) — 변경 사항이 있는 타임라인 이벤트.
- [변경 확인](/ko/smart/actions/confirm-change/) — 승인이 필요한 변경.
