---
title: "공백 처리"
description: "마크업의 공백과 줄바꿈을 유지할지, 블록 너비에 맞춰 줄을 바꿀지 지정합니다."
---

# 공백 처리

`white-space` 속성으로 연속 공백을 합칠지, 마크업의 줄바꿈을 보존할지, 블록 너비에 맞춰 줄을 바꿀지 설정합니다. 주소, 시, 코드, 사용자가 입력한 글에 활용하세요.

## 예제

각 예제의 마크업에는 여러 공백, 줄바꿈, 둘째 줄 들여쓰기가 포함된 동일한 텍스트가 있습니다.

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 공백 | 원문의 줄바꿈 | 너비에 따른 줄바꿈 |
|:---|:---|:---|:---|
| `whitespace-normal` | 하나로 합침 | 공백으로 바꿈 | 허용 |
| `wrap-none` | 하나로 합침 | 공백으로 바꿈 | 아니요 |
| `pre` | 유지 | 유지 | 아니요 |
| `pre-line` | 하나로 합침 | 유지 | 허용 |
| `pre-wrap` | 유지 | 유지 | 허용 |

사용자가 입력한 댓글이나 주소에서 줄바꿈을 유지하려면 `pre-line`나 `pre-wrap`로 표시하세요.

```html
<p class="pre-line">{{ comment }}</p>
```

## 제약 사항

- `wrap-none`와 `pre`는 자동으로 줄을 바꾸지 않아 긴 줄이 블록 밖으로 나갑니다. `overflow-auto`로 스크롤을 추가하거나 `truncate`로 넘친 부분을 자르세요.
- `pre`와 `pre-wrap`는 마크업의 줄 앞쪽 공백도 보존합니다. 불필요한 들여쓰기가 생기지 않도록 텍스트를 줄 시작에 쓰세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [텍스트 줄바꿈](/ko/utilities/typography/text-wrap/)
- [줄바꿈](/ko/utilities/typography/word-break/)
- [텍스트 자르기](/ko/utilities/typography/text-overflow/)
