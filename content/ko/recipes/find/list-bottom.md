---
title: "목록 하단 탐색"
description: "목록 하단에 전체 개수와 현재 위치를 표시합니다. 목록 유형에 따라 페이지 입력, 페이지 링크 또는 ‘더 보기’를 사용합니다."
---

# 목록 하단 탐색

목록 하단에서는 전체 개수와 현재 위치를 확인하고 다음 항목으로 이동할 수 있습니다. 관리자 화면에서는 페이지 번호 입력 필드, 카탈로그에서는 페이지 번호 링크, 피드에서는 ‘더 보기’ 버튼이 적합합니다.

## 예제

매장 주문 관리 페이지입니다. 화살표를 이용하거나 숫자를 입력하여 다른 페이지로 이동하세요. "20"은 페이지 크기를 변경하고 처음 페이지로 돌아갑니다. 목록 상단의 보기 전환으로, 카탈로그와 밴드의 내용을 비교할 수 있습니다.

:::example {id="recipes/list-bottom/overview" label="주문" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 목록 | 낮 |
|:---|:---|
| 전체 레코드 수를 아는 관리자 화면의 표 또는 목록 | 한 줄에 “240개 중 41~60 · 페이지당 20개 ▾ · ‹ 12페이지 중 [3] ›”처럼 표시합니다. 스타일은 `field`입니다. |
| 카탈로그 검색 | 페이지 번호에는 `numbers`를 사용합니다. 서버에서 제공한 `?page=` 링크는 스크립트 없이도 작동합니다. 페이지 번호는 최대 일곱 자리, 휴대전화에서는 다섯 자리까지 표시합니다. |
| 페이지 수가 알 수 없습니다. | 뒤로 / 앞으로, `arrows`, `count-known="false"` 및 `has-next` |
| 서버는 커서로 페이지를 제공하며, 마지막 페이지는 포함하지 않습니다. | “초기 · 다음”의 경우 `cursor` |
| 뉴스피드, 편지, 댓글 | "더 보기", `more` - 개별적으로, 한 줄에 여러 개의 화살표 없이 |
| 레코드 상세 화면 또는 게시글 | 다음 목록의 항목이 아닌 [인접한 문서](/ko/smart/navigation/pager/): «3/240» 또는 ‘이전/다음’ |

## 상태

:::example {id="recipes/list-bottom/states" label="상황의 최저 수준" preview=sandbox}
:::

## 모바일

화면의 휴대폰 너비에서 예시를 확인하세요. 관리자 줄에 한 줄로는 충분하지 않고 두 줄로 나뉩니다. 상단에는 "1–20 중 340" 및 "20개"이고, 하단에는 페이지 간 이동이 중앙에 위치합니다. 카탈로그 번호는 5자리로 줄어듭니다. "더 보기"는 중앙에 위치합니다.

:::example {id="recipes/list-bottom/phone" label="전화의 최하위 항목" preview=sandbox}
:::

## 밀도

관리 페이지는 간결합니다: 버튼과 1/2 단계 필드가 가깝게 배치되어 있습니다. 일반적인 웹사이트 디자인입니다.

:::example {id="recipes/list-bottom/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 범위는 간단하게 “41-60 중 240” 형태로, “전체”라는 단어 없이 표현됩니다.
- 평가: "~12,000"; 정확한 숫자는 "숫자 보기" 버튼에서 확인하세요.
- 페이지 크기는 “20”이고, 메뉴는 “10, 20, 50, 100”입니다.
- 파일 로드 오류: "20개의 이메일 로드에 실패", "다시 시도"

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 범위 | 페이지 줄 | 41에서 60까지, 총 240개 중에서, 부드러운 색으로, 숫자 크기는 동일 |
| 페이지 크기 | [버튼](/ko/smart/actions/buttons/) | `appearance="ghost"` `scheme="on-surface"`에 `menu`를 사용합니다. 선택하면 `sf-button-select` 이벤트가 발생하고 페이지는 첫 페이지로 돌아갑니다. |
| 이동 | [페이지네이션](/ko/smart/navigation/pagination/) | 목록에 `appearance`, `total`, `page-size`, `current`를 사용합니다. `appearance`를 설정하면 페이지 탐색에는 이동 컨트롤만 표시하고 범위와 페이지 크기는 별도의 요소로 옆에 둡니다. |
| 더 보기 | [페이지네이션](/ko/smart/navigation/pagination/) | `appearance="more"`짐이 흐르는 동안 - `show-more-busy`· 이벤트 `sf-pagination-load-more` |
| 비어 있음 | [비어있는 공간](/ko/smart/feedback/empty-state/) | `kind="nothing-found"`낮은 없음 |
| 모바일에서의 행 | 페이지 규칙 | 센터 - 중앙에 따라 개별 라인, `flex-basis: 100%` |

## 접근성

키보드 탐색 순서:

1. 마지막 목록의 항목: "20"을 누르면 메뉴가 나타나고, 화살표와 "Enter"를 사용하여 선택할 수 있습니다. 그 후에는 "시작", "이전", 페이지 이동, "다음", "끝"을 선택합니다.
2. 페이지 상단에 숫자와 엔터를 입력하세요. 잘못된 숫자는 현재 페이지로 돌아갑니다.
3. 버튼이 눌려 있는 상태에서는 화면의 초점이 유지됩니다. "더 보기"를 클릭하면 첫 번째 새로운 행으로 이동합니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 이동 | 주문 내역 페이지 내비게이션 | `aria-label` |
| 페이지 번호 | "5페이지, 현재" | 페이지네이션 |
| 꺼진 '되돌아가' | 이전 페이지, 접근 불가 | 페이지네이션 |
| 크기 | 20원 메뉴 | 버튼 C `menu` |

## 구현 방법

:::example {id="recipes/list-bottom/do-dont" label="구현 방법" preview=sandbox}
:::

- **목록의 양 끝에서는 버튼을 비활성화합니다.** 버튼을 없애지 않으면 행 너비가 유지되고 잘못 누를 위험이 줄어듭니다.
- **빈 상태에서는 하단 탐색을 생략합니다.** ‘0개 중 0개’와 비활성 화살표 대신 다음에 무엇을 할 수 있는지 알려 주세요.
- **카탈로그 페이지 번호는 링크로 만듭니다.** 검색 엔진과 JavaScript를 사용하지 않는 방문자도 `?page=`를 따라갈 수 있습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «"목록의 최하위, 호" ui-1ed6b6c9a040.
규칙:
1. 관리자 모드 진입 — sf-pagination appearance="field"; 카탈로그 — "numbers" 링크와 함께 ?page= 서버에서 발생한 문제; 정확한 숫자는 알 수 없습니다. — "arrows" (count-known="false", has-next); 커서 — "cursor"; (스트림) — "more" 위쪽에 중앙에.
2. 관리자 인터페이스, 한 줄: 범위 «41–60 / 240» 간단한 한 줄, 부드러운 색 · sf-button ‘은행 앱의 20» (appearance="ghost" scheme="on-surface" 초 menu) · sf-pagination 원하는 위치에서: 설정된 appearance 그녀는 단지 간격을 그립니다. gap-1/3.
3. 전화에 관리자 관련 두 개의 문자열이 있습니다: 상단에는 범위 표시, 그리고 "포 20», 바닥에서 중앙으로 이동 (flex-basis: 100%).
4. 페이지 크기 변경 시 처음으로 돌아갑니다. 가장자리에 있는 버튼들이 꺼지지만 사라지는 것은 아닙니다..
5. 비어 있음 — sf-empty-state, 목록 하단을 표시하지 않습니다. 추가 로딩 시: — show-more-busy; 로드 로드 오류 - 오류의 원인이 포함된 문자열 및 "다시 시도"».
6. 관리자 화면의 좁은 행 간격 — data-sf-density="compact", size="1/2". -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 / 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="은행 앱의 20" icon-end="expand_more" menu='[{"id":"20","text":"은행 앱의 20"},{"id":"50","text":"은행 앱의 50"},{"id":"100","text":"은행 앱의 100"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="주문 페이지"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena 관리자 화면 | 주문, 페이지, 사용자 – 페이지 영역 또는 마우스 |
| Larena와 비트릭스에 있는 웹사이트와 상점 | 카탈로그 및 검색 - 링크 번호 |
| SIMAI Pro, 이메일 및 채팅 | 편지 목록 – “더 보기” |

## 유의 사항

표 [데이터 표현](/ko/sets/view/table/) 은 한 줄로 범위, 크기 및 전환을 표시합니다. 간단한 목록의 경우, 페이지 나누기를 사용하여 부분으로 구성합니다 (예: 이 페이지에서 볼 수 있는 방식).

## 관련 문서

- [페이지네이션](/ko/smart/navigation/pagination/) - 모든 종류 및 설정
- [인접한 문서](/ko/smart/navigation/pager/) - 기록과 기사 사이의 전환
- [레코드 목록](/ko/recipes/find/resource-list/) - 전체 스크린 목록
