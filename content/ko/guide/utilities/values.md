---
title: "유틸리티의 값"
description: "간격 단계, 고정 크기, 비율, 색상 역할 등 속성마다 어떤 값을 쓸 수 있는지 살펴봅니다."
---

# 유틸리티의 값

유틸리티 이름의 마지막 부분은 값입니다. 쓸 수 있는 값의 종류는 속성에 따라 다릅니다.

## 인터페이스 간격 척도

안쪽 여백, 바깥 여백, 요소 사이의 간격(`p-`, `m-`, `gap-`, `space-x-`)에는 `0`, `1/4`, `1/3`, `1/2`, `1`부터 `8`까지의 간격 단계를 쓸 수 있습니다. 각 단계는 `--sf-space-*` 토큰을 참조합니다.

```css
.p-2 { padding: var(--sf-space-2); }
```

이 척도에서 중요한 것은 **단계 사이의 상대적인 크기**입니다. `2`는 `1`보다 크고 `1/2`은 `1`보다 작습니다. 컴포넌트 크기에도 같은 원리를 적용합니다. 좁은 간격에는 분수 단계, 넓은 간격에는 정수 단계를 사용합니다. [크기의 상대적 단계](/ko/guide/size-and-type/scales/#상대적-단계)와 [간격 척도](/ko/guide/size-and-type/spacing/#간격-척도)를 참고하세요.

토큰의 실제 값은 기기에 따라 달라집니다. 좁은 화면에서 `--sf-space-1`은 `--sf-b2`이고, `lg` 이상에서는 `--sf-b6`입니다. 같은 `p-1` 클래스를 사용해도 화면에 맞춰 여백이 커지므로 일반적인 간격에는 화면 너비 조건을 따로 지정할 필요가 없는 경우가 많습니다. [모바일과 데스크톱 모드](/ko/guide/utilities/conditions/#모바일과-데스크톱-모드)와 [기기별 간격 값 표](/ko/guide/size-and-type/spacing-scale/)에서 자세히 알아보세요.

텍스트 크기도 마찬가지입니다. `text-1`부터 `text-12`까지의 정수 단계와 `text-1/4`부터 `text-1/2`까지의 분수 단계는 텍스트 토큰에서 글자 크기와 줄 높이를 가져옵니다. [타이포그래피](/ko/guide/size-and-type/typography/)

## 고정 크기

정확한 크기가 필요하면 기본 크기 척도를 사용합니다. 범위를 나타내는 문자와 숫자를 조합한 `a0`부터 `i9`까지의 값이 있으며, 각각 `rem` 단위의 기본 토큰 `--sf-a0`부터 `--sf-i9`까지에 대응합니다.

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

고정값은 크기, 여백, 위치, 이동 거리에 쓸 수 있습니다. 예를 들면 `p-a4`, `m-top-b2`, `top-c0`, `translate-x-a8`입니다. 아이콘, 아바타, 너비가 정해진 열처럼 실제로 크기를 고정해야 할 때 사용하세요. 일반적인 화면 배치에는 기기에 맞게 조정되는 [인터페이스 간격 척도](#인터페이스-간격-척도)가 적합합니다.

가는 선에는 CSS 픽셀 하나를 뜻하는 특수 값 `px`를 씁니다(`h-px`). 다른 픽셀 값은 지원하지 않습니다. 레퍼런스 표의 픽셀 수는 비교를 위해 `1rem = 16px`로 환산한 값입니다.

## 분수, 백분율, 뷰포트

부모 요소에 대한 상대 크기는 **분수**로 지정합니다. 예를 들면 `w-1/2`, `w-2/3`, `w-3/4`, `w-5/12`입니다. 분모로 쓸 수 있는 수는 2, 3, 4, 5, 6, 12이며, 분모가 12인 값은 12열 그리드에 대응합니다. `full`은 100%를 뜻합니다(`w-full`, `h-full`).

너비에는 1부터 99까지의 정수로 **백분율**을 지정할 수도 있습니다. 예를 들어 `w-23`은 `width: 23%`입니다.

뷰포트를 기준으로 한 크기에는 `screen`을 사용합니다. 예를 들면 `w-screen`, `h-screen`, `h-screen-1/2`, `min-h-screen`입니다. 주소 표시줄이 나타나거나 사라지면서 뷰포트 높이가 달라지는 모바일 브라우저에서는 `h-screen-small`, `h-screen-large`, `h-screen-dynamic`을 사용할 수 있습니다. 각 클래스는 토큰을 통해 해당 뷰포트 단위를 적용합니다.

콘텐츠에 맞춘 크기에는 `min`, `max`, `fit`을 사용합니다(`w-min`, `w-fit`, `min-w-fit`). 그리드 트랙에는 `fr`을 사용합니다(`auto-cols-fr`, `auto-rows-fr`).

## 이름으로 지정하는 값과 두 상태를 나타내는 값

여러 속성은 `auto`, `none`, `hidden`, `scroll`, `cover`, `contain`, `subgrid` 같은 키워드를 받습니다. 두 상태를 전환하는 클래스는 짝을 이룹니다. 예를 들면 `italic`과 `italic-none`, `visible`과 `invisible`, `grow`와 `grow-none`, `shrink`와 `shrink-none`입니다.

## 속성에 따라 뜻이 달라지는 숫자

일부 속성은 숫자를 각도나 순서처럼 고유한 의미로 해석합니다. 이런 속성에서 지원하는 값은 정해져 있습니다.

- 회전과 기울임의 단위는 도입니다. 예를 들어 `rotate-45`는 45° 회전이며, `rotate-90`, `skew-x-3`도 사용할 수 있습니다. 허용 각도는 0, 1, 2, 3, 5, 15, 45, 90, 180이며 기울임은 15°까지입니다.
- 불투명도의 숫자는 10분의 1 단위입니다. `opacity-5`는 0.5, `opacity-full`은 1입니다.
- 배치 순서에는 `order-1`부터 `order-12`까지의 번호와 `order-first`, `order-last`가 있습니다.
- 쌓임 순서에는 `z-0`부터 `z-9`까지의 단계와 `z--1`, `z-auto`가 있습니다.
- 종횡비는 가로와 세로의 비율입니다. 예를 들면 `aspect-16x9`, `aspect-1x1`입니다.

## 색상

유틸리티에서는 색상을 **역할**로 지정합니다. 같은 역할이 밝은 테마와 어두운 테마에서 각각 적절한 색을 제공합니다. [색상 역할](/ko/guide/colour/colour-roles/)

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

배경 역할(`bg-primary`, `bg-surface-container`)과 그 위의 텍스트 역할은 짝을 맞춥니다. 텍스트에는 대응하는 `on-` 역할(`color-on-primary`, `color-on-surface`)을 사용합니다. 컨트롤의 테두리에는 `border-outline`, 영역의 경계에는 `border-outline-variant`를 사용합니다.

`inherit`는 부모의 색을 상속하고, `current`는 현재 글자색을 사용하므로 테두리나 아이콘에 유용합니다. `transparent`는 투명색입니다.

개별 팔레트 단계에 대응하는 클래스는 없습니다. 인터페이스에는 색상 역할을 선택하고, 역할에 없는 색조는 [정적 팔레트](/ko/guide/colour/palettes/#고정-팔레트)에서 가져오세요.

## 방향과 정렬

방향과 정렬은 매개변수로 쓰이기도 하고, 다음처럼 값으로 쓰이기도 합니다.

| 값 | 쓰임 |
|:---|:---|
| `row`, `col` | Flex 배치 방향: `flex-row`, `flex-col` |
| `x`, `y` | 반복이나 스크롤이 적용되는 축: `bg-repeat-x`, `resize-y`, `snap-x` |
| `start`, `end`, `center` | 쓰기 방향을 고려한 축 정렬 |
| `between`, `around`, `evenly` | 남는 공간 분배 |
| `stretch`, `baseline` | 늘이기, 기준선 정렬 |
| `top`, `middle`, `bottom` | 줄 안에서의 세로 정렬: `text-middle` |

`start`와 `end`는 논리적 방향입니다. 오른쪽에서 왼쪽으로 쓰는 문서에서 `text-start`는 텍스트를 오른쪽에 정렬합니다.

**함께 보기:** [색상 역할](/ko/guide/colour/colour-roles/), [크기의 상대적 단계](/ko/guide/size-and-type/scales/#상대적-단계), [간격 척도](/ko/guide/size-and-type/spacing/#간격-척도), [타이포그래피](/ko/guide/size-and-type/typography/).
