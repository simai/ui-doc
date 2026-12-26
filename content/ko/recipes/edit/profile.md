---
title: "프로필"
description: "프로필의 개인 정보는 저장 버튼으로 반영하고 화면 표시 설정은 즉시 적용합니다. 비밀번호와 로그인 세션은 독립된 동작으로 관리합니다."
---

# 프로필

프로필에서는 개인 정보와 관리자 화면의 모양을 바꿀 수 있습니다. 개인 정보에는 ‘저장’ 버튼을 제공하고, 화면 모양 설정은 선택하는 즉시 적용합니다. 로그인과 세션 관리에는 각각 별도의 버튼을 둡니다.

## 예제

이메일 주소를 변경하고 "저장"을 클릭하세요. 버튼이 작동하면, 그 아래에 "14:35에 저장됨"이 나타납니다. 제목은 즉시 변경되며, 버튼을 사용하지 않습니다. "다른 앱으로 이동" 옵션이 해당 줄에서 표시됩니다.

:::example {id="recipes/profile/overview" label="프로필" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## 언제 사용하나요?

- 개인의 개인 정보: 이름, 로그인 이메일, 전화번호.
- 선택하는 삶의 방식: 표의 종류와 밀도.

사용자 인터페이스에서 텍스트의 내용, 언어 및 크기는 바로 메뉴의 사용자 프로필(맨 아래 메뉴의 아이콘)에 적용됩니다. 프로필은 전체 목록을 보여주고, 메뉴는 빠른 접근을 제공합니다.

## 세 부분

- **개인 정보** — `guard`를 사용하는 `sf-form` 양식입니다. ‘저장’으로 변경을 반영하고 처리 중에는 `busy`, 응답 후에는 `saved()`를 사용합니다. 이메일에는 `propertyType: "email"`를 사용해 주소 유효성 검사, 이메일용 키보드, 브라우저 자동 완성 `autocomplete="email"`를 지원합니다.
- **표시 설정** — `sf-form apply="instant"`. 버튼 없이 변경 즉시 적용하고 양식 아래에 ‘적용됨’을 표시합니다.
- **로그인과 보안** — 각 행 끝에 버튼을 둡니다. ‘비밀번호 변경’은 별도 절차를 열고 ‘다른 기기에서 로그아웃’은 해당 행에서 확인합니다(`sf-confirm appearance="inline" status="danger"`).

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 데이터 | [형태](/ko/smart/forms/form/) | `labels="start"`, `guard`; 지역 `string`, `email`, `phone` |
| 보기 | [형태](/ko/smart/forms/form/) | `apply="instant"`; 주제 - `choice`에서 `template: "buttons"`, 밀도 - `boolean` |
| 입장 및 상영 시간 | [버튼](/ko/smart/actions/buttons/), [확인](/ko/smart/actions/confirm/) | `appearance="outline"`출구 - 출구 - `status="danger"` 질문은 라인에 |

## 구현 방법

- **즉시 적용과 저장 후 적용을 한 양식에 섞지 마세요.** 어떤 값이 이미 바뀌었고 무엇이 아직 저장 대기 중인지 알기 어렵습니다.
- **비밀번호 변경은 별도 작업입니다.** 현재 비밀번호를 확인하는 절차를 따로 둡니다. 이름과 같은 양식에 두면 사용자가 뜻하지 않게 함께 저장할 수 있습니다.
- **이메일은 email 타입을 사용합니다.** 이 타입이 입력 검증, 이메일용 키보드, 자동 완성을 제공합니다. 일반 텍스트 필드에 별도 검사를 덧붙일 필요가 없습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘프로필’.
규칙:
1. 데이터 — sf-form labels="start" guard; sf-form-submit: preventDefault(), form.busy = true, 답변 — form.saved().
2. 이메일 — propertyType "email", 전화 — "phone".
3. 종류입니다. sf-form apply="instant": 즉각적으로, 아무것도 하지 않아도 변합니다..
4. 비밀번호와 세션은 버튼이 있는 텍스트입니다. 다른 곳에서 종료 — sf-confirm appearance="inline" status="danger". -->
<sf-form labels="start" guard label="데이터">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "이름", "propertyType": "string", "required": true},
       {"key": "mail", "label": "이메일", "propertyType": "email", "required": true}],
     "value": {"name": "안나 코토바", "mail": "anna@example.ru"}}
  </script>
</sf-form>
```
