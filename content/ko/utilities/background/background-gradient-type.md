---
title: "그라데이션 유형"
description: "방향이나 각도를 지정한 선형, 방사형, 원뿔형 배경 그라데이션을 두세 개의 정지점으로 그립니다."
---

# 그라데이션 유형

`bg-gradient-to-*`와 `gr-*` 클래스는 `from-*`, `via-*`, `to-*` 또는 `gr1-*`, `gr2-*`, `gr3-*`로 지정한 색상을 사용합니다. 특정 방향의 선형 그라데이션에는 `bg-gradient-to-*`를, 각도 지정 선형이나 방사형·원뿔형에는 `gr-*`를 사용하세요. `bg-none`는 배경 이미지를 제거합니다.

## 예제

### 방향

`from-primary`에서 `to-tertiary`로 전환되는 선형 그라데이션의 여덟 방향입니다.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### 유형 및 정지점 수

색상은 `gr1-primary gr2-tertiary gr3-warning`입니다. `-2`가 있는 클래스는 처음 두 정지점을, `-3`가 있는 클래스는 세 정지점 모두를 사용합니다.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial 및 gr-conic"}
:::

### 각도

`gr-line-*` 선형 그라데이션은 `--sf-gradient--angle` 변수의 각도를 따릅니다. 기본값 `90deg`는 왼쪽에서 오른쪽입니다.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### 화면 너비

화면 너비 접두사는 지정한 너비부터 적용됩니다. 뷰포트를 넓히면 선형 그라데이션이 `md`부터 방사형으로, `xl`부터 원뿔형으로 바뀝니다.

:::example {id="utilities/background/background-gradient-type-responsive" label="화면 너비별 그라데이션 유형"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:gr-line-2`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-gradient--color-1` | 테마에서 지정 |
| `--sf-gradient--color-2` | 테마에서 지정 |
| `--sf-gradient--color-3` | 테마에서 지정 |
| `--sf-gradient--angle` | `90deg` |

## 사용 방법

### 선택 기준

| 클래스 | 표시되는 모양 |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | 특정 가장자리나 모서리로 향하는 선형 전환 |
| `gr-line-2`, `gr-line-3` | `--sf-gradient--angle` 각도의 선형 전환 |
| `gr-radial-2`, `gr-radial-3` | 중앙에서 가장자리로 퍼지는 전환 |
| `gr-conic-2`, `gr-conic-3` | 중심을 한 바퀴 도는 전환 |
| `bg-none` | 배경 이미지 제거 |

`bg-gradient-to-*`는 누락된 정지점을 보완하므로 두 색상이나 세 색상 모두 사용할 수 있습니다. `gr-*` 이름의 숫자는 사용하는 정지점 수입니다.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### 각도 직접 지정하기

프로젝트 CSS의 변수로 선형 그라데이션 `gr-line-*`의 각도를 지정합니다.

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## 제약 사항

- 시작색(`from-*` 또는 `gr1-*`)이 없으면 그라데이션이 표시되지 않습니다.
- `gr-*`에는 화면 너비 접두사가 있고 `bg-gradient-to-*`, `bg-none`에는 없습니다.
- 그라데이션 클래스는 `background-image`를 지정하므로 같은 요소의 배경 이미지를 대체합니다.

## 관련 문서

- [그라데이션 정지점](/ko/utilities/background/background-gradient-stops/)
- [배경 그라데이션](/ko/utilities/background/background-gradient-background/)
- [배경 클리핑](/ko/utilities/background/background-clip/)
