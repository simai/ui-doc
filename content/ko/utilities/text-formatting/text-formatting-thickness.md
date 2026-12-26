---
title: "텍스트 장식선 두께"
description: "밑줄 및 기타 텍스트 장식선의 두께를 지정합니다."
---

# 텍스트 장식선 두께

숫자가 붙은 `decoration-*` 클래스는 장식선의 두께를 지정합니다. 활성 메뉴 항목이나 강조한 용어의 선을 더 뚜렷하게 하거나 가늘게 만들 때 사용하세요.

## 예제

밑줄 두께가 다른 텍스트입니다. 예제 위에는 적용한 클래스가 표시됩니다.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="선 굵기 척도"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 사용 방법

두께 클래스만으로는 선이 그려지지 않습니다. `underline`, `overline`, `line-through` 요소나 링크에 추가하세요. `decoration-auto`는 브라우저가 두께를 선택하고 `decoration-font`는 글꼴 값을 사용합니다.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/ru/">활성 섹션</a>
```

## 제약 사항

- `decoration-0`는 두께를 0으로 지정합니다. 확실하게 선을 없애려면 `decoration-none`를 사용하세요.
- 척도 단위가 `rem`이므로 글꼴 크기가 커져도 두께는 늘어나지 않습니다.

## 관련 문서

- [텍스트 장식선](/ko/utilities/text-formatting/text-decoration/)
- [텍스트 장식선 스타일](/ko/utilities/text-formatting/text-decoration-style/)
- [밑줄 간격](/ko/utilities/text-formatting/text-decoration-offset/)
