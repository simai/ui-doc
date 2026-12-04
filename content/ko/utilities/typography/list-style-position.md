---
title: "목록 마커 위치"
description: "목록 항목의 마커를 텍스트 영역 밖이나 안에 놓습니다."
---

# 목록 마커 위치

`list-outside`는 마커를 텍스트 영역 밖에, `list-inside`는 안에 배치합니다. 왼쪽 여백이 없는 좁은 블록에는 `list-inside`를 사용하세요.

## 예제

배경색은 목록 영역을 표시합니다. `list-inside`에서는 마커가 첫 줄에 포함되고 다음 줄은 마커 아래에서 시작합니다.

:::example {id="utilities/typography/list-style-position" label="list-outside 및 list-inside"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

기본적으로 마커는 바깥에 있고 `ul`에는 마커를 위한 여백이 있습니다. `list-inside`를 적용하면 이 여백을 제거할 수 있습니다.

```html
<ul class="list-inside p-0">
  <li>좁은 열 안의 항목</li>
</ul>
```

## 제약 사항

- `list-inside`에서는 줄바꿈된 줄이 텍스트가 아닌 마커 아래에서 시작합니다. 긴 목록 항목에는 `list-outside`를 유지하세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [목록 마커 모양](/ko/utilities/typography/list-style-type/)
