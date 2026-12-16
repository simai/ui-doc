---
title: "양식 저장과 오류 처리"
description: "여러 탭에 걸친 편집 내용을 저장하고, 입력 오류나 다른 사용자의 수정이 있을 때 다음 행동을 안내합니다."
---

# 양식 저장과 오류 처리

여러 탭에서 오랫동안 레코드를 편집한 뒤에는 저장 결과를 바로 알 수 있어야 합니다. 저장 중에는 중복 제출을 막고 성공하면 화면 모서리에 ‘저장됨’을 짧게 표시합니다. 입력 오류는 양식 위의 요약, 각 필드의 설명, 탭의 오류 개수로 알려 줍니다. 다른 사용자가 먼저 수정했다면 두 가지 대응 방법을 알림에 제시합니다.

## 예제

선택한 서버의 응답을 선택하고 "저장"을 클릭하세요. 3번의 오류가 발생하면, 강조 표시가 요약으로 이동하고, "첫 번째 오류" 버튼을 클릭하여 커서를 입력 필드로 이동합니다.

:::example {id="recipes/save-and-errors/overview" label="소식" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| ‘저장’을 눌러야 레코드가 저장되며, 입력 즉시 반영되지는 않습니다 | 이 레시피 |
| 필드가 많아 여러 탭에 나누어 배치한 경우 | 이 레시피에는 오류 수치가 포함되어 있습니다. |
| 두 사람이 동시에 한 레코드를 수정할 수 있을 때 | 이 레시피는 다른 사람의 수정본입니다. |

다음과 같은 경우에 가지 마세요:

- 설정은 즉시 적용됩니다 (스위치, 표 형식) – 저장할 필요가 없습니다.
- (검색 또는 구독) 필드에 오류가 발생했습니다. 요약 정보가 없습니다.
- 순서가 중요한 여러 단계에는 단계별 마법사([발걸음](/ko/smart/navigation/steps/))를 사용합니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| “‘저장되지 않음: N 오류’ 형태의 요약, 첫 번째 (2 오류)로 이동” | [알림](/ko/smart/feedback/alert/) | `status="error"`, `action-text="첫 번째 오류로 이동"`; 핵심 요약 |
| 오류 수 (또는 오류 횟수) | [(플러스/추가)](/ko/smart/navigation/tabs/) | `items[].errors`, 전환 – `goToError()` |
| 입력 필드에 오류가 표시됩니다. 빨간 테두리와 필드 아래에 메시지가 나타납니다. | [텍스트 상자](/ko/smart/forms/inputs/) | `invalid`, `error-message` |
| "꺼짐" 기능은 작동 중일 때는 끄지 않습니다. | [버튼](/ko/smart/actions/buttons/) | `loading` |
| “취소” – 8초 후 | [버튼](/ko/smart/actions/buttons/) | `appearance="ghost"` `scheme="on-surface"` |
| 저장되지 않은 변경 사항이 있습니다. | 페이지 줄 | `text-1/2 color-on-surface-variant` |
| 서버 응답: 데이터는 스스로 이동하며, "저장되지 않음"까지 표시됩니다. | [`SF.notify`](/ko/guide/functions/actions/notify/) | `status`, `title`, `action`; 오류 – `duration: 0` |
| 외부 수정 알림: 두 개의 답변이 포함된 양식 | [알림](/ko/smart/feedback/alert/) | `status="warning"`, “그녀의 버전을 보여주기” – `action-text`, “내 버전을 저장하기” – `secondary-action-text` |

## 상태

:::example {id="recipes/save-and-errors/states" label="상태" preview=sandbox}
:::

새로운 항목이 빈 칸으로 시작하며, 오류는 첫 번째 "저장" 후에 나타납니다.

## 모바일

하나의 열, 탭이 줄을 균등하게 분할합니다. 양식 아래의 버튼들을 한 줄로 배치합니다. 화면의 크기를 휴대폰 크기로 선택하여 예제를 전체 화면으로 엽니다.

:::example {id="recipes/save-and-errors/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 화면의 레코드 양식에는 좁은 간격을 사용합니다. 화면 루트에 `data-sf-density="compact"`를 적용하면 필드, 탭, 버튼이 함께 한 단계씩 작아집니다.

:::example {id="recipes/save-and-errors/density" label="밀도" preview=sandbox}
:::

## 문구 작성

| 상황 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| 성공 | 저장되었습니다. | 데이터가 성공적으로 저장되었습니다. |
| 요약 | 저장되지 않음: 3개의 오류 · 첫 번째 오류 | “양식의 정보가 올바르게 입력되지 않았습니다.” |
| 들판 | "라틴 문자, 숫자, 그리고 하이픈만 사용하세요." | 잘못된 형식 |
| 다른 사용자가 수정함 | “안나가 14:32에 수정했습니다.” · “그 버전 보기” · “내 버전 저장” | 버전 충돌 (409) |
| 연결 끊김 | 저장되지 않음: 연결되지 않음. 변경 사항은 기록 형태로 남아 있습니다. · 다시 시도 | «Network error» |

## 접근성

- 실패한 ‘저장’ 기능으로 인해, 오류 요약으로 이동하거나, 단일 오류 필드로 이동합니다.
- 오류가 있는 필드가 잘못으로 표시되고, 오류 메시지는 해당 필드와 함께 표시되며 함께 읽힙니다.
- 탭 이름은 오류 개수와 함께 읽힙니다. 예: “검색, 오류 2개”.
- 작동 중인 버튼은 작업을 진행 중임을 나타내지만, 다시 누르면 아무런 반응이 없습니다.
- 키보드 경로: 탭 → "저장" → "취소"; 화살표 ← → – 탭 이동

## 구현 방법

- **‘저장’은 누를 수 있게 둡니다.** 오류가 있다면 누르는 순간 요약을 보여 주고 첫 번째 필드로 이동하세요. 비활성 상태만으로는 원인을 설명할 수 없습니다.
- **입력 오류는 필드 옆에 표시합니다.** 저장 요청이 서버에 도달하지 못한 경우에만 토스트 메시지를 사용합니다.
- **다른 사용자의 변경을 조용히 덮어쓰지 마세요.** 해당 사용자의 버전을 확인하거나 내 변경을 저장할 수 있도록 두 동작을 제시합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «“오류 및 오류 처리 방식”, 1호 ui-1ed6b6c9a040.
규칙:
1. ‘저장’ — sf-button, 절대 disabled; 요청 시간 동안 loading.
2. 성공 — SF.notify({status: 'success', title: '저장됨'}); 혼자 떠나네요..
3. 서버 오류: 필드에 대해 invalid + error-message; 탭에서 tabs.items[].errors; 두 가지 실수의 경우 — sf-alert status="error" “저장되지 않음”: N 개 오류’, action-text="첫 번째 오류로 이동" → tabs.goToError(); 집중하고 정확하게. 한 번의 실수는 전체를 망칠 수 있습니다..
4. 연결되지 않았거나 권한이 없습니다. — SF.notify({status: 'error', duration: 0, action: {label: '다시 시도'}}); 수정 사항은 "저장되지 않은 변경 사항" 형태로 유지됩니다..
5. 다른 사용자가 수정함 — sf-alert status="warning" 양식 위에 표시합니다. 예: “이 레코드를 수정한 사람: <누가> (없음) <시간>», action-text="다른 사용자의 버전 보기", secondary-action-text="내 버전 저장".
6. ‘취소’ — appearance="ghost" scheme="on-surface", 이를 통해 8 "저장"». -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="레코드 섹션" items='[{"id":"main","label":"기본 설정"},{"id":"seo","label":"검색"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="페이지 주소" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="검색 결과 설명" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="저장"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="취소"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: '저장됨'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `저장되지 않음: ${errors.length} 개 오류`);
        alert.setAttribute('action-text', '첫 번째 오류로 이동');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // 집주인은 한 번에 바로 프레임을 그리지 않습니다.
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: '연결이 끊겨 저장하지 못했습니다', text: '입력한 내용은 양식에 남아 있습니다.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## 사용처

- Larena의 기록 형식: 뉴스, 상품, 페이지.
- SIMAI Pro SIM 카드
- 메일 작성에는 초안 저장과 발송을 사용합니다.

## 유의 사항

데이터는 필드, 탭, 알림을 사용하여 수집됩니다. 예를 들어, 오류 요약, 집중 및 "변경 사항이 저장되지 않음"과 같은 정보를 수집합니다.

## 관련 문서

- [메시지 형식 선택](/ko/recipes/notify/which-message/)
- [레코드 상세 화면](/ko/recipes/edit/record-card/)
- [(플러스/추가)](/ko/smart/navigation/tabs/), [텍스트 상자](/ko/smart/forms/inputs/), [알림](/ko/smart/feedback/alert/)
