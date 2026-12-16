---
title: "컨테이너의 최대 너비"
description: "넓은 화면에서 하위 컨테이너의 최대 너비를 페이지나 섹션에 맞게 조정합니다."
---

# 컨테이너의 최대 너비

조상 요소에 `max-container-{1–8}` 클래스를 지정하면 그 안에 있는 [`container`](/ko/utilities/layout/container/) 요소의 최대 너비가 바뀝니다. 넓은 화면에서 페이지 전체나 특정 섹션을 기본 컨테이너보다 좁게 또는 넓게 표시할 때 사용하세요.

## 예제

점선은 `max-container-*`를 적용한 요소를, 배경색은 그 안의 `container m-inline-auto`를 나타냅니다. 미리보기를 `lg` 이상으로 넓히면 세 컨테이너의 최대 너비를 비교할 수 있습니다. 그보다 좁은 화면에서는 세 컨테이너의 너비가 같습니다.

:::example {id="utilities/layout/max-container" label="max-container-1과 max-container-8 안의 container"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; lg 이상: max-width: var(--sf-container-8--size-max)` | — |

[적용 조건](/ko/guide/utilities/conditions/): 화면 너비 접두사와 상태 접두사는 지원하지 않습니다.

클래스와 변수는 배포본의 CSS에서 가져오며 해당 버전과 함께 갱신됩니다.

## 변수

아래 테마 토큰을 변경하면 이를 참조하는 클래스와 컴포넌트에 함께 반영됩니다. 프로젝트 전체에 적용할 값은 테마에서 지정하세요. [전체 토큰 목록](/ko/guide/colour/all-tokens/)

| 변수 | 기본값 |
|:---|:---|
| `--sf-container-1--size-max` | `lg 이상: var(--sf-h5)` |
| `--sf-container-2--size-max` | `lg 이상: var(--sf-h6)` |
| `--sf-container-3--size-max` | `lg 이상: var(--sf-h8)` |
| `--sf-container-4--size-max` | `lg 이상: var(--sf-i0)` |
| `--sf-container-5--size-max` | `lg 이상: var(--sf-i1)` |
| `--sf-container-6--size-max` | `lg 이상: var(--sf-i2)` |
| `--sf-container-7--size-max` | `lg 이상: var(--sf-i3)` |
| `--sf-container-8--size-max` | `lg 이상: var(--sf-i4)` |

## 사용 방법

### 적용 대상

`max-container-{N}`은 클래스가 붙은 요소 자체의 너비를 바꾸지 않습니다. 그 안에 있는 모든 `container` 요소에 다음 규칙을 적용합니다.

- 모든 화면 너비에서 `width: 100%`를 지정합니다.
- `lg` 이상에서는 컨테이너의 기본 중단점별 최대 너비를 `max-width: var(--sf-container-{N}--size-max)`로 대체합니다.

컨테이너의 안쪽 여백은 그대로 유지됩니다. `lg` 미만에서는 각 컨테이너가 기본 중단점 규칙을 따릅니다.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### 값 선택하기

번호가 클수록 최대 너비도 커집니다. 현재 중단점의 기본 너비보다 작은 값을 고르면 컨테이너가 좁아지고, 더 큰 값을 고르면 기본 너비를 넘어 확장할 수 있습니다. 기본 테마에서 `max-container-1`은 `lg`, `max-container-3`은 `xl`, `max-container-4`는 `xxl` 중단점의 최대 너비와 같습니다.

기본값은 `1`이 60rem, `2`가 64rem, `3`이 72rem, `4`가 80rem, `5`가 88rem, `6`이 96rem, `7`이 104rem, `8`이 112rem입니다. 프로젝트 전체에서 이 값을 변경하려면 위 표의 `--sf-container-{N}--size-max` 변수를 테마에 설정하세요.

## 제약 사항

- 이 클래스는 `container` 클래스가 있는 요소만 선택합니다. `md:container`처럼 너비 조건이 붙은 클래스만 있는 요소에는 적용되지 않습니다.
- 화면 너비나 상태 접두사는 붙일 수 없습니다. 예를 들어 `md:max-container-4`는 지원하지 않습니다.
- `lg`는 조상 요소가 아닌 뷰포트의 너비를 기준으로 합니다.

## 관련 문서

- [컨테이너](/ko/utilities/layout/container/)
- [최대 너비](/ko/utilities/sizes/max-width/)
