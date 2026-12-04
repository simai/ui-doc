---
title: "드롭 섀도"
description: "아이콘, 투명 이미지, 텍스트처럼 요소에서 실제 보이는 부분의 윤곽을 따라 그림자를 그립니다."
---

# 드롭 섀도

`drop-shadow-{깊이 단계}` 클래스는 `drop-shadow()` 필터를 사용해 요소의 직사각형 상자가 아니라 실제 보이는 윤곽에 깊이별 그림자를 그립니다. 아이콘, SVG, 투명 이미지에는 이 클래스를, 블록에는 [요소 그림자](/ko/utilities/shadows/element-shadow/)를 사용하세요.

## 예제

### 네 가지 깊이 단계

각 예제 아래에 그림자 클래스를 표시했습니다.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### 드롭 섀도와 요소 그림자

`shadow-overlay`는 사각형을 기준으로, `drop-shadow-overlay`는 보이는 모양을 기준으로 그림자를 그립니다.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay 및 drop-shadow-overlay"}
:::

### 포인터를 올렸을 때

`hover:` 접두사를 붙이면 포인터를 올렸을 때 그림자가 바뀝니다. 별 위에 포인터를 올려 보세요.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:drop-shadow-flat`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## 사용 방법

[요소 그림자](/ko/utilities/shadows/element-shadow/)와 같은 깊이 단계를 사용합니다. `drop-shadow-flat`는 그림자를 제거하고 `drop-shadow-raised`, `drop-shadow-overlay`, `drop-shadow-modal`는 각각 살짝 떠 있는 요소, 팝업, 창에 해당하는 그림자를 그립니다. 그림자의 각 레이어는 두 테마 색상 `--sf-shadow-key-color`와 `--sf-shadow-ambient-color`로 구성된 개별 `drop-shadow()`입니다.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="헤드폰">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## 제약 사항

- 이 클래스는 요소의 `box-shadow`를 제거하므로 한 요소에 드롭 섀도와 요소 그림자를 함께 쓸 수 없습니다.
- 필터는 `filter` 속성을 지정하며 같은 요소의 다른 필터를 덮어씁니다.
- 화면 너비 접두사를 지원하지 않습니다.

## 관련 문서

- [요소 그림자](/ko/utilities/shadows/element-shadow/)
- [표면과 그림자](/ko/guide/colour/elevation/)
