---
title: "행 선택과 일괄 작업"
description: "행을 선택하면 일괄 작업 표시줄을 열고, 삭제의 영향과 복구할 방법을 안내합니다."
---

# 행 선택과 일괄 작업

목록, 표, 메일함에서 여러 행을 선택해 게시, 게시 취소, 삭제를 한 번에 수행합니다. 한 행이라도 선택하면 기존 도구 모음을 ‘N개 선택됨’과 선택 항목에 대한 동작으로 바꿉니다. 각 행에는 자주 쓰는 아이콘을 최대 세 개까지 표시하고 나머지는 ‘⋯’ 메뉴에 둡니다. 쉽게 복구하기 어려운 작업은 빨간색 채움형 버튼으로 확인을 받은 뒤 실행합니다. 완료하면 ‘뉴스 3개 삭제됨’처럼 결과와 실행 취소 동작을 제공합니다.

## 예제

두 세 개의 뉴스를 표시하세요. 표에 "선택된 N" 행이 나타납니다. "게시 취소"는 즉시이고 질문 없이, "삭제"는 확인 후, 답변 후에는 "취소"를 표시합니다.

:::example {id="recipes/bulk-actions/overview" label="뉴스" preview=sandbox log="sf-view-table-select sf-confirm-answer sf-modal-closed" log_console=true log_open=false}
:::

표는 Pro 세트의 [데이터 표시](/ko/sets/view/table/) 구성 요소입니다. "선택됨 N" 행은 선택 이벤트에 따른 페이지를 수집합니다.

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 많은 음반들에 대해 같은 일을 합니다: 게시, 이동, 삭제 | 깃발 라인 및 라인 "선택 N" |
| 레코드가 많아 검색하거나 필터를 사용해 선택할 때 | 같은 방식으로 표 헤더에 ‘모두 선택’을 둡니다 |
| 1~3개의 자주 행동이 있습니다. | 꼬리표는 라인에 있고 나머지는 ‘’에 있습니다. |
| 한 번, 항상 모든 사람과 함께 행동 : "박스 청소" | 목록 위의 버튼, 선택의 여지가 없습니다 |
| 선택은 형식의 대답입니다 : 누구에게 보내야 | 선택의 필드가 아니라 테이블 |
| 개인 및 반환 : 당신의 모양, 당신의 필터 | “돌아오지 말고” 다시 돌아오는 것만으로도 [삭제](/ko/recipes/remove/delete/) |

## 상태

:::example {id="recipes/bulk-actions/states" label="상태" preview=sandbox}
:::

## 모바일

전화에는 목록만 표시됩니다. 선택은 터치 또는 길게 누르기; "선택된 N" 항목이 목록 위에 표시되고, 액션들이 그 아래로 이동합니다. 질문은 창으로 표시됩니다. 전체 화면의 예시를 열고 전화의 너비를 선택하세요.

:::example {id="recipes/bulk-actions/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 화면의 표는 더욱 콤팩트하게 표시됩니다: `data-sf-density="compact"` 화면의 기본 부분에서 아이콘, 체크박스 및 선택 항목을 축소합니다.

:::example {id="recipes/bulk-actions/density" label="밀도" preview=sandbox}
:::

## 문구 작성

| 공간 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| 선택의 길 | 3 선택을 하다 > 선택을 하다 | 3개의 항목이 표시되었습니다. |
| 질문 | 3 뉴스를 꺼내야 할까? | “당신은 확신이 있습니까?” |
| 결과 | 이 사이트 및 검색에서 삭제됩니다. 장바구니에서 30일 동안 되돌릴 수 있습니다. | “행동은 돌이킬 수 없다!” |
| 버튼 | 3개의 뉴스 / 취소 | ‘예’ / ‘아니오’ |
| 후에 | “3개의 뉴스 삭제” · “제거” | “작업은 성공적으로 이루어졌다” |

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 행에는 체크박스를, 헤더에는 ‘모두 선택’을 둡니다 | [데이터 표시](/ko/sets/view/table/) | 선택이 내장된; 이벤트 `sf-view-table-select` s `ids` |
| '선택된 N' 라인은 패널의 위치에 있습니다. | 페이지 | `sf-view-table-select` 기준: 개수, ‘선택 해제’, 작업 버튼(간격 8) |
| 선택 행동 - 프레임 버튼; 위험한 마지막 | [버튼](/ko/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`“제거” - `status="danger"` |
| 3개의 문자로 나와서 나머지는 ‘‘에 있다. | [데이터 표시](/ko/sets/view/table/) | `quick-actions`, `row-actions-visible="always"` |
| 질문: "삭제", "취소", "취소"에 집중 | [창](/ko/smart/overlays/modal/) 및 [확인](/ko/smart/actions/confirm/) | `sf-modal size="question" initial-focus="safe"`내부에 `sf-confirm status="danger" destructive appearance="window"` |
| 다음은 ‘제거’와 ‘제거’로 ‘제거’입니다. | [`SF.notify`](/ko/guide/functions/actions/notify/) | `action: {label: '취소'}` |

## 접근성

- 표 – 하나의 행 Tab: ↑↓ 행을 이동하며, 공백은 행을 표시하고, Shift+F10 또는 메뉴 키는 행 메뉴를 엽니다.
- 해당 줄의 플래그는 "가을 세일"을 선택하는 것입니다.
- 선택한 사람의 숫자는 ‘3’입니다.
- 질문: "취소" 버튼, 엔터 키, 그리고 공백을 누르면 삭제되지 않으며, Esc 키는 취소를 실행합니다. 답변 후에는 다시 액션 버튼으로 포커스가 돌아갑니다.

## 구현 방법

- **선택 작업은 테두리형으로 표시합니다.** 화면의 채움형 주요 버튼은 하나만 유지하고 ‘삭제’는 위험 색상의 테두리형 버튼으로 맨 뒤에 둡니다.
- **무엇을 삭제하는지 질문에 명시합니다.** ‘정말인가요?’와 ‘예’ 대신 ‘뉴스 3개를 삭제할까요?’와 ‘뉴스 3개 삭제’를 사용하세요.
- **작업이 끝나면 선택을 해제합니다.** ‘N개 선택됨’ 표시줄을 없애고 원래 도구 모음으로 돌아갑니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘선택 및 일반적인 행동, 출판 ui-1ed6b6c9a040.
규칙:
1. 표 Pro sf-view-table toolbar="false" quick-actions="edit,view" row-actions-visible="always"; bulkActions 선택하지 마십시오 - 선택 라인 페이지를 수집합니다..
2. 은행 앱의 sf-view-table-select (detail.ids): ids.length > 0 — 목록 위의 패널을 숨기고, "선택" 라인을 표시합니다. N» · ‘선택 해제’ (ghost on-surface) 그리고 행동을 통해 8: 일반적인 — outline on-surface, ‘삭제’ — outline status="danger" 마지막으로.
3. 게시 취소처럼 되돌릴 수 있는 작업은 별도 확인 없이 실행합니다, SF.notify C : 돌아오는’.
4. 삭제 — sf-modal size="question" initial-focus="safe" 초 sf-confirm status="danger" destructive appearance="window": question ‘삭제 N 개 뉴스?», consequence — 무엇이 사라지고 되돌릴 수 있는지, accept-text ‘삭제 N 개 뉴스’.
5. 후에 — SF.notify({status: 'neutral', icon: 'delete', title: '삭제됨 N 개 뉴스', action: {label: '취소'}}); 선택 삭제 (clearSelection). -->
<div id="selection-bar" class="flex flex-wrap items-cross-center gap-1" hidden>
  <div class="flex items-cross-center gap-1/3"><span id="selected-count" class="weight-medium" aria-live="polite"></span><sf-button appearance="ghost" scheme="on-surface" text="선택 해제"></sf-button></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-button appearance="outline" scheme="on-surface" text="게시"></sf-button>
    <sf-button appearance="outline" scheme="on-surface" status="danger" icon-start="delete" text="삭제"></sf-button>
  </div>
</div>
<sf-view-table id="news" toolbar="false" quick-actions="edit,view" row-actions-visible="always"></sf-view-table>
<script type="module">
  const table = document.querySelector('#news');
  table.addEventListener('sf-view-table-select', (event) => {
    const ids = event.detail?.ids ?? [];
    document.querySelector('#selection-bar').hidden = !ids.length;
    document.querySelector('#selected-count').textContent = `선택됨 ${ids.length}`;
  });
</script>
```

## 사용처

- 라레나 관리자 페이지의 기록 목록: 뉴스, 상품, 페이지.
- SIMAI Pro 표.
- 메일은 아카이브, 읽고 삭제합니다.

## 유의 사항

"‘선택됨 N’이라는 부분은 예시와 같이 페이지에서 표시됩니다. 테이블은 자체적으로 선택 동작을 정의하지 않으며, 세 개의 채워진 버튼을 통해 표시됩니다."

## 관련 문서

- [목록 도구 모음](/ko/recipes/find/list-toolbar/)
- [삭제](/ko/recipes/remove/delete/)
- [메시지 형식 선택](/ko/recipes/notify/which-message/)
- [데이터 표시](/ko/sets/view/table/), [확인](/ko/smart/actions/confirm/)
