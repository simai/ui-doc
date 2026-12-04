---
title: "텍스트 자르기"
description: "한 줄에 들어가지 않는 텍스트를 블록 가장자리에서 자르거나 말줄임표로 표시합니다."
---

# 텍스트 자르기

블록에 다 들어가지 않는 텍스트의 끝을 잘라 내거나 말줄임표를 붙입니다. 제목, 주소, 파일명을 한 줄에 표시할 때는 `truncate`를 사용하세요.

## 예제

`truncate`는 필요한 속성을 한 번에 적용합니다. `t-ellipsis`와 `t-clip`는 `overflow-hidden`로 넘침을 숨기고 `wrap-none`로 줄바꿈을 막아야 효과가 나타납니다.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

`truncate`는 한 클래스로 줄바꿈을 막고, 넘치는 텍스트를 숨기고, 말줄임표를 붙입니다.

```html
<p class="truncate">이름이 아주 긴 보고서 파일.xlsx</p>
```

`t-ellipsis`와 `t-clip`는 `text-overflow`만 지정합니다. 다른 클래스나 컴포넌트 스타일에서 넘침과 줄바꿈을 이미 설정했을 때 사용하세요.

플렉스 항목은 기본적으로 내용보다 작게 줄어들지 않아 텍스트가 잘리지 않을 수 있습니다. 항목에 `min-w-0`를 적용하세요.

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">이름이 아주 긴 보고서 파일.xlsx</span>
</div>
```

## 제약 사항

- 말줄임표는 한 줄 끝에만 붙습니다. 여러 줄의 텍스트를 제한하려면 `line-clamp-*`를 사용하세요.
- 잘린 부분도 마크업에 남습니다. 독자가 전체 값을 알아야 한다면 툴팁이나 별도 페이지에 표시하세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [표시할 줄 수 제한](/ko/utilities/typography/line-clamp/)
- [공백 처리](/ko/utilities/typography/white-space/)
- [넘치는 콘텐츠](/ko/utilities/layout/overflow/)
