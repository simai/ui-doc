---
title: "메시지 형식 선택"
description: "알릴 내용과 범위에 따라 서비스 배너, 페이지 알림, 토스트, 이력 또는 확인 대화상자를 선택합니다."
---

# 메시지 형식 선택

메시지에는 무슨 일이 일어났고 무엇을 할 수 있는지 담습니다. 서비스 전체에 해당하는지, 현재 페이지에만 해당하는지, 방금 한 동작의 결과인지, 기록인지, 결정이 필요한지에 따라 위치를 정합니다. 저장 실패를 서비스 전체 배너에 표시하면 문제가 지나치게 커 보이고, 디스크 공간 부족을 잠깐 나타나는 토스트로 알리면 중요한 경고를 놓칠 수 있습니다.

## 예제

다음 상황을 선택하세요. 예시를 통해 필요한 위치를 보여줍니다. “저장 완료” 및 “연결 실패” 메시지가 창의 모서리에 나타나는 팝업 메시지를 표시합니다.

:::example {id="recipes/which-message/overview" label="발생한 문제" preview=sandbox log="sf-alert-bar-navigate sf-alert-action sf-confirm-answer sf-list-open sf-notification" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 발생한 문제 | 공간 | 요소 | 떠나고 |
|:---|:---|:---|:---|
| 전체 제품의 상태는 다음과 같습니다: 디스크, 라이선스, 웹사이트 접속 불가. | 헤더 위에 있는 줄 | [서비스 공지 배너](/ko/smart/feedback/alert-bar/) | 오류가 없어지면 오류가 없어질 수 있습니다. |
| 페이지 또는 섹션 상태: 읽기 전용, 필터로 인해 기록 숨겨짐, 접근 불가 | 페이지 또는 섹션 시작 | [알림](/ko/smart/feedback/alert/) | 이유와 함께 |
| 동작에 대한 응답: 저장됨, 전송됨, 연결 문제로 실패 | 대화상자 쪽, 쪽이 | [`SF.notify`](/ko/guide/functions/actions/notify/) → [흐르는](/ko/smart/feedback/toast/) | 성공은 스스로, 실수는 크리스티크로 |
| "저장" 후 양식 필드 오류 | 텍스트와 형식의 링크 | [알림](/ko/smart/feedback/alert/), [필드](/ko/smart/forms/inputs/) | 실수가 수정되면 |
| 원제 : Who Did What | 메뉴 아드미니 | 라레나 통보 센터 | 보존하는 |
| 해결책이 필요합니다: 삭제, 덮어쓰기, 기록 없이 떠나기 | 버튼이나 창이 있는 | [확인](/ko/smart/actions/confirm/) | 답변 후 |

혼란하지 마세요 :

- 클릭 시 반응은 단순한 줄이 아닌 "저장" 표시가 모든 항목에 나타나는 것이 좋습니다.
- 필드 오류는 해당 필드 옆에 표시하고 양식 위에 오류 요약을 제공합니다. 연결이 끊겼거나 권한이 없어 저장 요청을 전달할 수 없을 때만 토스트 메시지를 사용합니다.
- 사용자가 소유하고 복구할 수 있는 항목은 확인 없이 삭제한 뒤 ‘실행 취소’를 제공합니다. [삭제](/ko/recipes/remove/delete/) 레시피를 참고하세요.
- 글머리 기호 삽입: `info` 단순히 경계만 표시하고 버튼은 없는 형식.

## 구성 요소

가족 모두 같은 부분을 가지고 있습니다 :

| 요소 | 가족 전체와 마찬가지로 | 설정 |
|:---|:---|:---|
| 단어와 색깔의 상태 | 모든 사람에게 한마디 | `status`: `neutral`, `info`, `success`, `warning`, `error` |
| 녹색 톤 버튼, 두 번째 조용한 | 한 쌍의 버튼 | `action-text`, `secondary-action-text` |
| 텍스트를 좁은 곳에, 텍스트 아래에 | 한 가지 규칙 | `actions-layout="auto"` 또는 `"under"` |
| 링크는 단지 "더 많은 것을 알아보십시오" | 한 곳 | 에서 `supporting-text` |
| 1개의 버튼 높이 | 밑바닥은 낮은 | 혼자서 |

## 상태

이 레시피의 핵심은 각 장소에서 나타나는 메시지들입니다.

:::example {id="recipes/which-message/states" label="상태" preview=sandbox}
:::

## 모바일

메시지 버튼들이 텍스트 아래로 이동하고 텍스트의 시작 부분에서 시작됩니다. 전체 화면 예제를 열고, 휴대폰의 너비를 선택하세요.

:::example {id="recipes/which-message/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 화면의 메시지는 화면의 밀도 설정을 따릅니다. 루트 요소에 `data-sf-density="compact"`를 적용하면 텍스트, 여백, 버튼이 한 단계씩 작아집니다.

:::example {id="recipes/which-message/density" label="밀도" preview=sandbox}
:::

## 문구 작성

- **제목** — ‘레코드가 저장되었습니다’, ‘디스크 사용률이 98%입니다’처럼 무슨 일이 일어났는지 씁니다.
- **설명** — ‘사이트에서 더 이상 파일을 저장할 수 없습니다’처럼 어떤 영향이 있고 무엇을 해야 하는지 알려 줍니다.
- **버튼** — ‘확인’ 대신 ‘다시 시도’, ‘실행 취소’, ‘공간 확보’처럼 실제 동작을 씁니다.
- 제목에 감탄 부호나 오류 코드 없음. 지원이 필요한 경우, 설명에 코드 포함.

## 접근성

- 팝업 메시지를 읽는 공통 영역: 오류는 즉시 표시되고, 나머지는 정중하게 표시됩니다. 타이머는 메시지에 커서나 포커스가 있을 때까지 작동합니다.
- “포털 영역 – ‘중요 알림’; 페이지 로딩 시 표시되지 않으며, 새로운 메시지가 나타납니다.”
- 페이지 내 알림은 포커스를 잃지 않고, 버튼들은 일반적인 방식으로 작동하며, Tab 키를 통해 버튼에 접근할 수 있습니다.
- 형상 오류 요약이 "저장" 실패 후 집중됩니다. 첫 번째 오류 발생 시, 커서가 오류가 있는 첫 번째 필드로 이동합니다.
- 질문: 안전한 답변에 집중, Esc는 취소, Enter는 삭제하지 않습니다.

## 구현 방법

- **한 결과는 한 곳에서만 알립니다.** ‘저장됨’을 토스트와 페이지 알림에 동시에 표시할 필요가 없습니다.
- **양식 오류는 필드에 표시합니다.** ‘잘못 입력했습니다’라는 토스트는 원인이 된 필드를 찾기 전에 사라질 수 있습니다.
- **서비스 공지 배너는 응답 메시지가 아닙니다.** 배너는 제품 전체에 적용되는 상태에 사용합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘어떤 메시지를 선택하십시오, 출판 ui-1ed6b6c9a040.
규칙:
1. 제품 전체의 상태 — sf-alert-bar 헤더 위에 서있을 때까지 살아있는 이유.
2. 페이지 또는 섹션 상태 — sf-alert 페이지 시작에, 원인으로 벗어난다..
3. 행동에 대한 답변 — SF.notify({status, title, text, action}); 성공은 혼자서, 실수는 — duration: 0.
4. 형식의 오류 — sf-alert status="error" 양식 위에 요약 표시(‘저장되지 않음’: N 첫 번째 실수(The First Error) invalid + error-message 밭에. SF.notify — 서버에 저장되지 않을 때 (연결되지 않거나 권한이 없는 경우)).
5. “역사는 제품 알림의 중심이며, 여러 개의 팝업으로 구성된 것이 아닙니다.”.
6. 해결 방법 — sf-confirm; 위험한 대답 status="danger" destructive, ‘취소’에 포커스를 둡니다. 본인 항목이고 복구할 수 있으면 확인 없이 ‘되돌리기’를 제공합니다’.
7. 제목 – 무슨 일이 일어났는지, 버튼 – 동작. 감탄 부호나 코드 없이 제목에 사용. -->
<sf-alert status="warning" heading="카탈로그 섹션은 현재 읽기 전용입니다"
  supporting-text="새 창고로 상품을 이전하고 있습니다. 편집은 다음 시간쯤 다시 가능합니다 15:00."></sf-alert>
<sf-confirm status="danger" destructive appearance="card" question="프로모션 섹션을 삭제할까요?»?"
  consequence="함께 삭제되는 항목: 24 개 레코드. 복구할 수 없습니다." accept-text="섹션 삭제" decline-text="취소"></sf-confirm>
<script type="module">
  async function save(record) {
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: JSON.stringify(record)});
      if (answer.ok) SF.notify({status: 'success', title: '레코드를 저장했습니다'});
      else showSummary(await answer.json()); // 양식 위에는 요약을, 각 필드 옆에는 해당 오류를 표시합니다
    } catch {
      SF.notify({status: 'error', title: '연결이 끊겨 저장하지 못했습니다', text: '입력한 내용은 양식에 남아 있습니다.', duration: 0,
        action: {label: '다시 시도', onSelect: () => save(record)}});
    }
  }
</script>
```

## 사용처

여기서: Larena 관리자 인터페이스, SIMAI Pro 서버 패널, 이메일, 접속 페이지, 고객 사이트.

## 관련 문서

- [서비스 공지 배너](/ko/recipes/notify/system-bar/)
- [양식 저장과 오류 처리](/ko/recipes/edit/save-and-errors/)
- [삭제](/ko/recipes/remove/delete/)
- ['SF.notify'에 해당되는 글 1건](/ko/guide/functions/actions/notify/)
