---
title: "밑줄 간격"
description: "밑줄을 텍스트에서 떨어뜨려 글자 아래로 내려오는 획과 겹치지 않게 합니다."
---

# 밑줄 간격

`decoration-offset-*` 클래스는 텍스트와 밑줄 사이 거리를 지정합니다. 밑줄이 글자의 아래쪽 획과 겹치거나 텍스트보다 더 아래에 있어야 할 때 사용하세요.

## 예제

밑줄 간격을 다르게 적용했습니다. 예제 위 레이블은 적용한 클래스입니다.

:::example {id="utilities/text-formatting/text-decoration-offset" label="간격 척도"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 사용 방법

간격은 밑줄에만 적용됩니다. `underline` 요소나 링크에 클래스를 추가하세요. `decoration-offset-auto`는 브라우저가 정하는 기본 간격으로 복원합니다.

```html
<a class="underline decoration-offset-2" href="/ru/">문서</a>
```

`decoration-*` 두께와 간격을 함께 조절하면 활성 메뉴 항목 등에서 밑줄을 뚜렷한 장식으로 표시할 수 있습니다.

## 제약 사항

- `overline` 및 `line-through` 선에는 이 간격이 적용되지 않습니다.
- 척도 단위가 `rem`이므로 글꼴 크기와 함께 증가하지 않습니다. 매우 큰 텍스트에서는 간격이 작게 보일 수 있습니다.

## 관련 문서

- [텍스트 장식선](/ko/utilities/text-formatting/text-decoration/)
- [텍스트 장식선 두께](/ko/utilities/text-formatting/text-formatting-thickness/)
