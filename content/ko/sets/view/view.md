---
title: "뷰"
description: "view 세트의 sf-view는 데이터 포트에서 애플리케이션 레코드를 가져옵니다. 검색, 필터, 정렬, 페이지 나누기를 지원하며 표, 보드, 카드 목록, 캘린더 중 표시 형태를 선택할 수 있습니다."
---

# 뷰

`<sf-view>`는 목록을 애플리케이션에 연결합니다. 레코드를 저장하거나 직접 네트워크를 호출하지 않습니다. 사용자가 검색, 필터, 정렬, 페이지 이동 또는 작업을 실행하면 `query.change`와 같은 의도를 애플리케이션에 전달합니다. 애플리케이션이 레코드를 반환하면 표, 보드, 카드 목록 또는 캘린더와 페이지 표시줄로 응답을 전달합니다.

**`view` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI View](/ko/sets/view/) 세트(`simai/ui-view`, npm `@simai-studio/view`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 이 페이지는 표 예제를 설명합니다. 다른 표시 형태는 [보드](/ko/sets/view/board/), [카드](/ko/sets/view/cards/), [캘린더](/ko/sets/view/calendar/)를 참고하세요. 세트 릴리스에 포함된 컴포넌트 버전은 [데이터 뷰](/ko/sets/view/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

이 예제의 애플리케이션은 프로젝트 배열이 들어 있는 짧은 JavaScript 코드입니다. 표 위 버튼으로 정상 데이터, 접근 거부, 서버 오류 응답을 선택할 수 있습니다.

:::example {id="smart-components/table/application" label="애플리케이션에 연결한 데이터 뷰"}
:::

## 마크업

```html
<sf-view aria-label="주문" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="주문" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

`toolbar`, `content`, `pagination` 슬롯은 생략할 수 있으며 각각 기본 구현이 있습니다.

## 표시 방식

`layout` 속성은 뷰에서 레코드를 표시하는 형태를 선택합니다.

| `layout` | 표시 형태 | 문서 |
|:---|:---|:---|
| `auto`, `table`, `list` | 표 `<sf-view-table>`을 표시합니다. `auto`는 공간이 충분하면 표를, 좁으면 목록을 표시합니다. | [표](/ko/sets/view/table/) |
| `board` | 보드 `<sf-view-board>`로 표시합니다. 필드 하나의 값에 따라 열을 나눕니다. | [보드](/ko/sets/view/board/) |
| `cards` | 카드 그리드 `<sf-view-cards>`로 표시합니다. | [카드](/ko/sets/view/cards/) |
| `calendar` | 캘린더 `<sf-view-calendar>`로 표시합니다. | [캘린더](/ko/sets/view/calendar/) |

기본값은 `layout="auto"`입니다. 지원하지 않는 형태를 지정하면 콘솔에 경고를 한 번 표시하고 표를 렌더링합니다. `switchLayout(kind)` 메서드는 새로고침 없이 형태를 바꾸며, 선택한 레코드와 옆에 열어 둔 레코드 카드를 유지합니다.

뷰는 각 표시 형태에 필요한 레코드 범위를 같은 `query.change` 의도로 요청합니다. 표 페이지, 보드 열, 카드 묶음 또는 캘린더에 보이는 날짜 범위를 요청할 수 있습니다. 표시 형태별 설정은 애플리케이션 응답의 `view_config.layouts.<표시 방식>`에 담깁니다.

## 데이터 포트

요소를 정의한 뒤 애플리케이션에서 어댑터를 연결합니다.

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise`은 응답을 즉시 또는 Promise로 반환합니다. 응답은 `applied`, `conflict`, `refused`, `unavailable` 중 하나입니다. 쓰기 전에 애플리케이션에서 권한, 허용된 필드와 작업, 리비전을 확인합니다. 브라우저에서 버튼이 보이거나 레코드 수가 전달되었다는 사실만으로 이를 확인할 수는 없습니다.

`query.change`에서 컴포넌트는 `sequence`와 현재 쿼리를 전달합니다. `applied` 응답은 `records`, `columns`, `total`, `echo`을 포함하며, 레코드에는 `id`, `revision`, `actions`이 들어갑니다. 마지막 `sequence`에 대한 응답만 화면에 반영됩니다. 애플리케이션이 근삿값을 반환하면 `total_exact: false`를 추가합니다. 뷰는 ‘~N’을 표시하며 필터가 적용된 전체 레코드에 작업하기 전에는 `query.count`으로 정확한 수를 요청합니다.

`loading`, `populated`, `empty`, `error` 상태는 `data-state`에서 확인할 수 있으며 `sf-view-state` 이벤트로도 전달됩니다. 오류가 발생하면 기존 행을 유지하고 `sf-view-answer`에서 거부나 충돌 사유를 안내합니다. 의도, 응답, 뷰와 개인 설정은 [표](/ko/sets/view/table/#호스트-포트)에서 자세히 설명합니다.

## 접근성

`aria-label`은 뷰 영역의 접근성 이름입니다. 없으면 ‘데이터 뷰’가 이름으로 사용됩니다. 그리드의 `aria-rowcount`는 레코드 수, 두 번째 페이지 이후 행의 `aria-rowindex`는 전체 목록에서의 위치입니다. 옆에 열린 레코드 카드를 닫으면 해당 레코드의 행으로 포커스가 돌아갑니다. 보드, 카드 목록, 캘린더의 키보드 조작은 해당 페이지에 설명되어 있습니다.

## 참고 항목

- [표](/ko/sets/view/table/) — 열, 행, 작업과 `<sf-view>` 및 `<sf-view-table>` API 레퍼런스입니다.
- [레코드 카드](/ko/sets/view/properties/) — 레코드 한 건을 보고 편집합니다.
- [세트 연결](/ko/sets/connect/) — `data-sf-sets="view"`.
