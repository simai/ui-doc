---
title: "넘치는 콘텐츠 처리"
description: "요소 안에 들어가지 않는 콘텐츠를 그대로 표시할지, 잘라낼지, 스크롤할 수 있게 할지 정합니다."
---

# 넘치는 콘텐츠 처리

`overflow-*` 클래스는 두 축의 `overflow`를 함께 지정하거나 `overflow-x`와 `overflow-y`를 축별로 지정합니다. 높이나 너비가 제한되어 내용이 넘칠 수 있는 목록, 표, 패널, 카드에 사용하세요.

## 예제

### 두 축에 함께 적용하기

예제의 높이와 텍스트는 모두 같습니다. 각 예제 위의 레이블은 해당 예제에 적용한 클래스입니다.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto 및 overflow-scroll"}
:::

### 한 축에만 적용하기

`-x-`와 `-y-`를 포함하는 클래스는 한 축에만 적용됩니다. 다음 예제에서는 긴 줄을 가로로, 목록을 세로로 스크롤합니다.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* 및 overflow-y-*"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:overflow-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 값 선택하기

- `overflow-visible`는 기본값입니다. 콘텐츠가 요소 밖에도 표시되므로 이웃 요소와 겹칠 수 있습니다.
- `overflow-hidden`는 넘치는 콘텐츠를 자르고 스크롤바를 표시하지 않습니다. 이미지가 있는 카드의 둥근 모서리나 장식 레이어를 잘라낼 때 사용할 수 있습니다.
- `overflow-auto`는 콘텐츠가 넘칠 때만 스크롤바를 표시합니다. 대부분의 스크롤 영역에 적합합니다.
- `overflow-scroll`는 콘텐츠가 모두 들어가도 스크롤바 공간을 확보하므로 내용이 바뀌어도 배치가 밀리지 않습니다. macOS 기본 설정처럼 스크롤바를 콘텐츠 위에 겹쳐 표시하는 환경에서는 스크롤하는 동안에만 바가 보입니다.

### 넓은 표 가로로 스크롤하기

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### 높이가 고정된 패널 스크롤하기

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### 특정 화면 너비에서 스크롤하기

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다.

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## 제약 사항

- 한 축의 값이 `visible`가 아니면 브라우저는 다른 축의 `visible`를 `auto`로 계산합니다. 따라서 `overflow-x-hidden overflow-y-visible`를 사용하면 콘텐츠가 영역 밖으로 나오는 대신 세로로 스크롤됩니다.
- 콘텐츠가 잘리거나 스크롤되는 모습을 보려면 영역의 높이나 너비를 제한하세요.
- 내부에 포커스를 받을 수 있는 요소가 없는 스크롤 영역도 키보드로 조작할 수 있어야 합니다. 영역에 `tabindex="0"`와 접근 가능한 이름을 추가하세요.
- `overflow-visible`를 제외한 값은 요소의 경계에서 자식 요소의 그림자나 돌출된 부분을 자릅니다. 절대 위치로 배치한 도구 설명과 메뉴도 잘릴 수 있습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [스크롤 동작](/ko/utilities/overscroll/overscroll-behavior/)
- [텍스트 자르기](/ko/utilities/typography/text-overflow/)
- [가로세로 비율](/ko/utilities/layout/aspect-ratio/)
