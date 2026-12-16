---
title: "배경 고정 방식"
description: "페이지나 요소 내부를 스크롤할 때 배경 이미지가 함께 움직일지 지정합니다."
---

# 배경 고정 방식

`bg-scroll`, `bg-local`, `bg-fixed` 클래스는 `background-attachment`를 지정해 배경을 요소의 프레임, 내부 콘텐츠 또는 브라우저 창에 고정합니다. 자체 스크롤이 있는 배경 이미지 블록이나 페이지가 움직여도 배경이 제자리에 머무는 효과에 사용하세요.

## 예제

각 패널을 휠이나 터치로 스크롤하거나 Tab 키로 포커스를 옮긴 뒤 키보드로 스크롤하세요. `bg-scroll`는 패널 안에 배경을 고정하고 `bg-local`는 콘텐츠와 함께 스크롤하며 `bg-fixed`는 브라우저 창에 고정합니다.

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local 및 bg-fixed"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:bg-fixed`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

| 클래스 | 요소 안의 콘텐츠를 스크롤할 때 | 페이지를 스크롤할 때 |
| :--- | :--- | :--- |
| `bg-scroll` | 제자리에 유지 | 요소와 함께 이동 |
| `bg-local` | 콘텐츠와 함께 이동 | 요소와 함께 이동 |
| `bg-fixed` | 제자리에 유지 | 창을 기준으로 제자리에 유지 |

`bg-scroll`는 브라우저 기본값입니다. 넓은 화면에서 다른 클래스의 설정을 기본값으로 복원할 때 사용하세요.

### 크기와 위치 함께 지정하기

고정 방식 클래스는 배경의 기준만 정합니다. 크기, 위치, 반복은 각 속성의 클래스로 지정하고 이미지는 프로젝트 CSS나 `style` 속성에서 `background-image`로 지정하세요.

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### 화면 너비

너비 접두사는 지정한 너비부터 적용됩니다. 예를 들어 `md:bg-fixed`는 넓은 화면에서만 고정 배경을 사용합니다.

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## 제약 사항

- 모바일 브라우저는 `bg-fixed`를 무시하고 `bg-scroll`처럼 표시할 수 있으므로 너비 접두사를 사용하세요.
- `bg-fixed`는 스크롤할 때마다 배경을 다시 그리므로 긴 페이지에서는 느려질 수 있습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [배경 크기](/ko/utilities/background/background-size/)
- [배경 위치](/ko/utilities/background/background-position/)
- [넘치는 콘텐츠](/ko/utilities/layout/overflow/)
