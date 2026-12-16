---
title: "유틸리티 이름 읽는 법"
description: "클래스 이름을 구성하는 속성, 매개변수, 값과 조건을 구분하고 어떤 스타일이 언제 적용되는지 읽는 방법을 설명합니다."
---

# 유틸리티 이름 읽는 법

유틸리티 이름은 일정한 규칙을 따릅니다. 이 규칙을 알면 클래스 이름만 보고도 어떤 속성이 어떤 조건에서 바뀌는지 파악할 수 있습니다.

## 이름의 구조

기본 구성은 속성과 값입니다. 나머지 부분은 필요한 경우에만 붙입니다.

```text
[-][조건:][범위-]속성[-매개변수]-값
```

| 구성 요소 | 예 | 의미 |
|:---|:---|:---|
| 음수 부호 | `-m-2` | 음수 값을 적용합니다. |
| 조건 | `md:`, `hover:`, `cq-md:` | 규칙을 적용할 시점을 정합니다. [적용 조건](/ko/guide/utilities/conditions/)을 참고하세요. |
| 범위 | `min-`, `max-` | 속성의 하한이나 상한을 지정합니다. |
| 속성 | `p`, `w`, `bg`, `gap` | 바꿀 속성을 나타냅니다. |
| 매개변수 | `x`, `top`, `inline-start` | 축, 변 또는 모서리를 지정합니다. |
| 값 | `2`, `1/2`, `c4`, `primary` | 적용할 값입니다. [값](/ko/guide/utilities/values/)을 참고하세요. |

다음은 클래스 이름을 풀어서 읽은 예입니다.

| 클래스 | 의미 |
|:---|:---|
| `p-2` | 모든 방향의 안쪽 여백에 간격 척도의 `2`단계를 적용합니다. |
| `md:p-x-4` | `md` 이상에서 인라인 축 양쪽의 안쪽 여백에 `4`단계를 적용합니다. |
| `max-w-screen` | 최대 너비를 뷰포트 너비로 제한합니다. |
| `radius-top-inline-end-2` | 위쪽과 인라인 끝쪽이 만나는 모서리에 `2`단계의 둥글기를 적용합니다. |
| `hover:bg-primary` | 포인터를 올리면 배경이 `primary` 색으로 바뀝니다. |
| `-lg:m-2` | `lg` 이상에서 `2`단계에 해당하는 음수 바깥 여백을 적용합니다. |

## 속성 이름과 약어

대개 CSS 속성의 이름이나 알아보기 쉬운 일부를 사용합니다. 예를 들면 `overflow-y-auto`, `opacity-5`, `rotate-45`, `order-first`입니다. 자주 쓰는 속성에는 다음 약어가 있습니다.

| 표기 | 속성 | 예 |
|:---|:---|:---|
| `m`, `p` | `margin`, `padding` | `m-auto`, `p-2` |
| `w`, `h` | `width`, `height` | `w-full`, `h-screen` |
| `bg` | 배경 | `bg-primary`, `bg-cover` |
| `color` | 글자색 | `color-on-surface` |
| `z` | `z-index` | `z-8`, `z--1` |
| `col`, `row` | 그리드 배치와 간격 | `col-span-2`, `row-gap-1` |
| `items`, `self`, `content` | Flex와 Grid의 정렬 | `items-cross-center` |

값만으로 속성이 분명하면 속성 이름을 생략합니다. 표시 방식(`block`, `flex`, `grid`, `hidden`), 위치 지정(`static`, `relative`, `absolute`, `sticky`, `fixed`), 글꼴 계열(`sans`, `serif`, `mono`), 글자 굵기와 기울임(`bold`, `italic`), 텍스트 자르기(`truncate`)가 여기에 해당합니다.

약어를 일률적으로 만들 수는 없습니다. 너비에는 `w-`가 있지만 불투명도는 `o-`로 줄이지 않고 `opacity-`를 씁니다. 정확한 표기는 유틸리티 레퍼런스에서 확인하세요.

## 매개변수로 축, 변, 모서리 지정하기

매개변수는 속성 이름 바로 뒤에 오며, 요소의 어느 부분에 속성을 적용할지 정합니다.

**축.** `x`는 가로축, `y`는 세로축입니다. 예를 들어 `overflow-x-auto`, `gap-y-2`, `scale-x-2`에 쓰입니다. Flex와 Grid 정렬에서는 배치 방향을 따르는 주축을 `main`, 이에 수직인 교차축을 `cross`라고 합니다. `items-cross-center`와 `self-main-end`가 그 예입니다.

**변.** 위아래에는 물리적 방향인 `top`, `bottom`을 사용합니다. 가로 방향에는 **논리적 방향**인 `inline-start`(줄의 시작)와 `inline-end`(줄의 끝)를 사용합니다. 왼쪽에서 오른쪽으로 쓰는 문서에서는 왼쪽이 줄의 시작이고, 오른쪽에서 왼쪽으로 쓰는 문서에서는 오른쪽이 시작입니다.

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

가로 방향의 변과 정렬에는 `p-inline-start-*`, `m-inline-end-*`, `inline-start-0`, `text-start`, `float-inline-start`처럼 논리적 이름만 사용합니다. 이 유틸리티에는 `left`와 `right`가 없습니다. 이유는 [테마와 쓰기 방향](/ko/guide/utilities/conditions/#테마와-쓰기-방향)에서 설명합니다.

축의 양쪽을 함께 지정할 수도 있습니다. 안쪽 여백에는 `x`와 `y`(`p-x-2`, `p-y-2`), 바깥 여백에는 `inline`과 `block`(`m-inline-auto`, `m-block-2`)을 씁니다. 둘 다 논리적 방향을 따르므로 `p-x-2`도 `padding-inline-start`와 `padding-inline-end`를 설정합니다. `m-x-*`와 `p-inline-*` 조합은 지원하지 않습니다.

**모서리.** 모서리 이름은 세로 방향 뒤에 논리적 가로 방향을 붙여 만듭니다. 예를 들면 `radius-top-inline-start-2`와 `radius-bottom-inline-end-1/2`입니다. 한 변의 두 모서리를 함께 지정할 때는 `radius-top-2`, `radius-inline-end-2`처럼 방향을 하나만 씁니다.

매개변수 뒤에는 반드시 값이 옵니다. `p-top-2`의 `top`은 매개변수이고, `bg-top`의 `top`과 `text-start`의 마지막 부분은 각각 값입니다.

## 범위를 지정하는 `min-`과 `max-`

하한과 상한은 속성 이름 **앞에** 표시합니다. 예를 들면 `min-w-0`, `min-w-fit`, `max-w-full`, `max-w-screen`, `max-h-screen`입니다.

```text
max-w-screen
│   │ └──── 값
│   └────── 속성
└────────── 범위
```

`w-min`에서 `min`은 콘텐츠의 최소 너비를 뜻하는 값입니다. 반면 `min-w-0`에서는 속성 앞에 붙어 너비의 하한을 지정합니다.

## 음수 값

음수 부호는 조건까지 포함해 **클래스 맨 앞에** 붙입니다. 예를 들면 `-m-2`, `-m-top-1`, `-translate-x-1`, `-lg:m-2`입니다. 바깥 여백, 위치, 이동 거리처럼 음수가 의미 있는 속성에서만 사용할 수 있습니다. 안쪽 여백에는 음수가 없습니다.

`z--1`은 예외입니다. 이 경우 음수 부호는 `z-index`의 값인 `-1`에 속하므로 구분용 하이픈 뒤에 옵니다.

## 이름에 쓰이는 특수 문자

클래스 이름에는 콜론(`md:p-2`)과 슬래시(`w-1/2`)가 들어갈 수 있습니다. HTML의 `class` 속성에는 그대로 씁니다. CSS 선택자와 `querySelector`에서 쓸 때는 `.md\:p-2`, `.w-1\/2`처럼 특수 문자를 이스케이프해야 합니다.

**함께 보기:** [값](/ko/guide/utilities/values/), [적용 조건](/ko/guide/utilities/conditions/), [테마와 쓰기 방향](/ko/guide/utilities/conditions/#테마와-쓰기-방향).
