---
title: "배지"
description: "객체 옆에 상태, 분류, 버전 또는 개수를 짧게 표시하는 비대화형 배지입니다."
---

# 배지

:badge[sf-badge]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

배지는 레코드 상태, 분류, 버전, 새 이벤트 개수 등을 객체 옆에 짧게 표시합니다. 배지는 클릭하지 않습니다. 선택하거나 삭제할 수 있는 태그에는 [태그](/ko/smart/content/tags/)를 사용하세요.

같은 형태를 클래스로 구현하려면 [배지](/ko/components/feedback/badges/)을 참고하세요. 이 요소도 해당 컴포넌트의 클래스를 사용하며 JavaScript 없는 정적 마크업에도 적용할 수 있습니다.

## 예제

:::example {id="smart-components/badges/overview" label="상태와 개수"}
:::

## 마크업

배지에는 텍스트가 필요합니다.

```html
<sf-badge text="초안"></sf-badge>
```

`text` 속성으로 텍스트를 지정합니다. `text`, `icon-start`, `icon-end` 슬롯으로 각 부분을 직접 작성한 마크업으로 바꿀 수 있습니다.

## 변형

배지는 강조 정도(`appearance`), 색상 역할(`scheme`), 전달하는 상태(`status`), 크기, 텍스트 줄, 아이콘, 작업 진행 상태를 각각 설정합니다.

### 모양

`appearance` • 기본값 `tonal` • [참조 문서](#속성)

`appearance`로 강조 정도를 선택합니다. `tonal`는 은은한 배경(기본값), `outline`는 윤곽선, `main`는 진한 배경입니다. 진한 배경은 사용자의 주의가 필요한 개수를 표시할 때만 `status="error"`와 함께 사용하세요.

:::example {id="smart-components/badges/appearance" label="배지 모양"}
:::

배지의 용도에 맞는 모양을 선택하세요.

| 용도 | 모양 |
|:---|:---|
| 상태 또는 값: 섹션, 태그, 표 셀의 선택값 | `tonal`와 `status` 또는 역할 색상 |
| 제목 옆의 표식: 버전, 유형 | `outline` |
| 수량 | 회색 `tonal` |
| 사용자의 주의가 필요한 개수 | `main`와 `status="error"` |
| 작업의 현재 진행 상태 | `activity` |

배지 크기는 배치할 위치에 맞춥니다. 직접 배치할 때도 Framework 컴포넌트와 같은 기준을 사용하세요.

| 위치 | 크기 | 배치 방식 |
|:---|:---|:---|
| 목록 행, 표 셀, `1/2` 또는 `1` 크기의 필드 행 | `1/3` | 같은 크기의 `line`. 목록이나 표에서는 `tight` |
| `2` 크기 행 | `1/2` | `line="2"` |
| `3` 크기 섹션 제목 | `1` | `line="text"` |
| 페이지 제목 옆 | `1/2` | 표식은 `outline`, 개수는 회색 `tonal` |
| 목차 항목 또는 탭 | — | `line="text"`: 텍스트 한 줄 높이이며 한 자릿수이면 원형 |
| 지표 타일의 변동량 | 타일보다 한 단계 작게 | `tonal`와 `status` |

### 색상

`scheme`, `status` • [참조 문서](#속성)

`scheme`로 `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` 중 색상 역할을 선택합니다. `status`는 `info`, `success`, `warning`, `error` 중 배지의 상태를 지정합니다. `status`가 `scheme`보다 우선하므로 상태가 있는 배지는 상태 색을 사용합니다. 범주에는 색상 역할을, 객체 상태에는 상태 값을 쓰세요. 상태는 색에만 의존하지 말고 배지 텍스트로도 알려 주세요.

:::example {id="smart-components/badges/color" label="색상 역할과 상태"}
:::

### 크기

`size` • 기본값 `1/3` • [참조 문서](#속성)

`size`는 `1/3`(기본값), `1/2`, `1` 중 하나의 크기 단계입니다.

:::example {id="smart-components/badges/sizes" label="배지 크기"}
:::

텍스트와 가장자리의 간격은 `--sf-space-1/2`입니다. 공통 간격 척도에 따라 데스크톱에서는 12px, 휴대전화에서는 8px입니다. 조밀한 `sf-badge--tight`는 자체 크기 여백을 사용합니다.

:::example {id="smart-components/badges/tight" label="크기"}
:::

### 텍스트 줄 안에 배치하기

`line` • [참조 문서](#속성)

표 행이나 필드 행에서는 `line`(`1/2`, `1`, `2`)를 지정하세요. 배지가 해당 양식 크기의 텍스트 한 줄에 맞아 행이 높아지지 않습니다.

:::example {id="smart-components/badges/line" label="텍스트 줄 안에 배치하기"}
:::

### 아이콘

`icon`, `icon-position`, `icon-start` • [참조 문서](#속성)

`icon`는 텍스트 앞에 아이콘을 표시하고 `icon-position="end"`는 뒤로 옮깁니다. 양쪽에 아이콘을 표시하려면 `icon-start`와 `icon-end`를 사용하세요.

:::example {id="smart-components/badges/icons" label="배지 아이콘"}
:::

### 작업 진행 상태

`activity`, `status`, `text` • [참조 문서](#속성)

`activity`는 현재 작업 상태를 `running`, `waiting`, `done`, `stopped` 또는 `failed`로 표시합니다. 각 상태마다 아이콘과 페이지 언어로 된 문구가 있고 `running`는 아이콘 대신 로딩 표시기를 사용합니다. 작업 결과를 나타내는 `status`와는 별개입니다. 둘 다 지정하면 `activity`가 아이콘, 텍스트, 색을 결정합니다. `text`와 `icon`로 문구와 아이콘을 바꿀 수 있습니다.

`icon-only`는 아이콘만 표시하고 문구는 접근 가능한 이름으로 유지합니다. 좁은 목록 행에 배지를 넣을 때 사용하세요. 목록 행은 라이브 영역이 아니므로 배지가 자동으로 읽히지는 않습니다. 애니메이션을 끄면 로딩 표시기는 움직이지 않습니다.

:::example {id="smart-components/badges/activity" label="작업 진행 상태"}
:::

## 접근성

- 배지는 텍스트입니다. 포커스를 받거나 키보드 입력에 반응하지 않습니다.
- 보이는 텍스트는 그대로 읽습니다. ‘3’이나 ‘β’처럼 문맥이 필요한 경우 `aria-label`에 ‘오류 3개’처럼 전체 의미를 지정하세요. 스크린 리더가 보이는 텍스트 대신 `aria-label`를 읽습니다.
- 텍스트도 `aria-label`도 없는 배지는 스크린 리더에서 숨깁니다. 점이나 아이콘 하나만 표시하는 경우가 이에 해당합니다. 같은 정보를 주변 텍스트에도 제공하세요.
- 아이콘은 장식용입니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1/3` | `1/3`, `1/2`, `1` | — |
| `line` | 문자열 | 비어 있음 | 빈 값, `1/2`, `1`, `2`, `text` | 표 셀이나 필드 행에서 지정한 양식 크기의 텍스트 한 줄 높이를 사용해 컨트롤의 행 높이를 유지합니다. text는 인접 텍스트의 크기와 줄 높이를 상속하고 세로 안쪽 여백을 없앱니다. 목차, 탭, 목록 행 안의 카운터가 줄 높이와 같아지며 한 자릿수이면 원형이 됩니다. |
| `appearance` | 문자열 | `tonal` | `main`, `tonal`, `outline` | 배지의 모양입니다. tonal은 기본값으로 해당 색의 은은한 배경, outline은 제목 옆의 버전이나 유형 표식, main은 주의가 필요한 개수를 위한 진한 배경입니다(error 상태 전용). 다른 색과 함께 지정한 main은 tonal로 표시되고 이 사용은 2027-01-01까지 SF.deprecations에 기록됩니다. |
| `scheme` | 문자열 | `neutral` | `neutral`, `primary`, `secondary`, `tertiary`, `on-surface` | 배지 색상입니다(예: `primary`). `error` 같은 상태 키워드도 사용할 수 있습니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `info`, `success`, `warning`, `error` | 의미에 따른 색상입니다(예: `success`, `error`). `danger`도 허용되며 `error`와 같은 의미입니다. |
| `hue` | 문자열 | 비어 있음 | 빈 값, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | 섹션, 태그, 표 셀의 선택값처럼 데이터가 색을 제공하는 배지에서 사용하는 고정 팔레트입니다. `sf-badge--<hue>` 클래스는 16가지 색상 중 하나의 50톤을 채움 단계 24로 `--sf-on-surface` 텍스트 아래에 표시합니다. 라이트와 다크 테마에서 동일합니다. 비워 두면 색상 역할이나 상태를 따릅니다. 상태가 개별 색상보다 우선하고 `outline` 모양은 자체 색상을 유지합니다. `--sf-badge-background-color` 및 `--sf-badge-color`는 여전히 우선합니다. |
| `activity` | 문자열 | 비어 있음 | 빈 값, `running`, `waiting`, `done`, `stopped`, `failed`, `paused`, `queued` | 실행 상태입니다. `running`는 아이콘 대신 스피너를 표시합니다. `waiting`(사용자 입력 필요), `done`, `stopped`, `failed`, `paused`(재개할 수 있도록 중단됨), `queued`(대기열에 있음)는 각각 아이콘, 문구, 색상이 정해져 있습니다. 아이콘, 텍스트, 색상에서는 `status`와 `scheme`보다 우선하며 `text`와 `icon`로 재정의할 수 있습니다. |
| `icon-only` | 예/아니요 | 아니요 | — | 아이콘만 표시해 좁은 목록 행에 맞춥니다. 텍스트는 접근 가능한 이름으로 남고 프레임은 정사각형이 됩니다. 아이콘이 없으면 텍스트가 계속 표시됩니다. 배지의 모양은 유지됩니다. 이전 compact 플래그도 2027-01-01까지 같은 형태로 표시되며 사용 시마다 SF.deprecations에 기록됩니다. |
| `tight` | 예/아니요 | 아니요 | — | 표, 카운터, 행 안의 표식처럼 좁은 공간에서 좌우 여백을 줄입니다. --sf-space-1/3은 기본 --sf-space-1/2보다 한 단계 작습니다(8, 조밀한 영역에서 4, 휴대전화에서 8). |
| `text` | 문자열 | 비어 있음 | — | — |
| `value` | 문자열 | 비어 있음 | — | 같은 배지 안에서 이름과 두 번째 텍스트를 가는 구분선으로 나눕니다. ‘sf-wizard \| 1.5.3’처럼 키와 값을 한 쌍으로 표시합니다. 쌍은 줄바꿈하지 않으며 긴 이름만 말줄임 처리하고 값은 보존합니다. 속성을 생략하면 텍스트 하나만 표시합니다. `value` 슬롯으로 이 위치에 마크업을 넣을 수 있습니다. `value` 속성은 배지의 상태 객체로 유지되고 텍스트는 그 안의 `value` 키에 저장됩니다. |
| `value-label` | 문자열 | — | — | 스크린 리더가 값 앞에서 읽는 단어이며 화면에는 표시되지 않습니다. ‘텍스트, value-label 값’(예: ‘sf-wizard, 버전 1.5.3’)으로 읽습니다. 비우면 페이지 언어에 맞는 ‘값’(value)을 사용합니다. |
| `icon` | 문자열 | 비어 있음 | — | — |
| `icon-start` | 문자열 | 비어 있음 | — | — |
| `icon-end` | 문자열 | 비어 있음 | — | — |
| `icon-position` | 문자열 | `start` | `start`, `end` | — |
| `aria-label` | 문자열 | 비어 있음 | — | — |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-badge>`, 계약 `smart.badge` 버전 `1.9.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더 전용 역할은 없습니다. 레이블 또는 `aria-label` 사용을 권장합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/badge` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-badge` |

## 함께 보기

- [배지](/ko/components/feedback/badges/) — 클래스로 구현한 배지.
- [태그](/ko/smart/content/tags/) — 선택하거나 제거할 수 있는 태그.
