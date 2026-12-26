---
title: "세로 정렬"
description: "텍스트 줄 안의 인라인 요소를 기준선, 위, 가운데 또는 아래에 맞춥니다."
---

# 세로 정렬

인라인 요소나 표 셀의 세로 위치를 기준선, 줄의 위, 가운데, 아래에 맞추거나 위 첨자와 아래 첨자 위치로 옮깁니다. 본문 안의 아이콘이나 이미지, 표의 셀에 사용하세요.

## 예제

### 줄 안에서의 위치

사각형은 글줄 안의 인라인 요소입니다. 배경색은 줄 높이를 나타냅니다.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### 위 첨자와 아래 첨자

`text-sup`는 요소를 위 첨자 위치로 올리고 `text-sub`는 아래 첨자 위치로 내립니다.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup 및 text-sub"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

클래스는 부모가 아니라 정렬할 인라인 요소 자체에 적용하세요.

```html
<p>저장됨 <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">표에서 행의 위쪽에 맞춘 셀</td>
```

수식이나 단위처럼 의미가 있는 첨자에는 `sup`와 `sub` 태그를 사용하세요. `text-sup`와 `text-sub`는 시각적인 위치만 조정할 때 사용합니다.

## 제약 사항

- 이 클래스는 인라인 요소와 표 셀에 적용됩니다. 플렉스나 그리드 컨테이너 안의 블록은 `items-*`와 `self-*` 클래스로 정렬하세요.
- `text-sup`와 `text-sub`는 글자 크기를 줄이지 않습니다. 작은 첨자에는 `text-1/2`를 추가하세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [텍스트 정렬](/ko/utilities/typography/text-align/)
