---
title: "삭제"
description: "삭제가 다른 사용자에게 미치는 영향과 복구 가능 여부에 따라 즉시 실행, 인라인 확인 또는 대화상자를 선택합니다."
---

# 삭제

삭제할 때는 다른 사용자도 항목을 잃는지, 다시 복구할 수 있는지 확인합니다. 본인 항목이고 복구 가능하면 즉시 삭제하고 알림에 ‘되돌리기’를 제공합니다. 공유 항목은 해당 행에서 확인합니다. 여러 사람에게 영향을 주는 영구 삭제는 대화상자를 열어 결과와 확인 문구를 설명하고 대상 이름을 입력하도록 합니다.

## 예제

### 자신이 가진 것은 당연합니다.

필터는 “⋯” 메뉴에서 삭제하면 즉시 사라지고, 하단에 “되돌리기” 알림이 나타납니다.

:::example {id="recipes/delete/own" label="자신의 필터" preview=sandbox log="sf-list-apply sf-toast-action" log_console=true log_open=false}
:::

### 전반적인 질문, 줄 단위

장바구니를 클릭하면, 내용이 질문으로 변경됩니다. "취소"를 누르면 내용을 되돌리고 장바구니에 집중합니다.

:::example {id="recipes/delete/shared" label="프로젝트 파일" preview=sandbox log="sf-confirm-answer" log_console=true log_open=false}
:::

### 돌려올 수 없는 — 창

“삭제 버튼을 누른 다음, 아무것도 입력하지 않고 빨간 버튼을 클릭하세요: 커서가 입력란에 위치하고, 그 아래에 설명이 나타납니다.”

:::example {id="recipes/delete/final" label="사이트 삭제" preview=sandbox log="sf-modal-open sf-modal-closed" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 무엇을 제거하는가 | 어떻게 물어보는가 |
|:---|:---|
| 자신만의 필터, 초안, 표의 자체적인 방식 | 즉시 삭제, "돌아 가기"로 알림 |
| 전체 : 프로젝트 파일, 코멘트, 참가자 | 질문은 “제거”를 누르는 곳에 있습니다. |
| 돌려올 수 없고 많은 사람에게 영향을 미칠 수 있습니다: 사이트, 데이터베이스, 모든 데이터 | 창: 결과, “이전할 수 없음”, 제목 입력 |

위험한 행동으로, 데이터를 삭제하지 않는 것은, 사이트를 중단하거나 설정을 초기화하는 것입니다. 동일한 두 가지 질문으로 동일하게 묻습니다.

## 상태

사용자가 소유하고 복구할 수 있는 항목은 바로 삭제하고 토스트 메시지에 ‘실행 취소’를 표시합니다. 삭제 중에는 버튼을 처리 중 상태로 표시합니다. 실패하면 알림에 이유와 재시도 방법을 안내합니다. 항목이 사라진 자리에는 삭제한 항목을 어디에서 찾을 수 있는지 알려 줍니다.

:::example {id="recipes/delete/states" label="상태" preview=sandbox}
:::

## 모바일

전화 화면에서 확인 창이 전체 화면으로 나타나고, 버튼들은 일렬로 나란히 배치됩니다. 가장 첫 번째 버튼이 위험합니다. 화면 예시를 전체 화면으로 열고, 전화기의 너비를 선택하세요.

:::example {id="recipes/delete/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 인터페이스에서 확인 기능은 간결한 형태로 제공됩니다: `data-sf-density="compact"` 텍스트, 필드 및 버튼을 최소화하여 사용성을 높입니다.

:::example {id="recipes/delete/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 메뉴에서 ‘선’을 삭제 | [목록](/ko/smart/content/list/) | 행동 `{id: 'delete', destructive: true}` 에서 `actions` |
| “돌아오기” | [알림](/ko/smart/feedback/toast/) | `title` 그분은 멀리 떨어져 있는 것을 부르십니다. `action-text="되돌리기"`, `duration="8000"` |
| 라인에 있는 코르시나 | [아이콘이 있는 버튼](/ko/smart/actions/icon-buttons/) | `icon="delete"` `appearance="ghost"` `scheme="on-surface-variant"`, `aria-label` 이름으로 |
| 질문은 라인에 | [확인](/ko/smart/actions/confirm/) | `question` 그들은 누구에게서 벗어나고 누구에게서 벗어날 것인가. `status="danger"`, `accept-text="삭제"` |
| 창을 열어주는 버튼 | [버튼](/ko/smart/actions/buttons/) | `status="danger"` `appearance="outline"`, `data-sf-modal-open` |
| 창 | [창](/ko/smart/overlays/modal/) | `heading` - 이름이있는 질문; 형식 `slot="content"`, `show-footer="false"` |
| 결과 | 울음소리 | `bg-surface-container radius-surface p-1`· 단어 - 개별 단어 `weight-5` |
| 이름 소개 | [텍스트 상자](/ko/smart/forms/inputs/) | "확인하기 위해, 다음 내용을 입력하세요", `error-message`은 초기에 버튼을 누르는 것에 대한 설명 |
| 대화상자 답변 | [버튼](/ko/smart/actions/buttons/) | 빨간색으로 채운 `status="danger"` 버튼을 먼저 놓고 그다음에 ‘취소’ `appearance="ghost"` `scheme="on-surface"` 버튼을 둡니다. |

## 접근성

- 확인 창 – `role="alertdialog"`, 질문 형식의 제목; 열 때 초점은 “취소”에 맞춰지며, “삭제”에 맞춰지지 않습니다.
- `Escape`로 대화상자를 닫고 이를 열었던 버튼으로 포커스를 돌립니다.
- 이름 입력 필드는 무엇을 얻는지에 대한 설명과 관련이 있습니다.
- 메시지에 "반환" 버튼을 추가하면, 사용자가 쉽게 이해할 수 있는 명확한 이름으로 표시합니다. 메시지가 포커스될 때까지 대기합니다.

## 구현 방법

:::example {id="recipes/delete/do-dont" label="구현 방법"}
:::

- **질문에 삭제 대상을 표시합니다.** ‘12월 견적서.xlsx를 삭제할까요?’라고 물으면 대상을 확인할 수 있습니다. ‘정말인가요?’와 ‘확인’만 반복하면 읽지 않고 넘기기 쉽습니다.
- **삭제와 오류는 빨간색을 쓰지만 의미는 다릅니다.** 버튼과 메뉴의 위험한 동작은 `status="danger"`, 필드 오류와 일반·토스트 알림의 오류는 `error`를 사용합니다.
- **개인 항목을 복구할 수 있으면 확인을 생략합니다.** 쉬운 작업에도 매번 확인을 요구하면 정말 중요한 경고도 읽지 않고 누르게 됩니다.
- **대화상자의 빨간 버튼은 채움형으로 유지합니다.** 이름을 입력하기 전에도 누를 수 있게 하세요. 일찍 누르면 포커스를 입력란으로 옮기고 무엇을 입력해야 하는지 안내합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘제거 > 출판 ui-1ed6b6c9a040.
규칙:
1. 다음 두 가지 질문에 따라 단계를 선택하세요: 누군가가 손실을 겪을 것인가, 그리고 이전으로 돌아갈 수 있는가.
2. 개인 항목이고 복구 가능하면 확인 없이 바로 삭제한 뒤 다음을 표시합니다: sf-toast 초 title «… 삭제됨’, action-text="되돌리기", duration="8000"; sf-toast-action 기록을 반환합니다..
3. 일반적인 — sf-confirm 라인에 있는 장소: question 이름을 지어주고 누가 맡기고 있는지, status="danger", accept-text="삭제"; ‘퇴원시, 상자에 집중하고 반환.
4. 돌아갈 수 없음 — sf-modal: heading — 이름의 형태 : 형태의 slot="content", show-footer="false"; 배너에 삭제 결과를 설명합니다 bg-surface-container radius-surface p-1; «“별로 돌아갈 수 없을 것” weight-5; ‘확인하려면 다음을 입력하세요’ 입력 필드 <제목>».
5. 붉은 창 버튼 — sf-button native-type="submit" status="danger", 첫째는 ‘제거’이고, 다음은 ‘제거’이다.» appearance="ghost" scheme="on-surface" data-sf-modal-close. 시간 이전 — invalid 밭과 그 중심에.
6. 창은 그 형식의 복사본을 표시합니다 : 청취자 submit 및 input 를 넣어 document.
7. 메뉴 및 점점 — status="danger"; 필드 및 메시지 — error. “너는 결코 확신하지 못하느니라.?». -->
<div data-sf-overlay-container data-sf-density="compact">
  <sf-button status="danger" appearance="outline" icon-start="delete" text="사이트 삭제" data-sf-modal-open="delete-site"></sf-button>
  <sf-modal modal-id="delete-site" heading="사이트 삭제 shop-example?" show-footer="false" width="var(--sf-g4)">
    <form slot="content" data-delete-form class="flex flex-col" novalidate>
      <div class="bg-surface-container radius-surface p-1 flex flex-col gap-1/2">
        <p class="m-0">삭제할 사이트, 3 개 데이터베이스, 1,2 GB의 파일 및 14 백업 복사본.</p>
        <p class="m-0 weight-medium">복구할 수 없습니다.</p>
      </div>
      <div class="m-top-2"><sf-input name="confirm" label="확인하려면 다음 내용을 입력하세요 shop-example" autocomplete="off" error-message="입력 shop-example — 입력하면 삭제를 확인합니다"></sf-input></div>
      <div class="m-top-3 flex flex-wrap gap-2">
        <sf-button native-type="submit" status="danger" text="사이트 삭제"></sf-button>
        <sf-button appearance="ghost" scheme="on-surface" text="취소" data-sf-modal-close="delete-site"></sf-button>
      </div>
    </form>
  </sf-modal>
</div>
<script type="module">
  document.addEventListener('submit', async (event) => {
    const form = event.target;
    if (!form.matches?.('[data-delete-form]')) return;
    event.preventDefault();
    const field = form.querySelector('sf-input[name="confirm"]');
    if (String(field.value ?? '').trim() !== 'shop-example') { field.setAttribute('invalid', ''); field.focus(); return; }
    await fetch('/sites/shop-example/', {method: 'DELETE'});
    document.querySelector('sf-modal[modal-id="delete-site"]').close();
  });
</script>
```

대화상자의 너비는 `width`으로 설정되며, 페이지에서 결과들을 수집합니다.

## 관련 문서

- [레코드 목록](/ko/recipes/find/resource-list/)
- [레코드 상세 화면](/ko/recipes/edit/record-card/) 메뉴에서 ‘제거’를 꺼내라.
