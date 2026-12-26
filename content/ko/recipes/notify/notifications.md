---
title: "알림 목록"
description: "종 아이콘에 읽지 않은 알림 수를 표시하고 패널 안에서 날짜별로 조회하거나 읽음 처리합니다."
---

# 알림 목록

새 주문, 후기, 백업 실패처럼 사용자가 자리를 비운 사이 발생한 일을 알려 줍니다. 헤더의 종에는 읽지 않은 알림 수를 표시하고, 누르면 날짜별 목록을 엽니다. 읽지 않은 항목에는 ‘새 알림’을 붙입니다. 항목을 열면 읽음 처리하며 ‘모두 읽음으로 표시’는 목록 전체에 적용합니다.

## 예제

새로운 항목이 표시되면 "새로운" 표시가 사라지고, 알림의 숫자가 줄어듭니다. "읽지 않은" 항목은 현재 읽지 않은 항목만 표시됩니다. 패널은 알림을 통해 닫히고, 다시 알림을 통해 열립니다.

:::example {id="recipes/notifications/overview" label="알림" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## 언제 사용하나요?

- 사건들은 사람의 참여 없이 발생하고, 그 사람은 그것들에 대해 알게 되어야 합니다. (사건들이 사람의 참여 없이 일어났고, 그 사람은 그것들에 대해 알아야 합니다.)
- 이것들은 즉시 읽어야 하는 것이 아니라, 도착할 때만 보는 것이 아닙니다.

자신이 한 행동의 결과로 “저장”, “삭제”가 나타나는 것은 목록의 줄이 아닌, 오른쪽의 [알림](/ko/smart/feedback/toast/)에 있습니다. 해결해야 할 문제는 [주의가 필요합니다.](/ko/recipes/notify/dashboard/)에 있는 목록의 줄입니다.

## 상태

알림이 없습니다. 빈 상태는 곧 새로운 알림이 표시될 것임을 나타냅니다. 읽지 않은 알림이 없으면, 모든 알림을 다시 보여주는 버튼이 있습니다. 읽지 않은 알림 수는 알림 알림에 표시됩니다. 목록이 로딩되는 동안, 미리 준비된 줄들이 표시됩니다.

:::example {id="recipes/notifications/states" label="상태" preview=sandbox}
:::

## 모바일

전화에서 알림은 팝업 창이 아닌, 전체 화면으로 펼쳐지는 방식으로 나타납니다. "모든 / 읽지 않은" 스위치는 전체 화면의 폭을 차지합니다. 예시를 전체 화면으로 열고, 전화의 너비를 선택하세요.

:::example {id="recipes/notifications/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 화면의 알림에는 좁은 간격을 사용합니다. `data-sf-density="compact"`를 적용하면 행, 스위치, 버튼이 한 단계씩 작아집니다.

:::example {id="recipes/notifications/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 종소리 | [아이콘이 있는 버튼](/ko/smart/actions/icon-buttons/) | `icon="notifications"` `appearance="ghost"` `scheme="on-surface"`; `badge-count` – 읽지 않은 것, `badge-label` – 같은 말로 |
| 패널 | [팝오버](/ko/smart/overlays/popover/) | `slot="trigger"`, `slot="content"`, `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"`, `placement="bottom-end"`에 있는 종, 종—열 마지막: PoPover는 화면으로 스스로 이동하지 않으며, 가장자리에 열린 패널은 휴대폰에서만 이 방식으로 들어갈 수 있습니다. |
| 패널 캡 | 제목 `h2` 및 [버튼](/ko/smart/actions/buttons/) | “모든 읽기 완료 `appearance="ghost"` `scheme="on-surface"` `size="1/2"`. 더 이상 읽을 내용이 없을 때 자동 종료” |
| 선별 | [세그먼트 스위치](/ko/smart/actions/segmented/) | `size="1/2"` `full-width`, “Unread”의 `count` |
| 행 | [목록](/ko/smart/content/list/) | `group-by="day"` `size="1/2"`; 해당 문자열 `text`에 대해, `supporting` – 어떤 일, `date`; 읽지 않은 – `badge: {text: '새 알림', tone: 'info'}` |
| 스크롤 | 컨테이너 | `max-h-g4 overflow-auto` : 패널 헤더가 서 있고, 라인이 회전합니다. |

## 접근성

- 종 버튼의 이름은 ‘알림’입니다. ‘읽지 않은 알림 3개’처럼 읽지 않은 개수도 알려 줍니다.
- 패널은 제목이 있는 대화; `Escape`는 이를 닫고 콜린에 집중되게 합니다.
- 독자용 지침으로 표시된 단어가 단순히 점으로 표시되는 것이 아니라, 독자용으로 표시됩니다.
- 행 하나당 `Tab`로 한 번만 이동합니다. `Enter`를 누르면 해당 알림의 대상을 엽니다.

## 구현 방법

:::example {id="recipes/notifications/do-dont" label="구현 방법"}
:::

- **종에는 읽지 않은 개수만 표시합니다.** 누적된 ‘128’ 같은 값은 금방 무시하게 됩니다. 모두 읽으면 개수가 0으로 돌아가야 합니다.
- **행 제목에는 발생한 일을 씁니다.** ‘알림’이나 ‘시스템 메시지’ 대신 ‘새 주문 1042’처럼 구체적으로 쓰고 둘째 줄에서 관련 대상을 설명합니다.
- **새 항목은 글자로도 구분합니다.** ‘새 알림’이라는 문구를 쓰면 흑백 화면과 화면 낭독기에서도 상태를 알 수 있습니다.
- **나중에 읽을 소식은 목록에 남깁니다.** 모서리의 일시적인 메시지는 사용자가 읽기 전에 사라질 수 있습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘알림 목록, 1호 ui-1ed6b6c9a040.
규칙:
1. 종소리 — sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="알림"; badge-count — 미리 읽지 않은 권수, badge-label — 동일한 표현; 0 — 뱃지가 없습니다..
2. 패널 — sf-popover label="알림" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))": 벨 소리가… slot="trigger", 패널에 slot="content". 종 버튼은 행의 끝에 배치합니다. 팝오버가 화면 안쪽으로 자동 이동하지 않으므로 이렇게 해야 휴대전화에서도 패널 전체가 표시됩니다..
3. 패널 캡: h2 class="flex-1 m-0 text-1 weight-medium" 및 sf-button appearance="ghost" scheme="on-surface" size="1/2" ‘모두 읽음으로 표시’ (disabled, 독서할 게 없을 때; 그 아래 sf-segmented size="1/2" full-width ‘전체 / (번역 없음) count.
4. 행 — sf-list group-by="day" size="1/2" 컨테이너 안에 배치 max-h-g4 overflow-auto: text — 무슨 일이 일어났나요?, supporting — 무엇과, date — ISO; 읽지 않은 — badge {text: '새 알림', tone: 'info'}.
5. sf-list-open: 이벤트 등록 및 읽은 내용 확인; 통계 계산 badge-count 및 count.
6. 자신의 행동의 결과 — sf-toast, 이 목록의 특정 문자. -->
<sf-popover label="알림" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2개 읽지 않음" aria-label="알림"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">알림</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="모두 읽음으로 표시"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="표시할 알림" value="all" items='[{"value":"all","label":"전체"},{"value":"unread","label":"읽지 않음","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="알림" group-by="day" size="1/2" empty-text="읽지 않은 알림이 없습니다"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: '새 주문 1042', supporting: '안나 벨로바 · 3,490 RUB', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: '새 알림', tone: 'info'}},
    {id: 'n2', text: '주문 결제 완료 1039', supporting: '올레크 사핀 · 6,750 RUB', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## 관련 문서

- [지표 카드가 있는 대시보드](/ko/recipes/notify/dashboard/) - 해결해야 할 문제
- [삭제](/ko/recipes/remove/delete/) — 반환 알림
