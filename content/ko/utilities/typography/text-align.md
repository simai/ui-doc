---
title: "텍스트 정렬"
description: "텍스트를 줄 시작, 중앙, 끝 또는 양쪽에 맞춥니다."
---

# 텍스트 정렬

블록 안의 텍스트 줄을 정렬합니다. `text-start`와 `text-end`는 쓰기 방향을 따르므로 오른쪽에서 왼쪽으로 쓰는 문서에서는 시작이 오른쪽입니다. 물리적인 왼쪽·오른쪽 정렬 대신 사용하세요.

## 예제

### 값

예제 위의 레이블은 적용한 클래스입니다.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### 쓰기 방향

같은 클래스를 왼쪽에서 오른쪽으로 쓰는 블록과 오른쪽에서 왼쪽으로 쓰는 블록에 적용했습니다.

:::example {id="utilities/typography/text-align-direction" label="text-start 및 text-end 적용 조건 dir=ltr 및 dir=rtl"}
:::

### 화면 너비

뷰포트 너비가 `md` 이상이면 텍스트가 줄 시작에 맞춰집니다.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:text-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

텍스트, 링크, 아이콘, 인라인 블록 등 블록 내부의 인라인 콘텐츠가 정렬됩니다. 블록 자체를 옮기려면 플렉스나 여백을 사용하세요.

```html
<td class="text-end num-tabular">1 204,50</td>
<p class="text-center md:text-start">카드 아래 설명</p>
```

표의 숫자에는 `num-tabular`를 적용하고 줄 끝에 맞추면 자릿수를 세로로 비교하기 쉽습니다.

## 제약 사항

- `text-justify`는 단어 사이의 공백을 늘립니다. 단 폭이 좁고 단어 줄바꿈(`hyphens`)이 없으면 단어 사이가 지나치게 벌어질 수 있습니다.
- 긴 글을 가운데 정렬하면 읽기 어렵습니다. `text-center`는 제목과 짧은 설명에 사용하세요.

## 관련 문서

- [쓰기 방향](/ko/guide/size-and-type/directions/)
- [숫자 글리프](/ko/utilities/typography/font-variant-numeric/)
