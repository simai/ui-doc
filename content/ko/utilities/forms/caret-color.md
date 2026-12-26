---
title: "입력 캐럿 색상"
description: "입력 필드와 텍스트 영역의 깜박이는 입력 커서에 테마 역할 색상을 지정합니다."
---

# 입력 캐럿 색상

`caret-*` 클래스는 입력 위치를 표시하는 깜박이는 커서의 색상인 `caret-color` 속성을 지정합니다. 캐럿을 필드의 강조색에 맞추거나 오류가 있는 필드를 구분할 때 사용하세요.

## 예제

필드를 클릭하면 클래스 색상의 캐럿이 깜박입니다. `caret-transparent`에서는 캐럿이 보이지 않습니다.

:::example {id="utilities/forms/caret-color" label="입력 캐럿 색상"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 사용 방법

캐럿은 보통 포커스 테두리나 필드 상태 색상과 맞춥니다.

```html
<input class="border border-error caret-error" aria-invalid="true">
```

클래스가 없으면 캐럿은 필드의 글자색을 따릅니다. `caret-current`는 이를 명시하는 값으로 상위 블록이 캐럿 색상을 바꿨을 때 글자색으로 복원할 수 있습니다.

## 제약 사항

- 캐럿은 포커스를 받은 필드에서만 보이므로 `focus:`가 필요하지 않습니다. 화면 너비와 상태 접두사는 지원하지 않습니다.
- `caret-transparent`는 입력 위치를 숨깁니다. 자체 커서가 있는 필드처럼 다른 방식으로 위치를 표시할 때만 사용하세요.

## 관련 문서

- [강조 색상](/ko/utilities/forms/accent-color/)
- [플레이스홀더 색상](/ko/utilities/forms/placeholder-color/)
- [입력 필드](/ko/components/forms/inputs/)
