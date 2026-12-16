---
title: "목록 마커 모양"
description: "목록 마커를 점, 번호 또는 표시 없음으로 설정합니다."
---

# 목록 마커 모양

`list-disc`는 점, `list-decimal`는 번호, `list-none`는 마커 없음을 지정합니다. 메뉴, 태그, 카드처럼 표시하는 목록에는 `list-none`를 사용하세요.

## 예제

태그와 별개로 마커 모양이 달라집니다. 예제의 `ol`에는 점, `ul`에는 번호를 적용했습니다.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

순서가 중요하면 `ol`, 중요하지 않으면 `ul`를 사용하세요. 클래스는 마커의 모양만 바꿉니다.

```html
<ul class="list-none p-0 flex gap-2">
  <li>홈</li>
  <li>카탈로그</li>
</ul>
```

`list-none`는 마커 여백을 제거하지 않습니다. 여백은 `p-0`로 없애세요.

## 제약 사항

- Safari에서 VoiceOver는 `list-style-type: none`를 적용한 목록을 목록으로 알리지 않습니다. 목록 의미가 필요하면 `ul`나 `ol`에 `role="list"`를 추가하세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [목록 마커 위치](/ko/utilities/typography/list-style-position/)
