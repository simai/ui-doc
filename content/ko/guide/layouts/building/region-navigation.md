---
title: "페이지 영역 간 탐색"
description: "SF.RegionNavigation으로 공통 화면을 유지하면서 콘텐츠 영역만 교체하고 방문 기록을 갱신합니다."
---

# 페이지 영역 간 탐색

업무 화면에는 콘텐츠를 둘러싼 메뉴, 프로필, 머리글 같은 **공통 화면(셸)**이 있습니다. 셸 안의 링크를 따라갈 때는 공통 화면을 유지하면서 콘텐츠 영역만 교체할 수 있습니다. Framework 코어의 `SF.RegionNavigation`이 이 작업을 담당합니다. 객체는 `core.js` 실행 직후부터 사용할 수 있지만 페이지에서 활성화해야 동작합니다. 영역 응답을 만드는 것은 제품의 서버이며, Framework는 응답 계약을 정의합니다.

## 활성화

페이지에서 영역 이름, 페이지 안의 위치, 요청 헤더 이름, 셸 리비전을 담은 메타 태그 이름을 지정해 탐색을 한 번 활성화합니다.

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>…메뉴와 프로필…</header>
<main id="shop-content">
  <h1>주문</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| 설정 | 용도 | 기본값 |
|:---|:---|:---|
| `region` | 요청할 영역 이름. 서버는 응답에 같은 이름을 반환합니다. | `content` |
| `root` | 페이지에서 해당 영역을 가리키는 선택자 또는 요소 자체 | 필수 |
| `header` | 영역 요청에 사용할 헤더 이름. 헤더 값은 영역 이름입니다. | 필수 |
| `revisionMeta` | 셸 리비전을 `content`에 저장한 `<meta>`의 이름 | 필수 |
| `scope` | 경로 접두사. 이 문자열로 시작하는 경로만 처리합니다. | `/` |
| `onFullLoad` | 페이지 전체를 로드하는 대신 호출할 함수 `(url, reason)` | — |

`root`, `header`, `revisionMeta` 중 하나라도 빠지면 `TypeError`가 발생합니다. `enable()`을 다시 호출하면 기존 설정을 교체합니다. 헤더와 메타 태그의 이름은 제품에서 정합니다. Framework에 제품별 이름을 등록할 필요는 없습니다.

## 처리하는 링크

영역 탐색은 `Ctrl`, `Cmd`, `Shift`, `Alt` 없이 `a[href]`를 마우스 왼쪽 버튼으로 클릭했을 때 다음 조건을 모두 만족하는 주소를 처리합니다.

- 현재 페이지와 출처가 같습니다.
- 경로가 `scope` 범위 안에 있습니다.
- 현재 페이지 안의 앵커로 이동하는 주소가 아닙니다.

`download`가 있는 링크, `target`이 `_self` 이외의 값인 링크, `data-full-load` 속성이 있는 요소 안의 링크는 브라우저에 맡깁니다. 다른 코드가 이미 `preventDefault()`를 호출한 클릭도 처리하지 않습니다.

```html
<a href="/admin/orders">주문</a>            <!-- 영역만 교체 -->
<a href="/admin/reports" data-full-load>보고서</a> <!-- 페이지 전체 로드 -->
```

## 요청과 서버 응답

링크 주소로 `GET` 요청을 보냅니다. 요청에는 해당 사이트의 쿠키와 두 개의 헤더가 포함됩니다. 하나는 `header`에서 지정한 이름에 `region` 값을 담은 헤더이고, 다른 하나는 `Accept: application/json`입니다. 서버는 상태 코드 200과 콘텐츠 유형 `application/json`으로 JSON을 반환합니다.

```json
{
  "region": "content",
  "html": "<h1>주문</h1><shop-order-list></shop-order-list>",
  "title": "주문 — 쇼핑몰",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| 필드 | 의미 |
|:---|:---|
| `region` | 영역 이름. 설정의 `region`과 일치해야 합니다. |
| `html` | 문자열로 표현한 영역 마크업 |
| `title` | 탐색 후의 문서 제목(선택 사항) |
| `assets` | 영역 리소스 목록(선택 사항). 각 항목에는 `href`와 `kind`(`css` 또는 `javascript`)가 있습니다. 선택적 `key`는 `data-sf-asset` 속성에 기록합니다. |
| `shell_revision` | 셸 리비전 문자열. 현재 페이지의 `<meta>`에 있는 리비전과 일치해야 합니다. |
| `url` | 방문 기록에 추가할 주소. 생략하거나 다른 출처의 주소를 지정하면 링크 주소를 기록합니다. |

영역 헤더 없이 같은 URL을 요청하면 서버는 일반 HTML 페이지를 반환합니다. HTML과 JSON이 같은 주소를 사용하므로 캐시에서 둘을 구분하도록 서버는 `Vary`에 영역 헤더 이름을 지정합니다. 로그인 페이지로 보내는 리디렉션은 그대로 유지하세요. 영역 탐색은 리디렉션을 감지하면 페이지 전체를 로드합니다.

## 페이지 전체를 로드하는 경우

탐색을 마쳤을 때 화면 일부만 교체된 채로 남는 일은 없습니다. 다음 중 하나에 해당하면 페이지 전체를 로드합니다.

- 응답의 셸 리비전과 현재 페이지의 리비전이 다릅니다. 셸 자체가 변경된 경우입니다.
- 응답 상태가 200이 아니거나 리디렉션을 거쳤거나 콘텐츠 유형이 `application/json`이 아닙니다.
- 응답의 영역이 요청과 다르거나, `html`이 문자열이 아니거나, `shell_revision`이 없거나, `assets`가 목록이 아닙니다.
- 15초 안에 응답이 없거나 요청에 실패했습니다.
- 페이지에 영역 요소 또는 리비전을 담은 `<meta>`가 없습니다.

전체 로드 전에 `document`에서 `detail: {url, reason}`이 담긴 `sf-region-fallback` 이벤트가 발생합니다. `onFullLoad`를 지정했다면 이 함수를 호출하고 현재 페이지를 유지합니다.

## 탐색 과정

1. `document`에서 `detail: {url, region}`이 담긴 취소 가능한 `sf-region-navigate` 이벤트가 발생합니다. `preventDefault()`를 호출하면 탐색을 취소합니다.
2. 이전 요청이 진행 중이면 중단하고 마지막 요청만 적용합니다.
3. 응답이 150ms 넘게 지연되면 영역에 `aria-busy`를 설정하고 `data-sf-region-loading` 스켈레톤을 표시합니다. 셸은 그대로 유지됩니다.
4. 새 콘텐츠가 스타일 없이 표시되지 않도록 영역을 교체하기 전에 스타일시트를 로드합니다.
5. 주소를 방문 기록에 추가하고 영역 콘텐츠를 교체합니다. 브라우저가 View Transitions를 지원하고 사용자가 모션 감소를 요청하지 않았으면 전환 효과를 사용합니다. 제거된 요소는 연결을 끊고 라우트, 리스너, 타이머를 해제합니다. 문서 제목은 `title`에서 가져옵니다.
6. 교체 후 영역의 스크립트를 로드하면 그 안의 요소가 활성화됩니다.
7. 맨 위로 스크롤하고 영역의 첫 번째 `h1`으로 포커스를 옮깁니다. 제목에 기존 값이 없으면 `tabindex="-1"`을 설정합니다.
8. `document`에서 `detail: {url, region, title}`이 담긴 `sf-region-load` 이벤트가 발생합니다.

## 리소스는 한 번만 로드됩니다

영역 리소스에는 응답의 `assets`와 `html` 안의 `<link rel="stylesheet">`, `<script src>` 태그가 포함됩니다. 영역 탐색은 이 태그들을 마크업에서 분리해 직접 로드합니다. 현재 페이지가 열려 있는 동안 각 주소는 한 번만 요청합니다. 페이지에 이미 연결된 리소스는 다시 요청하지 않으며 두 영역이 같은 파일을 필요로 하면 하나의 요청을 함께 기다립니다. `src`가 없는 인라인 `<script>`는 영역 마크업에서 제거하고 실행하지 않습니다. 영역 코드는 파일로 제공하세요.

파일을 로드하지 못해도 영역은 표시됩니다. 해당 파일이 필요한 컴포넌트가 자신의 상태를 알립니다.

## 뒤로 가기와 앞으로 가기

영역 탐색은 페이지를 처음 연 항목을 포함해 방문 기록의 각 항목에 표시를 남깁니다. 뒤로 가기와 앞으로 가기는 해당 기록의 주소로 영역을 다시 요청한 뒤 같은 절차로 교체합니다. 뒤로 가면 그 항목에 저장된 스크롤 위치도 복원합니다. 영역 탐색이 스크롤 복원을 담당하므로 `history.scrollRestoration = 'manual'`로 설정합니다.

## 코드에서 제어하기

| 멤버 | 동작 |
|:---|:---|
| `enable(options)` | 탐색을 활성화하고 `true`를 반환합니다. |
| `navigate(url)` | 링크를 클릭한 것처럼 이동합니다. 반환한 프로미스는 영역을 교체하면 `true`, 탐색을 취소하거나 전체 페이지를 로드하면 `false`로 완료됩니다. 탐색을 활성화하지 않았다면 해당 주소를 그대로 엽니다. |
| `disable()` | 클릭 및 방문 기록 처리기를 제거하고 진행 중인 요청을 중단합니다. |
| `enabled` | 탐색이 활성화되어 있으면 `true`입니다. |

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-region-navigate` | `{url, region}` | 요청 전. 취소할 수 있습니다. |
| `sf-region-load` | `{url, region, title}` | 영역 교체와 스크립트 로드가 끝나고 제목으로 포커스를 옮긴 뒤 |
| `sf-region-fallback` | `{url, reason}` | 전체 페이지를 로드하기 전 |

세 이벤트 모두 `document`에서 발생합니다.

## 함께 보기

- [인터페이스 조각](/ko/guide/layouts/building/interface-fragments/)에서 영역에 배치하는 요소와 조각이 리소스를 해제하는 방식을 살펴보세요.
- [라우트 값의 타입](/ko/guide/layouts/reference/value-types/)에서 영역 이동을 나타내는 라우트 값 `navigation`을 확인하세요.
- [Loader 작동 방식](/ko/guide/connection/loader/)에서 각 `SF.*`를 사용할 수 있는 시점을 확인하세요.
- [인터페이스 조각 표준(`simai.interface-fragment`)](/ko/guide/standards/map/#인터페이스-프래그먼트-simai-interface-fragment)에서 `region-navigation`과 `full-load-fallback` 요구 사항을 확인하세요.
