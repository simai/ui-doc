---
title: "텍스트 장식선 색상"
description: "밑줄과 기타 텍스트 장식선에 테마 역할 색상을 적용합니다."
---

# 텍스트 장식선 색상

`decoration-*` 클래스는 글자색과 별개로 장식선의 색을 지정합니다. 텍스트는 기본색으로 두고 선만 강조색이나 상태색으로 구분할 때 사용하세요.

## 예제

### 역할

밑줄이 있는 텍스트에 강조 및 상태 역할을 적용한 예입니다.

:::example {id="utilities/text-formatting/text-decoration-color" label="강조 및 상태 역할"}
:::

### 특수 값

`decoration-current`는 선에 글자색을 적용하고 `decoration-transparent`는 배치를 바꾸지 않고 선을 숨깁니다.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### 상태

접두사는 해당 상태에서만 선 색상을 바꿉니다. 첫 링크에 포인터를 올리고 Tab 키로 두 번째에 포커스를 준 뒤 세 번째를 길게 누르세요.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus: 및 active:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `active:`, `focus:`, `hover:` 상태를 지원합니다. 예: `active:decoration-inherit`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 사용 방법

색상 클래스만으로 선이 생기지 않습니다. 링크나 `underline` 요소처럼 장식선이 있는 요소에 추가하세요. 역할은 `outline` 그룹에서 가져오며 글자색이 아닌 선과 그래픽용 색상입니다.

```html
<a class="underline decoration-primary hover:decoration-current" href="/ru/">문서</a>
<span class="underline decoration-wavy decoration-error">오타</span>
```

`decoration-transparent`와 `hover:decoration-*`를 함께 쓰면 평소에는 선을 숨기고 포인터를 올렸을 때만 표시합니다.

## 제약 사항

- `decoration-inherit`는 부모의 장식선 색을 가져오지 않습니다. `inherit` 값의 `--sf-inherit` 변수가 속성에 값을 전달하지 않아 선에 글자색이 적용됩니다.
- `decoration-current`는 테마에 선언되지 않은 `--sf-currentColor` 토큰을 참조합니다. 속성 기본값에 따라 선에는 글자색이 적용됩니다.
- 선 색상만으로 의미를 전달하지 마세요. 오류에는 텍스트나 아이콘도 사용하세요.

## 관련 문서

- [텍스트 장식선](/ko/utilities/text-formatting/text-decoration/)
- [글자색](/ko/utilities/text-formatting/text-color/)
- [색상 역할](/ko/guide/colour/colour-roles/)
