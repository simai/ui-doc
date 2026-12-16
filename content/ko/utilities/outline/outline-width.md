---
title: "외곽선 두께"
description: "외곽선 두께를 0~4픽셀로 지정합니다."
---

# 외곽선 두께

`outline-{n}` 클래스는 외곽선 두께인 `outline-width`를 지정합니다. `outline`나 스타일 클래스와 함께 사용하세요. 기본 두께는 `outline-0`, `outline-1`, `outline-2`이고 `3`와 `4`는 확장 단계입니다. Framework는 키보드 포커스를 자체적으로 표시하므로([포커스](/ko/guide/size-and-type/focus/) 참고) `focus-visible:`가 붙은 클래스는 요소에 자체 외곽선이 있을 때만 필요합니다.

## 예제

### 흐림 단계

각 예제 아래에 두께 클래스를 표시했습니다. 색상과 간격은 `outline-primary outline-offset-2`로 정했습니다.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### 포커스

포커스를 받으면 외곽선이 두꺼워집니다. 첫 번째 버튼을 클릭하고 Tab 키로 두 번째 버튼에 이동해 보세요. `focus:`는 두 경우 모두, `focus-visible:`는 키보드를 사용할 때만 적용됩니다.

:::example {id="utilities/outline/outline-width-states" label="focus: 및 focus-visible:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `focus-visible:` 및 `focus:` 상태를 지원합니다. 예: `focus-visible:outline-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## 사용 방법

| 클래스 | `1rem = 16px`일 때의 두께 |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

두께 클래스만으로는 외곽선이 보이지 않습니다. 기본 스타일이 `none`이므로 코어의 `outline`나 [스타일](/ko/utilities/outline/outline-style/) 클래스를 추가하세요.

### 코어 클래스 outline과 outline-none

| 클래스 | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline`는 영역의 테두리 색상으로 1픽셀 실선을 그리며 두께, 색상, 스타일을 함께 설정합니다. 이후 두께나 색상 클래스로 해당 속성만 변경할 수 있습니다. `outline-none`는 외곽선 두께를 제거합니다. 화면 너비 및 상태 접두사는 없습니다.

키보드 포커스는 코어가 `:focus-visible` 규칙과 포커스 변수로 그립니다([‘포커스’](/ko/guide/size-and-type/focus/) 참고). 포커스를 받는 요소에서 `outline-none`는 이 링도 제거합니다. `outline`도 포커스 상태에서는 자체 얇은 외곽선으로 링을 대체합니다. 포커스를 뚜렷하게 유지하려면 `focus-visible:outline-2 focus-visible:outline-primary` 같은 상태 클래스를 추가하세요.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">보내기</button>
```

## 제약 사항

- `outline-0`는 외곽선 두께를 0으로 만들므로 포커스 요소에서 포커스 표시가 사라집니다.
- 화면 너비 접두사는 없으며 `focus:` 및 `focus-visible:` 상태를 지원합니다.

## 관련 문서

- [외곽선 스타일](/ko/utilities/outline/outline-style/)
- [외곽선 색상](/ko/utilities/outline/outline-color/)
- [외곽선 간격](/ko/utilities/outline/outline-offset/)
- [포커스](/ko/guide/size-and-type/focus/)
