---
title: "설명 목록"
description: "사이트 요약, 서버 정보, 레코드 헤더, 작업 매개변수 등을 레이블과 값의 쌍으로 표시합니다."
---

# 설명 목록

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

설명 목록은 사이트 요약, 서버 정보, 레코드 헤더, 작업 매개변수, 라이선스 정보를 레이블과 값의 쌍으로 표시합니다. 값에 링크를 걸거나 경로를 고정폭 글꼴로 표시하고 복사 버튼을 붙일 수 있습니다. 상태 아이콘과 보조 설명도 지원합니다. 컴포넌트는 페이지가 제공한 데이터를 표시하며 직접 데이터를 불러오거나 저장하지 않습니다.

값을 제자리에서 편집하려면 [레코드 속성](/ko/sets/view/properties/)을 사용하세요.

## 예제

:::example {id="smart-components/list-description/overview" label="사이트 정보" preview=sandbox log_console=true log_open=false}
:::

## 마크업

서버가 출력하는 JSON 블록 또는 요소의 `items` 프로퍼티로 행을 전달합니다.

```html
<sf-list-description label="사이트 정보">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "주소", "value": "shop.example", "href": "https://shop.example/"},
      {"label": "문서 루트", "value": "/var/www/shop/public", "mono": true, "copy": true},
      {"label": "인증서", "value": "12월 12일까지 유효", "status": "success",
       "hint": "Let's Encrypt에서 자동 갱신"}
    ]}
  </script>
</sf-list-description>
```

각 행에 사용할 수 있는 필드는 다음과 같습니다.

| 필드 | 필수 여부 | 의미 |
|:---|:---|:---|
| `label` | 필수 | 행 이름입니다. 레이블이 없는 행은 표시하지 않습니다. |
| `value` | | JSON으로 전달한 값은 텍스트로 표시합니다. 숫자는 그대로, 목록은 쉼표로 구분해 표시합니다. |
| `id` | | 링크 이벤트에 포함할 행 식별자입니다. |
| `mono` | | 경로, 해시, 키 등을 고정폭 글꼴로 표시합니다. |
| `copy` | | 값 뒤에 복사 버튼을 추가합니다. |
| `href` | | 값을 링크로 표시합니다. |
| `status` | | `success`, `warning`, `error`, `info`는 값 앞에 상태 아이콘을 추가합니다. `neutral` 또는 빈 값이면 아이콘을 생략합니다. |
| `hint` | | 값 아래에 표시할 보조 설명입니다. |

레이블 열의 너비는 가장 긴 레이블에 맞추되 `--sf-list-description-label-width`(기본 40%)를 넘지 않습니다. 값은 그 옆에서 같은 시작선에 맞춰집니다. 목록 위에 제목이 없으면 요소의 `label`로 스크린 리더용 이름을 지정하세요. 행이 없으면 아무것도 그리지 않습니다.

## 변형

### 레이아웃

`layout` · 기본값 `auto` · [속성](#속성)

`columns`는 항상 두 열로 표시하고 `stacked`는 레이블을 값 위에 놓습니다. `auto`는 공간이 충분하면 두 열을 사용하고 휴대전화나 좁은 사이드 패널에서는 위아래로 배치합니다.

:::example {id="smart-components/list-description/layout" label="두 열과 세로 배치" preview=sandbox}
:::

### 크기

`size` · 기본값 `1` · [속성](#속성)

`1/2`는 사이드 패널용, `1`은 기본, `2`는 큰 크기입니다. 레이블, 값, 보조 설명과 행 높이가 함께 달라집니다. 한 줄짜리 행은 같은 크기의 입력 필드와 높이가 같습니다.

:::example {id="smart-components/list-description/sizes" label="크기 1/2, 1, 2" preview=sandbox}
:::

### 행 구분선

`dividers` · 기본값 꺼짐 · [속성](#속성)

행 사이에 가는 선을 표시합니다. 긴 목록이나 설정 표 안에서 항목을 구분할 때 사용하세요.

:::example {id="smart-components/list-description/dividers" label="구분선 표시 여부" preview=sandbox}
:::

### 긴 값

`overflow` · 기본값 `wrap` · [속성](#속성)

`wrap`은 경로나 해시처럼 긴 값도 줄바꿈하여 페이지 너비를 유지합니다. `truncate`는 한 줄 끝에 말줄임표를 표시합니다. 마우스를 올리면 툴팁으로 전체 값을 볼 수 있고, 클릭하거나 Tab으로 포커스를 옮기면 포커스가 있는 동안 제자리에서 펼쳐집니다.

:::example {id="smart-components/list-description/overflow" label="줄바꿈과 말줄임" preview=sandbox}
:::

## 상태

### 빈 값

`empty-text` · [속성](#속성)

값이 없는 행에는 대체 문구를 표시합니다. 이때 값의 링크와 복사 버튼은 생략합니다.

:::example {id="smart-components/list-description/empty" label="빈 값의 대체 문구" preview=sandbox}
:::

## 동작

### 링크와 복사

값 링크를 클릭하면 먼저 `{id, href}`를 담은 `sf-list-description-navigate` 이벤트가 발생합니다. 라우터를 사용하는 페이지는 이 요청을 취소하고 직접 이동할 수 있습니다. 취소하지 않으면 브라우저가 `href`로 이동합니다. 보조 키를 누른 채 클릭하거나 마우스 가운데 버튼으로 클릭하면 이 요청 없이 브라우저의 기본 링크 동작을 따릅니다. 첫 번째 예제에서는 요청을 취소하고 로그에 기록합니다.

[복사 버튼](/ko/smart/actions/copy-button/)은 목록보다 한 단계 작은 크기로 값의 첫 줄 중앙에 맞춰집니다. 버튼 때문에 행 높이가 늘어나지 않습니다.

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## 접근성

- 내부 구조는 설명 목록 `dl`입니다. 레이블은 `dt`, 값은 `dd`이므로 스크린 리더가 항목 수와 각 레이블에 대응하는 값을 안내할 수 있습니다.
- `label`을 지정하면 해당 이름을 가진 그룹이 됩니다.
- 상태는 값 앞에서 텍스트로 안내합니다. 상태 아이콘은 장식입니다.
- 복사 버튼의 접근 가능한 이름에는 복사할 항목의 레이블이 들어갑니다.
- 목록 자체는 포커스를 받지 않습니다. Tab으로 링크, 복사 버튼, 말줄임 처리된 값을 탐색하고 Enter로 링크 열기나 복사를 실행합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 허용값 | 동작 |
|:---|:---|:---|:---|:---|
| `label` | 문자열 | 비어 있음 | — | 목록을 식별할 제목이 없을 때 스크린 리더가 읽을 이름입니다. |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 레이블, 값, 설명과 행의 크기입니다. 사이드 패널에는 `1/2`를 사용합니다. |
| `layout` | 문자열 | `auto` | `auto`, `columns`, `stacked`, `grid` | `columns`는 레이블과 값을 나란히 놓고 레이블 열을 가장 긴 항목에 맞추되 `--sf-list-description-label-width`로 제한합니다. `stacked`는 레이블을 값 위에 둡니다. `auto`는 20rem 이하의 열이나 휴대전화(`md` 미만)에서 위아래로, 24rem 사이드 패널부터 나란히 배치합니다(C180 (3)). 레코드 헤더 요약용 `grid`는 각 레이블 아래에 값을 두고 11rem짜리 열을 공간이 허용하는 만큼, 최대 `columns`개까지 표시합니다. 값은 한 줄로 줄이며 `title`에 전체 텍스트를 제공합니다. |
| `columns` | 문자열 | `4` | `1`, `2`, `3`, `4` | `layout="grid"`일 때 열 수의 상한입니다. 각 열에는 11rem의 공간이 필요합니다. |
| `dividers` | 불리언 | 아니요 | — | 행 사이에 얇은 구분선을 표시합니다. |
| `overflow` | 문자열 | `wrap` | `wrap`, `truncate` | `wrap`은 긴 경로나 해시도 열 안에서 줄바꿈합니다. `truncate`는 말줄임표를 붙이고 툴팁이나 포커스로 전체 값을 보여 줍니다. |
| `empty-text` | 문자열 | 언어별 기본 문구 | — | 빈 항목에 자체 `empty` 문구가 없을 때 표시할 텍스트입니다. 예제의 한국어 기본 문구는 ‘설정되지 않음’입니다. |
| `heading-level` | 정수 | `3` | 2~6 | 페이지 구조 안에서 섹션 제목에 사용할 수준입니다. |
| `items` | 목록 | `[]` | — | 순서대로 표시할 항목 `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}`과 섹션 시작 항목 `{type: "section", label, id?, action?}`을 지정합니다. 프로퍼티 또는 서버가 출력한 JSON 블록으로 전달합니다. 텍스트 값과 숫자를 표시하며 숫자의 자릿수 너비를 맞춥니다. 프로퍼티로는 DOM 노드나 필드 템플릿의 표시 영역에서 얻은 Lit 렌더링 결과도 전달할 수 있으며 복사할 때는 해당 텍스트를 사용합니다. `slot`은 값 셀에 앱이 제공하는 콘텐츠를 배치합니다. 이 경우 `value`는 복사용 텍스트와 말줄임 툴팁에 쓰이고 `href`는 적용되지 않습니다. 슬롯이 비면 텍스트로 돌아갑니다. 텍스트와 배지가 모두 없으면 항목의 `empty` 또는 목록의 `empty-text`를 표시하고 값 링크, 복사 버튼, 상태를 생략합니다. `mono`는 경로·해시·키를 고정폭으로, `numeric`은 금액 등의 숫자를 고정 너비 숫자로 표시합니다. `copy`는 항상 보이는 복사 버튼을 추가하고 `href`는 값을 링크로 만듭니다. `status`는 `success`, `warning`, `error`, `info` 아이콘을 앞에 붙입니다. `neutral`과 `none`에는 아이콘이 없으며 `none`에 배지가 있으면 배지만 상태를 나타냅니다. `badge`는 `{text, status \| scheme, icon?}`으로 값 옆에 `sf-badge`를 표시하고, `hint`는 값 아래에 설명을, `help`는 레이블 뒤에 `sf-help-mark`를 추가합니다. `action`은 값 뒤에 링크 모양 버튼 하나를 두며 빈 값에 ‘설정’ 동작을 제공할 수도 있습니다. 형식은 `{label, event?, href?}`이고 클릭하면 `apply`, 주소가 있으면 `navigate`를 요청합니다. 섹션 레이블은 `heading-level` 수준의 제목이 되고 액션은 헤더 끝에 표시됩니다. 여러 섹션의 레이블은 같은 열을 공유하며 레이블 없는 항목은 건너뜁니다. |

#### 모든 컴포넌트의 공통 속성

| 속성 | 타입 | 기본값 | 허용값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링할 템플릿 이름입니다. `default`는 기본 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링한 요소에 추가할 CSS 클래스입니다. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링한 요소에 적용할 스타일입니다. 예를 들어 `max-width: 20rem`을 지정할 수 있습니다. |

속성에 대응하는 JavaScript 프로퍼티는 camelCase로 씁니다. 예를 들어 `empty-text`는 `emptyText`이고 `template`은 `templateName`입니다.

### 메서드

고유한 공개 메서드는 없습니다.

### 이벤트

이벤트는 요소에서 발생하고 버블링합니다. 이벤트 동사는 [공통 용어집](/ko/guide/smart-components/names/)을 따릅니다. 기본 요소에서 상속하는 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참고하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-list-description-navigate` | `{ id: string, href: string }` | 사용자가 값 링크나 `href`가 있는 액션 링크를 클릭할 때 발생합니다. 페이지가 요청을 취소하면 라우터로 직접 이동할 수 있습니다. 취소하지 않으면 브라우저가 `href`로 이동합니다. 보조 키를 누른 클릭이나 가운데 버튼 클릭은 요청 없이 브라우저가 처리합니다. |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | 사용자가 `href`가 없는 항목 또는 섹션의 액션을 실행할 때 발생합니다. `action`은 지정한 이벤트 이름이며 기본값은 `edit`입니다. `id`와 `ids`는 대상을 식별하고 `kind`는 `item` 또는 `section`입니다. 페이지가 폼이나 대화상자를 열어 요청을 처리한 뒤 목록을 다시 설정합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-list-description>`, 계약 `smart.list-description`, 버전 `1.4.1` |
| 배포본 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계입니다. 문서화와 자체 시나리오 검사는 완료했으며 제품 검증은 아직 진행 전입니다. 이후 릴리스에서 달라질 수 있습니다. |
| 코드 로드 전 | 스켈레톤이 없습니다. [코드가 도착하기 전에 확보하는 공간](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간) |
| 접근성 | 이름 있는 그룹으로 안내하려면 `label`이나 `aria-label`을 지정하세요. Tab은 읽기 순서대로 섹션 액션, 도움말 표시, 값 링크, 복사 버튼, 항목 액션과 말줄임 처리된 값을 탐색합니다. Enter는 링크 열기, 복사 또는 액션을 실행합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-description` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-description` |

## 함께 보기

- [목록](/ko/smart/content/list/) — 행을 선택하거나 이름을 바꾸고 작업을 실행하는 목록
- [주의가 필요한 항목](/ko/smart/feedback/list-attention/) — 사람이 조치해야 할 문제 목록
- 구현 예제: [레코드 카드](/ko/recipes/edit/record-card/), [주문서](/ko/recipes/edit/checkout/)
