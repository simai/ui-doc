---
title: "원형 진행률 표시기"
description: "스크립트 없이 CSS 클래스만으로 컨트롤 크기에 맞는 진행률 링을 표시합니다."
profile: reference
---

# 원형 진행률 표시기

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

도구 모음, 목록 행 또는 아바타 주위에 컨트롤 크기의 링으로 0~100 값을 표시합니다. CSS 전용 컴포넌트로 블록의 변수로 값을 지정합니다. 작업 진행에 따라 값을 갱신할 때는 같은 마크업과 값, 역할, 이름을 관리하는 [원형 진행률 표시기](/ko/smart/feedback/progress-ring/) Smart 컴포넌트가 편리합니다. 본문의 긴 작업에는 [진행률 표시줄](/ko/components/feedback/progress-bar/)가 적합합니다.

## 예제

:::example {id="components/progress-ring/basic" label="백분율이 있는 링"}
:::

## 마크업

```html
<div class="sf-progress-ring sf-progress-ring--size-2" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-label="파일 업로드"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow="62"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62&nbsp;%</span>
</div>
```

- `sf-progress-ring`은 링의 프레임입니다. `--sf-progress-ring--value` 변수에는 0~100 숫자를 지정합니다.
- `sf-progress-ring-indicator`은 트랙과 채움 부분이 있는 링입니다. 스크린 리더용 역할, 값 및 이름을 여기에 지정합니다.
- `sf-progress-ring-content`은 중앙 영역으로 백분율이나 이미지를 넣습니다. 링 자체가 값을 전달하므로 중앙의 숫자는 스크린 리더에서 숨깁니다. 원문 예제에서는 ‘62 %’처럼 숫자와 % 기호 사이에 줄바꿈 없는 공백을 사용합니다.
- ‘100 %’처럼 긴 값에는 `sf-progress-ring-content--long`을 지정하면 글자 크기가 한 단계 작아집니다.
- 페이지에서 값을 변경할 때는 변수와 `aria-valuenow`을 함께 갱신하세요.

## 변형

### 크기

`sf-progress-ring--size-1/4` … `sf-progress-ring--size-3` • [참조](#클래스)

링은 같은 크기의 아바타 프레임을 차지하므로 아바타나 아이콘 버튼과 나란히 배치할 수 있습니다. `2` 이상에서만 중앙에 백분율을 표시합니다. 그보다 작으면 중앙을 비우고 접근 가능한 링 이름이 값을 전달합니다.

:::example {id="components/progress-ring/sizes" label="여섯 가지 크기"}
:::

### 상태

`sf-progress-ring--neutral`, `--info`, `--success`, `--warning`, `--error` • [참조](#클래스)

상태를 지정하면 공통 상태 사전의 색상으로 링을 채우고 생략하면 기본 강조색을 사용합니다. 링은 값에서 상태를 추론하지 않습니다. ‘80%부터 경고’ 같은 기준은 페이지에서 설정하세요.

:::example {id="components/progress-ring/status" label="상태 없음 및 다섯 가지 상태"}
:::

## 상태

### 값을 알 수 없을 때

`sf-progress-ring--indeterminate` • [참조](#클래스)

완료된 비율을 모르면 트랙에 스피너의 호가 움직입니다. `aria-valuenow`과 중앙의 백분율을 제거하세요. 시스템에서 동작 줄이기를 설정하면 호가 움직이지 않고 트랙 전체가 일정한 옅은 색으로 표시됩니다.

:::example {id="components/progress-ring/indeterminate" label="보고서 준비 중"}
:::

## 적용

### 중앙의 아바타

아바타 주위에 링을 배치하면 이미지가 밀리지 않고 할당량 사용률이나 프로필 완성도를 표시할 수 있습니다. 링보다 한 단계 작은 아바타(`2` 링의 `sf-avatar--size-1`)는 선과 2px 간격을 두고 중앙에 맞습니다. 작업 진행이 아니라 알려진 범위의 사용량을 나타낸다면 `progressbar` 대신 `meter` 역할을 사용하세요.

:::example {id="components/progress-ring/avatar" label="아바타와 공간 사용량"}
:::

## 접근성

- `sf-progress-ring-indicator`에는 역할 `progressbar`(작업 진행) 또는 `meter`(범위 내 측정값), `aria-valuemin="0"`, `aria-valuemax="100"` 및 현재 값 `aria-valuenow`를 지정합니다. 값을 모르면 `aria-valuenow`을 생략하세요.
- `aria-label`(예: ‘파일 업로드’)이나 보이는 레이블을 가리키는 `aria-labelledby`로 이름을 제공하세요. ‘파일 5개 중 3개’ 같은 문구는 `aria-valuetext`로 지정합니다.
- 값이 두 번 읽히지 않도록 중앙 백분율은 `aria-hidden="true"`로 보조 기술에서 숨깁니다.
- 스크린 리더가 모든 수치 변화를 알리지는 않습니다. 완료나 오류는 `role="status"`을 사용한 텍스트로 별도 전달하세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-progress-ring` |
| 구성 요소 | `sf-progress-ring-content`, `sf-progress-ring-content--long`, `sf-progress-ring-indicator` |
| 수정자 | `sf-progress-ring--error`, `sf-progress-ring--indeterminate`, `sf-progress-ring--info`, `sf-progress-ring--neutral`, `sf-progress-ring--success`, `sf-progress-ring--warning` |
| 크기 | `sf-progress-ring--size-1`, `sf-progress-ring--size-1/2`, `sf-progress-ring--size-1/3`, `sf-progress-ring--size-1/4`, `sf-progress-ring--size-2`, `sf-progress-ring--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-progress-ring`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-progress-ring-size` | 링 프레임의 크기입니다. 별도 값이 없으면 같은 크기의 컨트롤 높이를 사용합니다. | `var(--sf-ui-1--control-height)`. 크기에 따라 다릅니다. |
| `--sf-progress-ring-line-width` | 선 두께입니다. 단위 없는 0도 허용합니다. | `var(--sf-a2)` |
| `--sf-progress-ring-gap` | 링과 중앙 콘텐츠 사이 간격입니다. 단위 없는 0도 허용합니다. | `var(--sf-a2)` |
| `--sf-progress-ring-fill-color` | 채움 부분의 색상입니다. 이 변수를 지정하지 않으면 상태 색상을 사용합니다. | `var(--sf-primary)`. 상태에 따라 다릅니다. |
| `--sf-progress-ring-track-color` | 채움 영역 아래의 트랙 배경 | `var(--sf-surface-container)` |
| `--sf-progress-ring-color` | 중앙 백분율 | `var(--sf-on-surface)` |

```css
.sf-progress-ring {
  --sf-progress-ring-size: var(--sf-ui-1--control-height);
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-progress-ring`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-progress-ring--content-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-progress-ring .sf-progress-ring-content`의 값은 `calc(var(--sf-progress-ring--size) - 2 * (var(--sf-progress-ring--line-width) + var(--sf-progress-ring--gap)))`입니다. | `width`, `inline-size`, `height`, `block-size`, `font-size`, `line-height`, `max-width`, `max-inline-size` |
| `--sf-progress-ring--fill` | `var(--sf-progress-ring-fill-color, var(--sf-primary))` | `background` |
| `--sf-progress-ring--font-size` | `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-progress-ring--gap` | `var(--sf-progress-ring-gap, var(--sf-a2))` | `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--line-width` | `var(--sf-progress-ring-line-width, var(--sf-progress-ring--step-line-width))` | `mask`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--point-inset` | 기본값 없음. 수정자가 설정합니다. 예: `.sf-progress-ring .sf-progress-ring-content > sf-avatar .sf-online-indicator`: `calc(
(var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) - var(--sf-progress-ring--gap))
      - (var(--sf-progress-ring--size) / 2 - var(--sf-progress-ring--line-width) / 2) * sin(45deg)
      - var(--sf-online-indicator--width) / 2 )` | `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-progress-ring--size` | `var(--sf-progress-ring-size, var(--sf-progress-ring--step-size))` | `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--content-size`, `--sf-progress-ring--point-inset` |
| `--sf-progress-ring--step-line-width` | `var(--sf-a2)` | `--sf-progress-ring--line-width` |
| `--sf-progress-ring--step-size` | `var(--sf-ui-1--control-height)` | `--sf-progress-ring--size` |
| `--sf-progress-ring--track` | `var(--sf-progress-ring-track-color, var(--sf-surface-container))` | `background` |
| `--sf-progress-ring--value` | `var(--sf-progress-ring-value, 0)` | `background` |

## 관련 문서

- [진행률 링 Smart 컴포넌트](/ko/smart/feedback/progress-ring/)
- [진행률 표시줄](/ko/components/feedback/progress-bar/)
- [스피너](/ko/components/feedback/spinner/)
- [아바타](/ko/components/content/avatars/)
