---
title: "텍스트 장식선 스타일"
description: "텍스트 장식선을 실선, 이중선, 점선, 파선 또는 물결선으로 표시합니다."
---

# 텍스트 장식선 스타일

장식선의 모양을 정합니다. 오류의 물결선이나 도구 설명이 있는 용어의 파선처럼 특별한 의미의 밑줄을 구분할 때 사용하세요.

## 예제

밑줄에 서로 다른 선 스타일을 적용했습니다. 위 레이블은 적용한 클래스입니다.

:::example {id="utilities/text-formatting/text-decoration-style" label="선 스타일"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

스타일만 적용해서는 선이 생기지 않습니다. `underline`, `overline`, `line-through`를 적용한 요소나 링크에 추가하세요. 기본값은 실선이고 `decoration-solid`로 복원합니다.

```html
<abbr class="underline decoration-dotted" title="Cascading Style Sheets">CSS</abbr>
<span class="underline decoration-wavy decoration-error">오타</span>
```

## 제약 사항

- 가는 점선이나 파선은 잘 보이지 않을 수 있습니다. 두께를 `decoration-2` 이상으로 지정하세요.
- 선 모양만으로 의미를 전달하지 마세요.

## 관련 문서

- [텍스트 장식선](/ko/utilities/text-formatting/text-decoration/)
- [텍스트 장식선 두께](/ko/utilities/text-formatting/text-formatting-thickness/)
- [텍스트 장식선 색상](/ko/utilities/text-formatting/text-decoration-color/)
