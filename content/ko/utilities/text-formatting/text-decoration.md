---
title: "텍스트 장식선"
description: "텍스트에 밑줄, 윗줄, 취소선을 표시하거나 링크의 밑줄처럼 기존 선을 제거합니다."
---

# 텍스트 장식선

텍스트에 밑줄, 윗줄, 취소선을 표시하거나 장식선을 제거합니다. 링크의 밑줄을 없애거나 포인터를 올렸을 때만 보이게 하거나 이전 값을 취소선으로 표시할 때 사용하세요.

## 예제

### 선 종류

예제 위의 레이블은 적용한 클래스입니다.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### 상태

상태 접두사는 해당 상태에서만 선을 적용합니다. 첫 링크에 포인터를 올리고 두 번째에는 Tab 키로 포커스를 준 뒤 세 번째를 길게 누르세요.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus: 및 active:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `active:`, `focus:`, `hover:` 상태를 지원합니다. 예: `active:underline`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

이 클래스는 선 종류만 지정합니다. 색상, 스타일, 두께, 간격은 별도 클래스로 정하며, 장식선이 있는 요소에 추가합니다.

```html
<a class="decoration-none hover:underline" href="/ru/">문서</a>
<p class="underline decoration-wavy decoration-error decoration-2">철자가 틀린 단어</p>
<span class="line-through color-on-surface-variant">19,900원</span>
```

`decoration-none`는 요소 자체의 선을 제거합니다. 조상이 그린 선은 자손의 클래스로 없앨 수 없으므로 조상에서 제거하세요.

## 제약 사항

- `underline`, `overline`, `line-through`는 각각 `text-decoration-line` 전체를 지정하므로 함께 적용되지 않습니다. 캐스케이드에서 우선하는 하나만 남습니다.
- 밑줄은 본문 링크를 알아보는 익숙한 표시입니다. 제거한다면 글자색으로 구분하고 포인터를 올리거나 포커스를 받았을 때 밑줄을 제공하세요.

## 관련 문서

- [텍스트 장식선 색상](/ko/utilities/text-formatting/text-decoration-color/)
- [텍스트 장식선 스타일](/ko/utilities/text-formatting/text-decoration-style/)
- [텍스트 장식선 두께](/ko/utilities/text-formatting/text-formatting-thickness/)
- [밑줄 간격](/ko/utilities/text-formatting/text-decoration-offset/)
- [링크](/ko/utilities/links/links-formatting/)
