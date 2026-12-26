---
title: "배경 크기"
description: "배경 이미지를 요소 크기에 맞춰 채우거나 전체 이미지가 들어가게 하거나 지정한 너비로 조절합니다."
---

# 배경 크기

`bg-auto`, `bg-cover`, `bg-contain`, `bg-size-*`는 배경 이미지의 배율인 `background-size`를 지정합니다. 블록 전체를 덮는 표지에는 `bg-cover`, 전체 이미지 표시에는 `bg-contain`, 정확한 타일이나 아이콘 너비에는 `bg-size-*`를 사용하세요.

## 예제

### 키워드

`bg-auto`는 원래 크기, `bg-cover`는 요소를 채우고 넘치는 부분 자르기, `bg-contain`는 이미지 전체를 맞추고 남는 가장자리 비우기입니다.

:::example {id="utilities/background/background-size" label="bg-auto, bg-cover 및 bg-contain"}
:::

### 백분율 및 척도

`bg-size-{백분율}`는 요소 너비에 대한 백분율을, `bg-size-{단계}`는 크기 척도에 따른 이미지 너비를 지정합니다. 높이는 이미지 비율에 맞춰집니다.

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:bg-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## 사용 방법

### 선택 기준

| 클래스 | 동작 |
| :--- | :--- |
| `bg-auto` | 이미지의 원래 크기(브라우저 기본값) |
| `bg-cover` | 요소를 채우고 이미지 가장자리를 자름 |
| `bg-contain` | 이미지 전체를 표시하고 남는 가장자리를 비움 |
| `bg-size-0` … `bg-size-100` | 요소 너비에 대한 백분율 |
| `bg-size-a0` … `bg-size-i9` | 크기 척도의 너비 |

### 표지

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### 패턴 타일

파일의 원래 크기와 관계없이 척도의 값으로 타일 간격을 지정합니다.

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### 화면 너비

너비 접두사를 붙이면 지정한 너비부터 적용됩니다. `bg-contain md:bg-cover`는 좁은 화면에서 이미지 전체를 표시하고 넓은 화면에서 블록을 채웁니다.

## 제약 사항

- `bg-size-*`는 너비 하나만 지정합니다. 높이를 따로 정하는 클래스는 없습니다.
- `bg-size-a0` … `bg-size-i9` 척도 단위는 `rem`이므로 글꼴 크기와 함께 커집니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [배경 위치](/ko/utilities/background/background-position/)
- [배경 반복](/ko/utilities/background/background-repeat/)
- [배경 기준 영역](/ko/utilities/background/background-origin/)
