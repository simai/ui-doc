---
title: "텍스트 줄바꿈"
description: "줄바꿈, 제목의 줄 길이 균형, 단락 끝의 단어 배치를 조정합니다."
---

# 텍스트 줄바꿈

브라우저가 텍스트를 여러 줄로 나누는 방법을 지정합니다. 제목의 줄 길이를 고르게 하려면 `text-balance`, 단락 마지막 줄에 한 단어만 남지 않게 하려면 `text-pretty`, 텍스트를 한 줄로 유지하려면 `text-nowrap`를 사용하세요.

## 예제

각 예제 위에는 적용한 클래스가 표시됩니다. 클래스는 줄바꿈 문자를 추가하지 않으므로 복사한 텍스트는 그대로입니다.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 용도 |
|:---|:---|
| `text-wrap` | 블록 너비에 맞춰 일반 줄바꿈 |
| `text-balance` | 여러 줄의 짧은 제목이나 도입문 |
| `text-pretty` | 문단 |
| `text-nowrap` | 버튼, 레이블, 명령어, 코드 한 줄 |

```html
<h2 class="text-balance">여러 줄에 걸친 긴 제목</h2>
<p class="text-pretty">마지막 줄에 단어가 하나만 남지 않는 단락…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

`text-nowrap`를 쓰면 텍스트가 넘칠 수 있습니다. `overflow-auto`로 스크롤을 허용하거나 `truncate`로 넘친 부분을 자르세요.

## 제약 사항

- 브라우저는 `text-balance`를 몇 줄 정도의 짧은 블록에 적용합니다. 긴 글의 줄 길이는 균등하게 맞추지 않습니다.
- `text-balance`와 `text-pretty`를 지원하지 않는 브라우저에서는 일반적인 줄바꿈을 사용합니다.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [공백 처리](/ko/utilities/typography/white-space/)
- [줄바꿈](/ko/utilities/typography/word-break/)
- [텍스트 자르기](/ko/utilities/typography/text-overflow/)
