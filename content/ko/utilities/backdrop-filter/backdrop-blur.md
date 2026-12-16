---
title: "배경 흐림"
description: "요소 뒤에 비치는 콘텐츠를 흐리게 만들어 반투명 유리 효과를 냅니다."
---

# 배경 흐림

`backdrop-blur-*` 클래스는 요소 뒤에 있는 콘텐츠만 흐리게 합니다. 요소 자체와 그 안의 콘텐츠는 선명하게 유지됩니다. 이미지 위에 놓인 패널이나 스크롤되는 콘텐츠를 덮는 헤더에 사용하세요.

## 예제

### 흐림 단계

각 예제 중앙의 테두리가 있는 요소에 클래스를 적용했습니다. 이미지가 흐려지는 범위는 테두리 안쪽입니다. `backdrop-blur`와 `backdrop-blur-medium`의 효과는 같습니다.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="배경 흐림 단계"}
:::

### 포인터를 올렸을 때

이미지에 포인터를 올리면 테두리 안쪽으로 보이는 배경이 흐려집니다.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### 반투명 유리 패널

하나의 패널에 역할에 맞는 반투명 배경색, 배경 흐림, 채도를 함께 적용한 예제입니다.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="배경 필터 클래스 조합"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:backdrop-blur-small`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | 테마에서 지정 |
| `--sf-backdrop-contrast` | 테마에서 지정 |
| `--sf-backdrop-grayscale` | 테마에서 지정 |
| `--sf-backdrop-hue-rotate` | 테마에서 지정 |
| `--sf-backdrop-invert` | 테마에서 지정 |
| `--sf-backdrop-opacity` | 테마에서 지정 |
| `--sf-backdrop-saturate` | 테마에서 지정 |
| `--sf-backdrop-sepia` | 테마에서 지정 |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## 사용 방법

### 흐림 단계 선택하기

| 클래스 | 토큰 | 반경 |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

표의 값은 `1rem = 16px` 기준입니다. [요소 흐림](/ko/utilities/filters/filter-blur/) 클래스도 같은 토큰을 사용합니다.

### 반투명 유리 패널

반투명 배경을 사용하면 텍스트의 대비를 유지하면서 그 뒤의 세부 무늬를 흐리게 할 수 있습니다.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

서로 다른 종류의 배경 필터를 한 요소에 함께 적용할 수 있습니다. `hover:`가 붙은 클래스의 효과도 다른 필터에 더해집니다.

## 제약 사항

- 효과는 요소의 배경이 투명하거나 반투명할 때만 보입니다. 불투명한 배경은 뒤의 콘텐츠를 가립니다.
- 배경 필터 클래스가 설정하는 값은 상속됩니다. `backdrop-*` 클래스가 있는 요소를 같은 종류의 요소 안에 넣으면 조상의 필터 함수도 적용됩니다. 예를 들어 `backdrop-blur` 안에 `backdrop-sepia`를 놓으면 세피아와 흐림이 모두 적용됩니다.
- 어떤 값을 지정해도 요소는 새로운 쌓임 맥락을 만들며 `position: fixed` 자손의 컨테이닝 블록이 됩니다.

## 관련 문서

- [요소 흐림](/ko/utilities/filters/filter-blur/)
- [배경 밝기](/ko/utilities/backdrop-filter/backdrop-brightness/)
- [배경 채도](/ko/utilities/backdrop-filter/backdrop-saturate/)
