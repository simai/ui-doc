---
title: "높이"
description: "SIMAI Framework의 `elevation-{n}` 클래스는 2027-01-01에 지원이 종료됩니다. 깊이별 배경과 그림자 클래스 두 개로 교체하세요."
---

# 높이

`elevation-{n}` 클래스는 **2027-01-01** 이후 SIMAI Framework에서 지원이 종료됩니다. 배경과 그림자를 지정하는 두 클래스를 사용하세요. `elevation-2` 및 `elevation-3` 대신 `bg-surface-popup shadow-overlay`를 사용합니다. 그날까지 기존 클래스는 새 조합과 같은 모습으로 표시됩니다. 새 마크업에는 기존 클래스를 사용하지 마세요.

높이는 요소가 페이지 표면, 살짝 떠 있는 층, 팝업, 창 중 어디에 놓이는지를 나타냅니다. 각 표면은 그 위에 놓인 보조 텍스트의 색상도 지정합니다. 콘텐츠 위의 패널, 메뉴, 모달에는 배경과 그림자 한 쌍을 사용하세요.

## 예제

### 깊이 단계

영역 배경 위의 패널입니다. 아래에 클래스 조합을 표시했습니다. 밝은 테마에서는 그림자가, 어두운 테마에서는 밝아진 표면이 깊이를 보여 줍니다.

:::example {id="utilities/shadows/elevation" label="네 가지 깊이 단계"}
:::

### 표면 없이 그림자만 적용한 경우

페이지 표면 위의 `shadow-overlay`와 배경을 함께 지정한 `bg-surface-popup shadow-overlay`를 비교합니다. 밝은 테마에서는 비슷하지만 어두운 테마에서는 그림자만 있는 패널이 배경과 구분되지 않습니다.

:::example {id="utilities/shadows/elevation-compare" label="그림자만 적용한 경우와 표면을 함께 적용한 경우"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## 사용 방법

### 선택 기준

| 위치 | 클래스 | 표면 | 그림자 | 용도 |
| :--- | :--- | :--- | :--- | :--- |
| 페이지 표면 | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | 요소를 페이지 표면으로 되돌림 |
| 살짝 떠 있는 요소 | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | 흐름 안에서 살짝 떠 있는 요소 |
| 팝업 | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | 메뉴, 드롭다운, 팝오버, 도구 설명 |
| 창 | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | 어두운 배경 위의 대화상자와 시트 |

표면은 `--sf-on-surface-variant`를 설정하므로 떠 있는 패널에서도 보조 텍스트를 읽을 수 있습니다. `bg-surface-*`는 요소가 놓이는 표면을 나타냅니다. 색이 있는 블록 안에서도 그 위 요소의 역할 색상을 테마 값으로 복원합니다. 기존 `elevation-{n}`는 이를 수행하지 않았습니다. 각 컴포넌트의 깊이는 [표면과 그림자](/ko/guide/colour/elevation/#컴포넌트별-높이)를 참고하세요.

```html
<!-- 이전 -->
<div class="elevation-2 radius-surface p-2">메뉴</div>
<!-- 변경 후 -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">메뉴</div>
```

기존 이름은 2027-01-01까지 동작합니다. `elevation-{n}` 클래스의 대응 관계는 `0` → `bg-surface-page shadow-flat`, `1` → `bg-surface-card shadow-raised`, `2` 및 `3` → `bg-surface-popup shadow-overlay`, `4` 및 `5` → `bg-surface-popup-nested shadow-modal`입니다. 새 마크업에는 배경과 그림자 한 쌍을 사용하세요. 변경 방법은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#새-그림자-이름) 표, 변경 기록은 `utility-c20-elevation-former`를 참고하세요.

### 프로젝트 CSS에서 깊이 지정하기

각 깊이는 표면과 그림자 한 쌍으로 구성됩니다. 항상 함께 사용하세요. 어두운 테마에서는 표면 없이 그림자만 적용하면 깊이가 드러나지 않습니다.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### 테마 설정

깊이별 변수나 두 그림자 색상을 재정의하면 컴포넌트를 수정하지 않고 그림자를 조정할 수 있습니다. 예를 들어 어두운 테마에서는 표면이 이미 팝업의 깊이를 나타내므로 그림자를 끌 수 있습니다.

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## 제약 사항

- `elevation-{n}` 클래스는 2027-01-01 이후 지원이 종료됩니다(`utility-c20-elevation-former`). `sf-upgrade`는 기존 클래스를 찾아 새 조합을 제안하지만 클래스 두 개로 바꿔야 하므로 자동 수정하지 않습니다.
- 깊이별 클래스 두 개는 `background-color`와 `box-shadow`를 설정합니다. 같은 요소에 다른 배경색이나 그림자 클래스가 있으면 충돌합니다.

## 관련 문서

- [요소 그림자](/ko/utilities/shadows/element-shadow/)
- [표면과 그림자](/ko/guide/colour/elevation/)
- [배경색](/ko/utilities/background/background-color/)
- [테두리](/ko/guide/size-and-type/borders-and-radii/#테두리)
