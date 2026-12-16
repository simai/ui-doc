---
title: "레코드 상세 화면"
description: "목록에서 레코드 하나의 상세 화면을 엽니다. 목록으로 돌아가는 경로, 레코드 작업, 상세 정보 및 변경 기록을 배치합니다."
---

# 레코드 상세 화면

목록의 한 행을 선택하면 사이트, 주문, 사용자 등 해당 레코드의 상세 화면이 열립니다. 상단에는 목록으로 돌아가는 경로와 작업을 둡니다. 그 아래 카드에는 ‘항목명 — 값’ 쌍과 ‘수정’ 버튼을 놓고, 레코드에 일어난 일은 기록으로 보여 줍니다.

## 예제

메뉴 “⋯”의 상단에 있는 기능들이 나머지 동작들을 담당하며, 가장 위험한 동작은 맨 아래에, 선으로 표시됩니다. 좁은 화면에서는 사용 기록이 명확하게 드러납니다.

:::example {id="recipes/record-card/overview" label="사이트" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## 언제 사용하나요?

- 사람이 한 영상을 보기 위해 왔고, 필요하다면 수정할 수도 있습니다.
- 간단한 정보: 주소, 종류, 기간, 담당자, 금액

데이터를 일관성 있게 수정할 때는 [기록의 특성](/ko/sets/view/properties/): 각 항목을 개별적으로 수정하는 방법을 사용하세요. 두 개에서 네 개의 숫자를 사용하여, 열에 서명을 포함하지 않고 요약을 표시하세요 [요약 카드](/ko/recipes/notify/dashboard/).

## 상태

레코드를 불러오는 동안 각 영역에 실제 콘텐츠와 같은 높이의 스켈레톤을 표시합니다. 값이 비어 있으면 ‘미지정’이라고 씁니다. 특정 항목에 문제가 있으면 해당 행에 상태와 간단한 설명을 표시합니다. 레코드가 없거나 접근할 수 없다면 빈 상태 화면에서 다음 행동을 안내합니다.

:::example {id="recipes/record-card/states" label="상태" preview=sandbox}
:::

## 모바일

전화 화면에서 항목들이 한 줄에 나란히 표시되며, "역사"는 정보 다음에 나타납니다. 메뉴 상단에는 "⋯" 및 "편집" 버튼이 각 항목 옆에 표시됩니다. 전체 화면 예시를 열고, 전화의 너비를 선택하세요.

:::example {id="recipes/record-card/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 화면의 카드에는 좁은 간격을 사용합니다. 화면 루트에 `data-sf-density="compact"`를 적용하면 정보 행과 버튼이 한 단계씩 작아집니다.

:::example {id="recipes/record-card/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 경로 및 이름 | [페이지 제목](/ko/smart/composite/page-header/) | `heading` – 기록 제목; 경로 – [빵 부스러기](/ko/smart/navigation/breadcrumbs/) 슬롯 `path`에서, 마지막 지점 (링크 없음) |
| 웹사이트로 이동 | [버튼](/ko/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`, `href` |
| 나머지 행동들 | [아이콘이 있는 버튼](/ko/smart/actions/icon-buttons/) 및 [컨텍스트 메뉴](/ko/smart/navigation/context-menu/) | `icon="more_horiz"`, `aria-label`, `aria-haspopup="menu"`; 위험한 부분 – `danger: true`, 마지막 |
| 섹션 | [카드](/ko/components/content/card/) | `section.sf-card` 제목 `h2` 및 "변경" 버튼 `appearance="ghost"` `scheme="on-surface"` |
| 상세 정보 | [정보 목록](/ko/smart/content/list-description/) | `empty-text="미지정"`; 상태 - `status` 라인, 길 - `mono` 및 `copy` |
| 기록 | [시간 순서](/ko/smart/content/list-timeline/) | `size="1/2"`위에서 새로운 이벤트 |

## 접근성

- 섹션 – `section`, 제목: `h2`; 이 자료는 제목에 따라 읽습니다.
- 정보 – “문구 – 값”: 진행자가 한 쌍을 전체적으로 읽습니다. 줄의 상태는 단어로 표현되며, 색으로 표현되지 않습니다.
- “⋯” 버튼은 “사이트에서 더 많은 작업”이라고 명명되어 있으며, 메뉴를 열기 위한 기능임을 알려줍니다. 가장 마지막에 위치한 것은 위험한 항목입니다.
- 복사 버튼을 누르면 "복사됨"이라고 표시됩니다.
- 키보드 경로: 페이지 경로 → “사이트 열기” → “⋯” → “변경” → 정보 행과 작업.

## 구현 방법

:::example {id="recipes/record-card/do-dont" label="구현 방법"}
:::

- **빈 값의 의미를 명시합니다.** ‘미지정’처럼 표시하세요. 대시만 있으면 아직 로딩 중인지 구분하기 어렵습니다.
- **상세 정보는 텍스트로 표시합니다.** 섹션의 ‘수정’ 버튼으로 편집을 시작하세요. 읽기 전용 입력란을 늘어놓으면 작성할 수 없는 양식처럼 보입니다.
- **정보 목록에는 셀 테두리가 필요하지 않습니다.** 항목명과 값은 한 쌍으로 읽습니다. 표 테두리를 넣으면 한 줄로 읽어야 할 내용이 불필요하게 분리됩니다.
- **이동 버튼 하나와 ‘⋯’ 메뉴를 둡니다.** 제목 옆에는 이동 링크와 메뉴를 배치합니다. ‘수정’ 옆에 빨간색 ‘삭제’ 버튼을 별도로 놓지 않습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘레코드 상세 화면’, 버전 ui-1ed6b6c9a040.
규칙:
1. 관리자 화면의 기본/핵심 코드 — data-sf-density="compact".
2. sf-header-page: heading — 제목; sf-breadcrumbs (없음) slot="path", 마지막 항목, 빼고 href.
3. (없음) slot="actions": 이동 — sf-button appearance="outline" scheme="on-surface" href; 나머지 — sf-button-icon icon="more_horiz" 초 aria-label 및 aria-haspopup="menu", 열기 sf-menu-context popup; 위험한 지점 — danger: true, 마지막으로, 다음에 separator.
4. 섹션 — section.sf-card: h2 class="m-0 text-1 weight-medium" 및 sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="수정".
5. 상세 정보 — sf-list-description empty-text="미지정"; 상태 — status 행과 열 — mono 및 copy. (번역 없음) readonly 틀이나 프레임으로 이루어진 표가 아닙니다..
6. 기록 — sf-list-timeline size="1/2" 주변 정보와 함께 (md:grid-col-3, 정보 md:col-span-2), 좁은 화면 위에서. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="노스윈드 상점">
      <sf-breadcrumbs slot="path" aria-label="페이지 경로" items='[{"label":"사이트","href":"/sites/"},{"label":"노스윈드 상점"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="사이트 열기" href="https://nord-wind.ru/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="사이트 추가 작업" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="사이트 작업"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">상세 정보</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="수정"></sf-button>
        </div>
        <sf-list-description empty-text="미지정">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "주소", "value": "nord-wind.ru", "href": "https://nord-wind.ru/"},
            {"label": "인증서", "value": "만료일 14 12월", "status": "success"},
            {"label": "사이트 루트", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "담당자", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">기록</h2>
        <sf-list-timeline size="1/2" label="사이트 기록">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "백업 생성 완료"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: '중지', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: '사이트 삭제', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

각 섹션마다 고유한 정보 목록과 각 섹션마다 고유한 서명 열이 있습니다.

## 관련 문서

- [레코드 목록](/ko/recipes/find/resource-list/) — 어떤 위치에서 카드(정보)를 확인할 수 있는지
- [설정 양식](/ko/recipes/edit/settings-form/) ‘변화’를 열어주는 것
- [삭제](/ko/recipes/remove/delete/) - 메뉴에서 "제거" 항목
