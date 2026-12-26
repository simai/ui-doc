---
title: "요소 흐림"
description: "요소와 콘텐츠 전체에 약한 흐림, 중간 흐림 또는 강한 흐림을 적용합니다."
---

# 요소 흐림

`blur-*` 클래스는 이미지, 텍스트, 배경을 포함해 요소 전체를 흐리게 합니다. 이미지를 불러오는 동안 표시하는 자리표시자, 대화상자 뒤의 배경, 포인터를 올렸을 때의 효과에 사용하세요.

## 예제

### 흐림 단계

흐림 단계 세 가지와 흐림을 없애는 값을 비교합니다. `blur`와 `blur-medium`의 효과는 같습니다.

:::example {id="utilities/filters/filter-blur" label="흐림 단계"}
:::

### 포인터를 올렸을 때

이미지에 포인터를 올리면 선명해집니다.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:blur-small`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## 사용 방법

### 흐림 단계 선택하기

| 클래스 | 토큰 | 반경 |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

표의 값은 `1rem = 16px` 기준입니다. [배경 흐림](/ko/utilities/backdrop-filter/backdrop-blur/) 클래스도 같은 토큰을 사용하므로 토큰을 바꾸면 두 클래스 그룹에 함께 적용됩니다.

### 포인터를 올렸을 때의 효과

`transition` 클래스를 추가하면 필터가 부드럽게 전환됩니다.

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="사진">
```

상태나 화면 너비 접두사가 있는 클래스로 적용한 흐림을 해제하려면 `blur-none`를 사용하세요.

## 제약 사항

- 한 요소에서는 필터 클래스 하나만 적용됩니다. 각 필터 종류(`blur-*`, `brightness-*`, `contrast-*`, `grayscale`, `hue-rotate-*`, `invert`, `saturate-*`, `sepia`)의 클래스는 `filter` 속성 전체를 지정하므로 다른 종류의 필터 함수도 초기화됩니다. 따라서 `blur-small grayscale`에서는 CSS 규칙이 뒤에 나오는 클래스만 적용됩니다. 두 필터를 조합하려면 두 번째 클래스를 바깥 요소에 적용하세요.
- `hover:` 접두사가 붙은 클래스도 필터 전체를 지정합니다. 포인터를 올리면 기존 필터를 대체합니다.
- `blur-none`를 포함해 어떤 값이든 요소에 새로운 쌓임 맥락을 만들며, 이 요소가 `position: fixed` 자손의 컨테이닝 블록이 됩니다.

## 관련 문서

- [배경 흐림](/ko/utilities/backdrop-filter/backdrop-blur/)
- [투명도](/ko/utilities/filters/opacity/)
- [색상 혼합](/ko/utilities/filters/mix-blend-mode/)
