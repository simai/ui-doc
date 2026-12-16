---
title: "관리자 설정 페이지"
description: "관리자 화면에서 사이트를 설정하는 방법입니다. sf-form, 고정된 저장·취소 표시줄, 상속한 값, 위험한 변경 사항 확인, 게시, 저장하지 않고 나가기를 다룹니다."
---

# 관리자 설정 페이지

Larena 또는 Pro 관리자 화면에서는 사이트의 설정 섹션마다 별도 페이지를 사용합니다. 각 섹션은 ‘사이트’ 메뉴 열에 행으로 표시됩니다. 페이지에는 `sf-form` 양식 하나와 하단의 ‘저장/취소’ 표시줄 하나를 둡니다. 양식은 필드 값의 출처를 표시하고 저장 중에는 중복 제출을 막습니다. 성공하면 ‘14:35에 저장됨’처럼 시각을 알리고, 저장하지 않고 나가려 하면 확인을 요청합니다.

## 예제

시간대를 바꾸면 필드 아래에 ‘simai.ru 개별 설정 · 모든 사이트: 모스크바, UTC+3’과 ‘공통 설정 복원’이 표시됩니다. 상위 설정에서 언어를 잠근 이유도 해당 필드 아래에 표시됩니다. 유지보수 모드를 켜고 ‘저장’을 누르면 변경 결과를 확인할 수 있습니다. 상단의 ‘보기’는 방문자 화면을 미리 보여 주고 ‘게시’는 변경 사항을 공개합니다.

:::example {id="recipes/admin-settings/overview" label="핵심 부분’" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## 언제 사용하나요?

- 설정 레벨: 이 사이트는 기본적으로 "모든 사이트" 설정을 사용하며, 사용자가 직접 설정할 때까지 유지됩니다.
- 변경 사항들을 한 번의 버튼으로 함께 적용할 수 있습니다. 일부 값들은 적용하기 전에 확인해야 할 결과가 있습니다.

화면 표시 설정 - 해상도, 열(열거) - 열기 [설정 메뉴](/ko/smart/navigation/settings/). 개인 설정 - 레시피 [프로필](/ko/recipes/edit/profile/).

## 어디서 그 의미가 온 것인가요.

다음 두 가지 경우만 표시됩니다: 각 필드 아래에 줄로 표시합니다.

- **사이트별 값** — ‘simai.ru 개별 설정 · 모든 사이트: 모스크바, UTC+3’과 덜 강조한 ‘공통 설정 복원’ 버튼을 표시합니다. 버튼은 공통값을 적용하고 `sf-form-reset-field`를 보냅니다. 페이지에서 이 동작을 취소할 수 있습니다.
- **상위 수준에서 잠긴 값** — 필드를 읽기 전용으로 표시하고 이유를 안내합니다. 예: “모든 사이트 수준에서 잠겼습니다. 시스템 관리자만 변경할 수 있습니다.”

상위 수준에서 상속한 값은 별도로 표시하지 않아 화면이 복잡해지지 않습니다. 양식 위에는 “변경 사항 적용 대상: simai.ru”처럼 적용 범위를 한 줄로 표시합니다. 문구는 양식의 `origin`에서 설정하고, 개별 필드의 적용 범위는 필드 정의의 `origin`에서 지정합니다. `{value}`은 공통값, `{locked, reason}`는 잠긴 필드입니다.

## 저장

- 양식 하단 고정 표시줄(`footer="sticky"`)에 페이지당 ‘저장’ 버튼 하나를 둡니다.
- 페이지에서 저장을 처리하려면 `sf-form-submit`의 `preventDefault()`를 사용하고 `busy`를 설정합니다. ‘저장’ 버튼은 로딩 상태, ‘취소’ 버튼은 대기 상태가 되고 필드는 읽기 전용으로 바뀝니다. 이벤트에는 `value`와 `inherited`가 포함됩니다. 후자는 상위 수준 값을 사용하는 필드의 키입니다.
- 서버 응답: `saved()` – “14:35에 저장됨” – 상태 표시 줄에서 다음 수정까지 유지; 필드 오류 – `setErrors({errors})`; 연결 없음 – `busy = false` 및 “재실행” 알림, 수정 사항은 유지된 형태로 남음.
- 위험한 값 (서비스 모드, 코드 비활성화로 로그인)을 저장하기 전에 다음과 같은 질문 창 `sf-modal size="question"`과 `sf-confirm status="danger"`을 표시합니다. "저장"과 "취소" 옵션이 있습니다.

## 게시물

방문자들이 처음으로 볼 수 있는 변경 사항은 관리자만 볼 수 있습니다. 게시되기 전에는 [상태 표시](/ko/smart/feedback/alert-bar/): “보기” ([변경 확인](/ko/smart/actions/confirm-change/), “이전 → 변경”) 및 “게시” 옵션이 상단에 있습니다.

## 종료 후 데이터 저장 없음

`guard`를 설정하면 저장하지 않은 변경 사항이 있을 때 메뉴나 탐색 경로의 링크를 누르면 “저장하지 않고 나가시겠습니까?”라고 묻습니다. 빨간색 ‘저장하지 않음’을 선택하면 저장된 값으로 되돌리고 이동합니다. 기본 포커스는 강조가 약한 ‘계속 수정’ 버튼에 있으며 이를 선택하면 양식에 머뭅니다. 탭을 닫을 때는 브라우저에서 확인합니다. 자체 라우터에서는 `confirmLeave()`를 통해 확인합니다.

## (권한 없이) 변경할 수 없음

“읽기 전용 ‘…’ 영역과 `readonly` 형식 (원인 `readonly-reason`) – ‘변경’ 및 ‘저장’ 기능 없이, 텍스트와 동일한 값.”

:::example {id="recipes/admin-settings/read-only" label="단순히 읽기" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 관리 인터페이스의 디자인 | `sf-admin-shell` (SIMAI Admin 패키지) | `width="read"`; 설정의 섹션 - 콜론 "사이트"의 라인 `sf-admin-menu` |
| 제목 및 경로 | [페이지 헤더](/ko/smart/composite/page-header/) | `heading`은 섹션 이름, 경로는 사이트 → ‘사이트 설정’ |
| 형태 | [형태](/ko/smart/forms/form/) | `labels="start"`, `footer="sticky"`, `guard`를 사용합니다. `origin`는 안내 문구, 필드에는 `origin: {value}` 또는 `{locked, reason}`, 이메일 주소에는 `propertyType: "email"`를 사용합니다. |
| 위험한 의미 | [모달 창](/ko/smart/overlays/modal/), [확인](/ko/smart/actions/confirm/) | `size="question"`; `sf-confirm appearance="window" status="danger"` |
| 게시물 | [상태 표시](/ko/smart/feedback/alert-bar/), [변경 확인](/ko/smart/actions/confirm-change/) | `level: "info"`, `action` “확인”, `acknowledge` “게시” |
| 연결 끊김 | [알림](/ko/smart/feedback/toast/) | `status="error"`, 다시 실행 |

## 접근성

- “‘어디서 의미’라는 문구는 `role="status"`: 수정 후에는 의미를 갖게 됩니다.
- 저장 중인 동안, `aria-busy="true"` 형식의 "저장" 버튼이 다운로드를 알립니다.
- “‘저장 없이 떠나기’라는 질문에서 ‘수정 계속’에 초점이 맞춰져 있습니다. 우연히 Enter 키를 누르면 수정 내용이 유지됩니다.”
- 이 형식은 텍스트로 이유를 나타내며, 회색 영역이 아닌 방식으로 제공됩니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘관리자 설정 페이지’.
규칙:
1. 설정 섹션마다 별도 페이지 사용: sf-admin-shell width="read", 섹션은 ‘사이트’ 열의 행으로 표시합니다: sf-admin-menu.
2. 하나 sf-form 페이지로 이동: labels="start" footer="sticky" guard; 어휘 수준 — origin {own, above}.
3. 전경의 지형은 높은 수준을 나타냅니다. — origin {value: <전반적인>}; 닫힌 위 — origin {locked: true, reason}.
4. sf-form-submit: preventDefault(), 위험한 의미 – 질문 sf-modal size="question" + sf-confirm status="danger"; 그 다음 form.busy = true; 답변 — form.saved() | form.setErrors({errors}) | form.busy = false 알림 "재실행"».
5. 비공개 - 항목 sf-alert-bar: action ‘보기’ (sf-confirm-change 창에), acknowledge ‘게시’.
6. 권한이 없으면 표시줄 항목과 sf-form readonly readonly-reason="…". -->
<sf-form labels="start" footer="sticky" guard label="기본 설정">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "개별 설정 simai.ru", "above": "모든 사이트"},
     "fields": [
       {"key": "name", "label": "사이트 이름", "propertyType": "string", "required": true},
       {"key": "from", "label": "발신자 주소", "propertyType": "email", "required": true},
       {"key": "tz", "label": "시간대", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "msk", "label": "모스크바, UTC+3"}, {"value": "ekb", "label": "예카테린부르크, UTC+5"}],
        "origin": {"value": "msk"}},
       {"key": "lang", "label": "사이트 언어", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "ko", "label": "한국어"}, {"value": "en", "label": "English"}],
        "origin": {"locked": true, "reason": "전체 사이트 수준에서 종료되었습니다.»."}}],
     "value": {"name": "SIMAI", "from": "noreply@simai.ru", "tz": "ekb", "lang": "ko"}}
  </script>
</sf-form>
```
