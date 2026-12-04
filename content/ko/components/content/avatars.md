---
title: "아바타"
description: "사람, 조직 또는 대상을 사진, 이니셜 또는 아이콘으로 표시합니다."
profile: reference
---

# 아바타

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

아바타는 사진, 이니셜 또는 아이콘으로 사람, 조직, 시스템 객체를 빠르게 알아보게 합니다. 대상을 식별하는 요소이며 실제 동작이 있을 때만 링크나 버튼으로 만드세요.

## 예제

:::example {id="components/avatars/overview" label="이름 옆에 표시한 아바타"}
:::

## 마크업

기본 마크업은 한 요소에 `sf-avatar` 블록 클래스, 콘텐츠 유형 및 크기 클래스(`sf-avatar--size-1`)를 지정합니다.

- 세 가지 콘텐츠 중 하나를 사용합니다. 사진 `<img class="sf-avatar-image">`, `sf-avatar--text` 수정자가 있는 이니셜, 또는 `sf-avatar--placeholder` 수정자가 있는 아이콘 `sf-icon`입니다.
- 컴포넌트는 크기, 형태 및 색상을 결정합니다. 콘텐츠를 가운데 정렬하려면 `flex items-cross-center content-main-center` 유틸리티를 사용하세요.
- 인접한 텍스트에 이름이 보이면 아바타를 보조 기술에서 숨기세요. 아바타에는 `aria-hidden="true"`, 사진에는 `alt=""`를 지정합니다.
- 프로필 열기처럼 실제 이동이나 동작이 있을 때만 아바타를 `<a class="sf-avatar">` 링크나 `<button class="sf-avatar">` 버튼으로 만드세요.

## 변형

### 콘텐츠

`sf-avatar--text`, `sf-avatar--placeholder` • [참조](#클래스)

사람을 알아보기에는 사진이 가장 적합합니다. 사진이 없고 이름을 알면 이니셜(`sf-avatar--text`)을, 게스트나 알 수 없는 대상에는 아이콘(`sf-avatar--placeholder`)을 사용하세요.

:::example {id="components/avatars/content" label="사진, 이니셜 및 아이콘"}
:::

### 크기

`1/4`, `1/3`, `1/2`, `1`, `2`, `3` 크기는 같은 단계의 컨트롤 높이와 일치합니다. 인터페이스 밀도에 맞추세요. 목록과 표에는 `1/2` 또는 `1`, 프로필 카드에는 `2` 또는 `3`이 적합합니다.

:::example {id="components/avatars/sizes" label="아바타 크기"}
:::

### 텍스트 줄 높이에 맞춘 크기

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [참조](#클래스)

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2`은 아바타 높이를 같은 단계의 텍스트 줄과 맞춥니다. 문장, 댓글, 표 셀 안의 아바타에 크기 클래스 대신 사용하세요.

:::example {id="components/avatars/line" label="줄 높이에 맞춘 아바타"}
:::

### 모양

`sf-avatar--square` • [참조](#클래스)

사람의 아바타는 기본적으로 원형입니다. `sf-avatar--square`은 컨트롤 반경으로 모서리만 둥글게 합니다. 조직이나 애플리케이션처럼 원형 프로필 사진으로 표현하기 어려운 대상에 사용하세요.

:::example {id="components/avatars/shapes" label="원형 및 사각형 아바타"}
:::

### 상태

`sf-online-indicator--online`, `sf-online-indicator--offline` • [참조](#클래스)

모서리의 `sf-online-indicator` 표시기는 온라인(`sf-online-indicator--online`) 또는 오프라인(`sf-online-indicator--offline`) 상태를 나타냅니다. `sf-avatar-badge sf-avatar-badge--company` 배지는 소속 조직을 표시합니다. 표시기와 배지의 크기(`--size-1/4`~`--size-3`)는 아바타 크기에 맞추세요. 위치는 아바타의 `relative`과 표시기의 `absolute bottom-0 inline-end-0`로 지정합니다. 표시기는 색상만 바뀌고 아바타는 보조 기술에서 숨겨지므로 ‘김민지 — 온라인’처럼 상태를 텍스트로도 제공하세요.

:::example {id="components/avatars/status" label="상태"}
:::

### 카운터 및 점

읽지 않은 항목 수나 새 항목 점을 아바타 안에 직접 배치하세요. `<span class="sf-badge sf-badge--anchored" data-count="3"></span>` 또는 `data-dot`를 지정한 같은 요소를 `sf-avatar`의 직계 자식으로 넣습니다. 위치 유틸리티는 필요하지 않습니다. 배지의 중심은 위쪽 끝(왼쪽에서 오른쪽으로 쓸 때는 오른쪽, 반대 방향에서는 왼쪽)에 놓입니다. 원형은 원주의 45도 위치, 사각형 `sf-avatar--square`는 둥근 모서리 호의 같은 위치에 놓입니다. 상태 표시기는 아래쪽 끝에 남아 카운터와 함께 표시됩니다.

:::example {id="components/avatars/badge-sizes" label="카운터 및 점"}
:::

배지 크기는 아바타 크기에 따라 달라집니다.

| 아바타 크기 | 카운터 | 점 | 링 |
|:---|:---|:---|:---|
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | 점으로 표시 | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | 점으로 표시 | 8px | 2px |
| `sf-avatar--size-1` | 높이 16px | 10px | 2px |
| `sf-avatar--size-2` | 높이 20px | 12px | 2px |
| `sf-avatar--size-3` | 높이 24px | 14px | 2px |

표의 값은 루트 글꼴 크기 16px 기준입니다. 작은 아바타(`1/4`, `1/3`, `1/2`)에서는 숫자를 읽기 어려우므로 점으로 표시하되, 접근 가능한 이름과 툴팁에는 실제 숫자가 남습니다. 한 자리는 원형이며 두세 자리면 배지가 가로로 늘어납니다. `data-cap` 임계값(기본 `99`)을 초과하면 `99+`으로 표시합니다.

:::example {id="components/avatars/badge-kinds" label="임계값 및 점"}
:::

숫자와 점은 보조 기술에서 숨기고 배지 스크립트가 아바타의 `aria-label`에 ‘김민지, 읽지 않은 항목 3개’에 해당하는 문구를 추가합니다. 러시아어 문구는 수에 맞춰 변화하고, 새 항목은 점으로 표시됩니다. 영어 페이지의 문구는 ‘3 unread’와 ‘new’입니다. 화면에 `99+`가 표시되어도 접근 가능한 이름에는 ‘김민지, 읽지 않은 항목 120개’처럼 실제 숫자가 들어갑니다. `0`인 경우 배지가 숨겨지고 이름이 원래 값으로 돌아갑니다. 사용자 정의 문구는 `data-label`에서 설정합니다([기준 요소에 연결한 배지](/ko/components/feedback/badges/#기준-요소에-연결한-배지) 참조).

배지와 아바타는 주변 표면 색상의 링으로 구분합니다. 드롭다운, 컨텍스트 메뉴, 하위 메뉴, 관리자 메뉴 패널, 시트, 팝오버, 모달 및 토스트에서는 양쪽 테마 모두 해당 표면 색상이 자동 적용됩니다. 사용자 정의 표면은 `--sf-badge-ring-color`에 색상을 지정하세요.

### 레이블

`sf-avatar-label-group`은 `sf-avatar-label-group-container` 안에서 아바타 옆에 이름(`sf-avatar-label-group-title`)과 둘째 줄(`sf-avatar-label-group-text`)을 표시합니다. `sf-avatar-label-group--size-*` 그룹 크기를 아바타와 맞추면 텍스트와 간격이 함께 조정됩니다.

:::example {id="components/avatars/label" label="레이블이 있는 아바타"}
:::

### 그룹

`sf-avatar-group--size-xs` • [참조](#클래스)

`sf-avatar-group`은 `sf-avatar-group-avatars` 안에 참여자 아바타를 겹쳐 표시합니다. 겹치는 정도는 `sf-avatar-group--size-xs`, `--size-sm` 및 `--size-md`로 설정합니다. 그룹 끝의 `sf-add-button` 래퍼에 외곽선 아이콘 버튼을 넣어 ‘추가’ 동작을 제공합니다.

:::example {id="components/avatars/group" label="아바타 그룹"}
:::

### 카드

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [참조](#클래스)

`sf-avatar-card`은 큰 사진 아래에 이름(`sf-avatar-card-title`)과 설명 줄(`sf-avatar-card-row`)을 표시합니다. `sf-avatar-card--square`는 1:1, `sf-avatar-card--portrait`는 9:16 비율입니다. 카드 표면과 여백은 유틸리티로 지정하세요.

:::example {id="components/avatars/cards" label="카드"}
:::

### 이니셜 색상

이니셜에만 `.sf-avatar--text.sf-hue-<이름>`을 사용할 수 있으며 이름에는 [고정 팔레트](/ko/guide/colour/palettes/#고정-팔레트)의 16가지 색조 중 하나를 지정합니다. `--sf-hue-container`과 `--sf-on-hue-container` 색상 역할로 양쪽 테마에서 읽을 수 있는 차분한 배경과 텍스트 색상을 적용합니다. 사진 및 자리표시자는 바뀌지 않으며 `--sf-avatar-background-color` 및 `--sf-avatar-color`이 우선합니다. 서버에서 이름에 따라 색상을 선택하는 방법은 [Smart 아바타](/ko/smart/content/avatar/#이니셜-색상) 문서를 참고하세요.

:::example {id="components/avatars/tones" label="이니셜 색상 여덟 가지"}
:::

## 상태

### 포커스

아바타 링크 `a.sf-avatar`와 아바타 버튼 `button.sf-avatar`에는 호버 시 가는 강조색 테두리, Tab 탐색 시 `:focus-visible`에 따른 포커스 링이 표시됩니다. 예제의 `focus-visible` 클래스는 CSS에서 `:focus-visible`와 동일하게 처리됩니다.

:::example {id="components/avatars/state-focus" label="포커스를 받은 아바타 링크"}
:::

## 접근성

- 사진 자체가 의미를 전달하면 설명이 있는 `alt`을, 옆에 이름이 있으면 `alt=""`를 사용하세요.
- 인접 텍스트에 의미가 이미 포함되어 있다면 이니셜, 아이콘, 상태 표시기 및 배지를 보조 기술에서 숨기세요.
- 상태는 표시기의 색상 외에도 ‘온라인’ 같은 텍스트나 링크의 접근 가능한 이름으로 전달하세요.
- 아바타 링크에는 `aria-label`이나 보이는 텍스트로 ‘김민지 프로필’과 같은 이름을 지정하세요.
- 그룹에는 `role="group"`과 ‘참여자 3명’처럼 이름과 인원수를 제공하세요. 그룹 안의 각 아바타는 Smart 컴포넌트와 마찬가지로 `role="img"`이며 `aria-label`에 참여자 이름을 지정합니다.
- 상태 표시기, 배지 및 겹쳐진 그룹은 논리적 방향을 따라 오른쪽에서 왼쪽으로 쓸 때 반전됩니다.

## 클래스

**`sf-avatar`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-avatar` |
| 구성 요소 | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| 수정자 | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| 크기 | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-online-indicator` |
| 수정자 | `sf-online-indicator--away`, `sf-online-indicator--online` |
| 크기 | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-add-button` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-avatar`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-avatar-background-color` | 이니셜 또는 자리표시자 뒤의 배경색입니다. 이미지가 있으면 가려집니다. | `var(--sf-surface-container)`. 스타일에 따라 다릅니다. |
| `--sf-avatar-color` | 이니셜 및 자리표시자 아이콘 색상 | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | 기본 테두리 색상입니다. 호버 상태에는 별도 색상을 사용합니다. | `transparent` |
| `--sf-avatar-border-width` | 네 변의 테두리 두께 | `var(--sf-px)` |
| `--sf-avatar-radius` | 원형 및 사각형에 공통으로 적용하는 모서리 반경 | `var(--sf-radius-circle)`. 스타일에 따라 다릅니다. |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### 내부 구조

나머지는 수정자가 값을 설정하고 구성 요소가 읽는 내부 변수입니다. 이름과 구조는 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 지정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-avatar`, `.sf-online-indicator`, `.sf-add-button`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--square`의 값은 `var(--sf-avatar-radius, var(--sf-avatar--square-radius))`입니다. | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--square`의 값은 `var(--sf-avatar-radius, var(--sf-avatar--square-radius))`입니다. | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.disabled .sf-avatar`의 값은 `transparent`입니다. | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`의 값은 `solid`입니다. | `border-style` |
| `--sf-avatar--border-top-left-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--square`의 값은 `var(--sf-avatar-radius, var(--sf-avatar--square-radius))`입니다. | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--square`의 값은 `var(--sf-avatar-radius, var(--sf-avatar--square-radius))`입니다. | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`의 값은 `var(--sf-px)`입니다. | `border-width` |
| `--sf-avatar--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`의 값은 `var(--sf-avatar-color, var(--sf-on-hue-container))`입니다. | `color` |
| `--sf-avatar--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--size-1`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-avatar--glyph-size` | 기본값 없음. 수정자가 설정합니다. 예: `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--size-1`의 값은 `var(--sf-ui-1--control-height)`입니다. | `height` |
| `--sf-avatar--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--size-1`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-avatar--square-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--square`의 값은 `var(--sf-radius--ui)`입니다. | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar--size-1`의 값은 `var(--sf-ui-1--control-height)`입니다. | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `var(--sf-px) solid`입니다. | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `var(--sf-surface-place)`입니다. | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `var(--sf-radius-circle)`입니다. | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `var(--sf-radius-circle)`입니다. | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `var(--sf-radius-circle)`입니다. | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `var(--sf-radius-circle)`입니다. | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `solid`입니다. | `border-style` |
| `--sf-avatar-badge--border-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`의 값은 `var(--sf-px)`입니다. | `border-width` |
| `--sf-avatar-badge--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-badge--size-1`의 값은 `var(--sf-micro--badge-1)`입니다. | `width`, `height` |
| `--sf-avatar-group--overlap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-group .sf-avatar-group-avatars > *`의 값은 `var(--sf-space-1/4)`입니다. | `margin-inline-start` |
| `--sf-avatar-group--ring` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-group .sf-avatar--size-1/4`의 값은 `var(--sf-micro--ring-1/4)`입니다. | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-label-group`의 값은 `var(--sf-space-1/2)`입니다. | `gap` |
| `--sf-avatar-label-group-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`의 값은 `var(--sf-text-size-2)`입니다. | `font-size` |
| `--sf-avatar-label-group-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`의 값은 `var(--sf-text-height-2)`입니다. | `line-height` |
| `--sf-avatar-label-group-title--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`의 값은 `var(--sf-text-size-3)`입니다. | `font-size` |
| `--sf-avatar-label-group-title--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`의 값은 `var(--sf-text-height-3)`입니다. | `line-height` |
| `--sf-online-indicator--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-online-indicator--online`의 값은 `var(--sf-success)`입니다. | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## 관련 문서

- [아바타 Smart 컴포넌트](/ko/smart/content/avatar/)
- [아바타 Smart 컴포넌트](/ko/smart/content/avatars/)
- [태그](/ko/components/content/tags/)
