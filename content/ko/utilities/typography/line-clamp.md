---
title: "표시할 줄 수 제한"
description: "지정한 수의 줄까지만 표시하고 마지막 줄 끝에 말줄임표를 붙입니다."
---

# 표시할 줄 수 제한

`line-clamp-*` 클래스는 텍스트를 한 줄부터 여섯 줄까지 표시한 뒤 나머지를 숨기고 말줄임표를 붙입니다. 높이가 같은 카드나 목록의 설명에 사용하세요.

## 예제

같은 텍스트의 줄 수를 다르게 제한했습니다. `line-clamp-none`는 제한을 제거합니다.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

텍스트 블록에 클래스를 적용하세요. 한 줄만 표시할 때는 요소의 `display`를 바꾸지 않는 `truncate`도 사용할 수 있습니다.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">두 줄에 다 들어가지 않을 수 있는 상품명</h3>
  <p class="line-clamp-3 color-on-surface-variant">상품 설명…</p>
</article>
```

## 제약 사항

- 이 클래스는 요소의 기존 `display`를 `display: -webkit-box`로 바꾸므로 플렉스나 그리드 컨테이너에 바로 적용하지 말고 텍스트를 별도 요소로 감싸세요.
- `line-clamp-none`는 원래 값이 아니라 `display: block`를 적용합니다.
- 숨겨진 내용은 마크업에 남으므로 페이지 검색과 스크린 리더에서 찾을 수 있습니다. 전체 텍스트를 볼 수 있는 링크나 펼치기 기능을 제공하세요.
- 화면 너비 및 상태 접두사는 없습니다.

## 관련 문서

- [텍스트 자르기](/ko/utilities/typography/text-overflow/)
- [텍스트 줄바꿈](/ko/utilities/typography/text-wrap/)
