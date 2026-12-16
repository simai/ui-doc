---
title: "컨테이너 쿼리"
description: "요소를 쿼리 컨테이너로 지정해 그 안의 레이아웃을 컨테이너 너비에 맞춰 바꿉니다."
---

# 컨테이너 쿼리

`query-container`는 요소를 쿼리 컨테이너로 만듭니다. 자손 요소의 `cq-sm:`부터 `cq-xl:`까지의 조건은 뷰포트 대신 그 컨테이너의 너비를 기준으로 적용됩니다. 넓은 본문 열과 좁은 사이드바에서 재사용하는 카드, 위젯, 패널에 적합합니다.

## 예제

### 좁은 컨테이너와 넓은 컨테이너

두 컨테이너 모두 안쪽에 `grid grid-col-1 cq-sm:grid-col-2`를 사용합니다. 좁은 컨테이너(`max-w-g4`)에서는 카드가 한 열에 쌓이고, 넓은 컨테이너에서는 두 열로 나뉩니다. 좁은 화면에서 두 컨테이너 모두 기준 너비에 미치지 못하면 양쪽 모두 한 열로 표시됩니다.

:::example {id="utilities/layout/query-container" label="좁은 컨테이너와 넓은 컨테이너의 query-container"}
:::

### 이름이 있는 컨테이너

넓은 바깥 요소는 `query-container/sidebar`이고 좁은 안쪽 요소는 `query-container`입니다. `cq-sm:`은 가장 가까운 안쪽 컨테이너의 너비를 보므로 항목이 세로로 쌓입니다. `cq-sm/sidebar:`는 이름이 `sidebar`인 바깥 컨테이너를 기준으로 하므로 항목이 가로로 나열됩니다.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar와 cq-sm/sidebar:"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

[적용 조건](/ko/guide/utilities/conditions/): 위 두 클래스에는 화면 너비 접두사와 상태 접두사가 없습니다.

클래스와 변수는 배포본의 CSS에서 가져오며 해당 버전과 함께 갱신됩니다.

## 사용 방법

### 컨테이너와 접두사

바깥 요소에 `query-container`를 지정하고, 그 안에서 배치를 바꿀 요소에 `cq-*` 접두사가 붙은 클래스를 사용하세요. 각 조건의 기준 너비와 지원하는 클래스는 [컨테이너 너비에 따른 배치](/ko/utilities/layout/query-layout/)에서 확인할 수 있습니다.

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### 컨테이너를 이름으로 선택하기

`query-container/sidebar`는 컨테이너에 `sidebar`라는 이름을 붙입니다. `cq-sm/sidebar:`와 `md`, `lg`, `xl`에 해당하는 변형은 이 이름을 가진 가장 가까운 조상을 찾습니다. 그 사이에 있는 이름 없는 컨테이너는 건너뜁니다. 이름을 지정하지 않은 `cq-sm:`은 이름과 관계없이 가장 가까운 쿼리 컨테이너를 기준으로 하므로 `sidebar`도 선택할 수 있습니다.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### 컨테이너 너비와 화면 너비 중에서 선택하기

`sm:`부터 `xxl:`까지는 뷰포트 너비를, `cq-*`는 컨테이너 너비를 기준으로 합니다. 페이지 전체의 배치에는 화면 너비 조건을, 여러 크기의 열에 넣어 쓰는 블록에는 컨테이너 쿼리를 사용하세요.

## 제약 사항

- `query-container`는 `container-type: inline-size`를 설정하므로 컨테이너의 인라인 크기를 콘텐츠만으로 결정할 수 없습니다. 너비가 지정되지 않은 인라인 블록, 플로트 요소, 절대 위치 요소는 너비가 줄어듭니다. 너비를 명시하거나 부모 너비를 채우는 블록을 컨테이너로 지정하세요.
- 컨테이너 자신에게 붙인 `cq-*` 클래스는 바깥 쿼리 컨테이너의 너비에 반응합니다. 자신의 너비를 조건으로 삼으려면 해당 클래스를 자손 요소에 붙이세요.
- 이 버전에서 지원하는 컨테이너 이름은 `sidebar` 하나입니다.
- 컨테이너를 선언하는 클래스에는 화면 너비나 상태 접두사를 붙일 수 없습니다.

## 관련 문서

- [컨테이너 너비에 따른 배치](/ko/utilities/layout/query-layout/)
- [컨테이너](/ko/utilities/layout/container/)
- [유틸리티의 적용 조건](/ko/guide/utilities/conditions/)
