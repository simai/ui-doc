---
title: "컨테이너"
description: "화면 너비의 중단점에 맞춰 페이지 본문의 최대 너비와 양쪽 안쪽 여백을 설정합니다."
---

# 컨테이너

`container`는 사용 가능한 너비를 채우되 현재 화면의 중단점에 따라 최대 너비를 제한하고 양쪽에 안쪽 여백을 둡니다. 본문 열이나 머리글, 바닥글에 사용하면 넓은 화면에서 내용이 지나치게 늘어나지 않고 좁은 화면에서도 가장자리와 간격을 유지합니다.

## 예제

### 컨테이너와 가운데 정렬

점선은 사용 가능한 너비를, 밝은 배경은 안쪽 여백을 포함한 컨테이너를, 진한 배경은 콘텐츠를 나타냅니다. 미리보기 너비를 바꾸면서 각 중단점에서 최대 너비와 여백이 어떻게 달라지는지 확인하세요. 컨테이너는 기본적으로 줄 시작점에 놓입니다. 가운데에 놓으려면 `m-inline-auto`를 추가합니다.

:::example {id="utilities/layout/container" label="container와 m-inline-auto"}
:::

### 중단점부터 컨테이너 적용하기

너비 조건을 붙이면 지정한 중단점부터 클래스가 적용됩니다. 미리보기 너비가 `md` 미만이면 요소에 안쪽 여백과 최대 너비 제한이 없고, `md` 이상이면 컨테이너로 동작합니다.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); sm 이상: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); md 이상: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); lg 이상: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); xl 이상: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); xxl 이상: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

[적용 조건](/ko/guide/utilities/conditions/): 화면 너비에는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 사용할 수 있습니다. 상태 조건은 없습니다. 예: `sm:container`.

클래스와 변수는 배포본의 CSS에서 가져오며 해당 버전과 함께 갱신됩니다.

## 변수

컨테이너 클래스는 아래 테마 토큰을 참조합니다. 토큰을 바꾸면 그 토큰을 사용하는 클래스, 컴포넌트, 테마 전체에 반영됩니다. 공통 설정은 프로젝트 테마에서 지정하세요. [전체 토큰 목록](/ko/guide/colour/all-tokens/)

| 변수 | 기본값 |
|:---|:---|
| `--sf-container-gutter` | 테마에서 지정 |
| `--sf-space-1` | `var(--sf-b2); lg 이상: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); lg 이상: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `sm 이상: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); lg 이상: var(--sf-c2)` |
| `--sf-breakpoint-md` | `md 이상: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); lg 이상: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `lg 이상: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); lg 이상: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `xl 이상: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); lg 이상: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `xxl 이상: var(--sf-i0)` |
| `--sf-container-breakout-page` | 테마에서 지정 |

## 사용 방법

### 화면 너비에 따른 컨테이너 크기

`container`에는 항상 `width: 100%`가 적용되며 부모보다 넓어지지 않습니다. 화면 중단점에 따라 다음 최대 너비와 안쪽 여백이 적용됩니다.

| 화면 너비 | 최대 너비 | 줄 시작과 끝의 안쪽 여백 |
|:---|:---|:---|
| `sm` 미만 | 없음 | `--sf-space-1` |
| `sm` 이상 | `--sf-breakpoint-sm` | `--sf-space-2` |
| `md` 이상 | `--sf-breakpoint-md` | `--sf-space-3` |
| `lg` 이상 | `--sf-breakpoint-lg` | `--sf-space-4` |
| `xl` 이상 | `--sf-breakpoint-xl` | `--sf-space-5` |
| `xxl` 이상 | `--sf-breakpoint-xxl` | `--sf-space-6` |

브라우저의 기본 글자 크기에서는 각 단계의 최대 너비가 해당 단계의 시작 너비 이상입니다. 따라서 중단점을 막 넘었을 때는 컨테이너가 여전히 전체 너비를 채우며, 화면이 최대 너비보다 넓어지면 컨테이너는 더 커지지 않습니다.

### 가운데 정렬

컨테이너는 바깥 여백을 지정하지 않습니다. 가운데 정렬하려면 `m-inline-auto`를 추가하세요.

```html
<main class="container m-inline-auto">
  <!-- 페이지 콘텐츠 -->
</main>
```

### 화면 너비 조건 붙이기

`sm:container`부터 `xxl:container`까지의 조건부 클래스는 지정한 중단점부터 **한 단계의** 최대 너비와 여백을 적용합니다. 더 큰 중단점으로 넘어가도 그 값은 유지됩니다. 예를 들어 `md:container`의 최대 너비는 화면이 `xl`이어도 `--sf-breakpoint-md`입니다. 전체 화면 갤러리처럼 좁은 화면에서는 콘텐츠가 양쪽 가장자리를 채워야 할 때 사용하세요.

```html
<section class="md:container m-inline-auto">
  <!-- md 미만에서는 양쪽 가장자리까지 채움 -->
</section>
```

### 안쪽 여백 직접 지정하기

사이트 전체의 컨테이너 여백은 프로젝트 테마나 공통 조상 요소에 `--sf-container-gutter`를 설정해 조정합니다. 너비 조건이 붙은 컨테이너도 같은 변수를 참조하므로 머리글, 본문, 바닥글의 시작점이 맞춰집니다. 변수를 지정하지 않으면 위 표에 따라 단계별 여백이 적용됩니다.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

변수를 한 번 지정하면 모든 화면 너비에 같은 값이 적용됩니다. 화면이 넓어질수록 여백도 키우려면 테마에서 중단점별로 값을 지정하거나 기본값을 사용하세요.

### 컨테이너 중첩하기

바깥 컨테이너가 이미 가장자리 여백을 확보했다면, 그 안의 블록이나 전체 너비 영역에 있는 컨테이너에는 `container-flush`를 추가해 여백이 겹치지 않게 하세요. 이 클래스는 해당 요소의 여백만 없앱니다. 더 안쪽의 컨테이너는 자체 여백을 유지합니다.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- 블록 콘텐츠를 페이지의 나머지 콘텐츠와 정렬 -->
    </div>
  </section>
</main>
```

### 다른 최대 너비 설정하기

넓은 화면에서 컨테이너에 다른 최대 너비를 적용하려면 조상 요소에 [`max-container-{1–8}`](/ko/utilities/layout/max-container/) 클래스를 지정하세요.

## 제약 사항

- 컨테이너의 여백은 논리적 방향을 따릅니다. 오른쪽에서 왼쪽으로 쓰는 문서에서도 줄의 시작과 끝에 맞춰 적용됩니다.
- `container`는 `max-width`와 안쪽 여백을 설정합니다. 같은 요소에 너비 또는 안쪽 여백 유틸리티를 추가하면 그 값이 바뀔 수 있습니다.
- 컨테이너 단계는 부모 요소가 아닌 뷰포트의 너비를 기준으로 합니다. 요소가 실제로 배치된 영역의 너비에 맞추려면 [컨테이너 쿼리](/ko/utilities/layout/query-container/)를 사용하세요.

## 관련 문서

- [컨테이너의 최대 크기](/ko/utilities/layout/max-container/)
- [컨테이너 쿼리](/ko/utilities/layout/query-container/)
- [바깥 여백](/ko/utilities/indents/margin/)
