---
title: "대화상자 안의 양식"
description: "목록을 벗어나지 않고 대화상자에서 필드 두세 개를 입력해 저장합니다. 오류는 필드 옆에 표시하고 저장하지 않은 내용을 닫기 전에 확인합니다."
---

# 대화상자 안의 양식

목록 위에 짧은 양식을 열어 필드 두세 개를 입력하고 저장합니다. 오류가 난 필드 옆에 이유를 표시합니다. 저장을 누르면 대화상자는 서버 응답을 기다립니다. 실수로 Escape를 눌러도 입력 내용을 잃지 않도록 먼저 확인합니다.

## 예제

“새 페이지”를 클릭한 후 즉시 “새 페이지 만들기”를 클릭하면 “제목”란에 오류가 표시되고 커서가 그 안에 위치합니다. “주소”란에 공백을 입력하면 오류가 두 개 표시되고, 필드 위에 링크 정보가 나타납니다. 아무거나 입력하고 Esc 키를 누르면, 창이 저장 없이 닫을지 묻습니다. “서버에서 오류 발생”을 활성화하면 저장 시 거부 메시지가 표시됩니다.

:::example {id="recipes/dialog-form/overview" label="새 페이지" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 새로운 항목을 만들거나 항목 이름을 변경하려면: 5개의 필드를 사용하여 목록에서 벗어나지 않고 진행 | 이 레시피 |
| 다섯 개 이상의 필드를 입력하고, 탭이나 섹션이 있는지 확인하세요. | 별도의 양식 페이지, 레시피 [설정 양식](/ko/recipes/edit/settings-form/)과 유사하거나, 측면 [슬라이드 패널](/ko/smart/overlays/drawer/) |
| 단순 “예/아니오” 질문 | 질문 창 또는 [확인](/ko/smart/actions/confirm/) |
| 한 줄의 목록에서 하나의 값 | [목록](/ko/smart/content/list/) 줄에서 바로 수정, 창을 사용하지 않고 |

## 상태

페이지 내에서 아래에 있는 창을 사용하여 모든 것을 한눈에 볼 수 있습니다. 제품 내에서도 동일한 방식으로, 페이지 위에 동일한 창을 표시합니다.

:::example {id="recipes/dialog-form/states" label="대화상자의 상태" preview=sandbox}
:::

다섯 줄은 창의 한계입니다. 그 이상은 이미 페이지입니다.

## 모바일

화면 너비에서 예시를 확대해 보세요. 하단에 있는 답변들은 행을 반으로 나눕니다. 첫 번째 행은 첫 번째 답변입니다. 하나의 필드를 가진 창은 페이지 위에 표시됩니다. 네 개의 필드를 가진 창은 전체 화면을 차지합니다.

:::example {id="recipes/dialog-form/phone" label="전화기의 화면" preview=sandbox}
:::

## 밀도

관리 화면은 간결합니다: 버튼, 필드 및 다른 요소들이 아래로 배치되어 있으며, 버튼들은 서로 가깝게 배열되어 있습니다. 이러한 밀도는 전체 앱에서 한 번 설정됩니다.

:::example {id="recipes/dialog-form/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 창 제목에는 작업과 대상이 표시됩니다: “새 페이지”, “섹션 이름 변경”.
- 주요 버튼은 동일한 동작을 반복합니다: “새 페이지 만들기”, “저장” – “확인”이 아닙니다.
- 오류 메시지는 다음과 같이 나타납니다: "페이지 이름을 입력하세요", "라틴 문자, 숫자 및 하이픈만 사용하세요".
- 요약에는 "2개의 필드를 수정하세요"라는 숫자가 표시되어 있으며, 링크는 해당 필드들로 연결됩니다.
- 서버에서 오류 메시지가 나타났습니다. "서버 응답이 없습니다. 입력된 내용은 입력창에 남아 있습니다. '페이지 만들기'를 다시 클릭하세요."
- 닫기 시 질문: “저장 없이 닫을까요?”, 답변: “저장하지 않기”와 “수정 계속하기”.
- "변경 사항이 저장되지 않았습니다"라는 텍스트가 창에 표시되지 않습니다. 수정 사항은 이미 보호되어 있으며, 창을 닫을 때 자동으로 적용됩니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 창 | [창](/ko/smart/overlays/modal/) | `heading` — 행동; `initial-focus="first"`; `close-on-overlay="false"` — 필드가 있는 창이 어두운 상태에서 닫히지 않음 |
| 오류 요약 | [메시지](/ko/smart/feedback/alert/) | `status="error"`에 각 필드로 이동하는 링크를 둡니다. 오류가 두 개 이상이면 요약을 표시하고 `tabindex="-1"`가 있는 래퍼에 포커스를 둡니다. |
| 들판 | [텍스트 상자](/ko/smart/forms/inputs/), [드롭다운 목록](/ko/smart/navigation/dropdown/), [체크 표시](/ko/smart/forms/checkbox/) | 필드 위에 표시되는 설명, 하나의 열, `required` 및 `error-message`는 필수입니다. |
| 답변 | [버튼](/ko/smart/actions/buttons/) | 주요 첫 부분: `native-type="submit"` 및 `form`; “취소”를 마지막으로 `appearance="ghost"` `scheme="on-surface"`; 그 사이에 `gap-1/3` |
| 저장 | [버튼](/ko/smart/actions/buttons/) | 주요 버튼에는 `loading`를 적용하고 필드는 `readonly` 상태로 둡니다. ‘취소’는 비활성화하고 대화상자는 열어 둡니다. |
| 저장 없이 닫을까요? | [창](/ko/smart/overlays/modal/) | 두 번째 대화상자 `size="question"`: 변경 사항이 있는 상태에서 `sf-modal-close`가 발생하면 `preventDefault()` 후 확인을 요청합니다. ‘저장하지 않기’는 `status="danger"`로 먼저 표시하고, ‘편집 계속’은 덜 강조하되 포커스를 둡니다. |

## 접근성

키보드 탐색 순서:

1. "탭을 '새 페이지'로 이동하고, 엔터 키를 누르면 창이 열리고, 커서 '제목'에 위치하며, 포커스가 창 밖으로 나가지 않습니다."
2. 다음 순서대로: "필드", "페이지 만들기", "취소", 닫기.
3. 입력 필드에서 양식을 제출합니다. 하나의 오류는 해당 필드로 포커스가 되고, 두 개 이상일 경우 오류 요약으로 이동하며, 해당 필드 링크로 연결됩니다.
4. Escape 기능은 창을 닫습니다. 수정 기능은 질문을 열고, "수정 계속"에 집중합니다. 창이 닫히면, 다시 "열기" 버튼으로 전환됩니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 창 | "새로운 페이지" 대화 | `heading` |
| 닫기 버튼 | 닫아 주세요. | 페이지의 언어로 창 |
| 오류가 있는 필드 | 필수 입력값, 유효하지 않은 값: 페이지 이름 입력 | `required`, `invalid`, `error-message` |
| 저장 | 페이지 생성 중입니다. | `loading` |
| 요약 | “'주택용 펌프' 페이지가 생성되었습니다.” | `role="status"` 페이지에 있는 줄 |

## 구현 방법

:::example {id="recipes/dialog-form/do-dont" label="구현 방법" preview=sandbox}
:::

- **주요 버튼을 미리 비활성화하지 마세요.** 오류가 있어도 버튼을 누를 수 있게 하고, 누르면 원인을 알려 준 뒤 해당 필드로 이동합니다. 처음부터 버튼이 비활성화되어 있으면 사용자가 무엇을 고쳐야 하는지 알기 어렵습니다.
- **입력 양식이 있는 대화상자는 배경 클릭으로 닫지 않습니다.** 창 밖을 잘못 눌러도 입력값이 사라지지 않게 하세요.
- **오류는 해당 필드에 표시합니다.** 오류가 두 개 이상일 때만 필드 위에 요약을 추가하고 각 항목을 해당 필드에 연결합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «“폼(form)이 있는 창” 번호 ui-1ed6b6c9a040.
규칙:
1. 창 — sf-modal 초 heading-작용, initial-focus="first", close-on-overlay="false". 최대 5개의 필드를 한 열로 배치하고, 필드 위에 레이블을 추가합니다..
2. 형태 — <form slot="content" novalidate>; 지하의 주요 버튼 — sf-button native-type="submit" form="<id 형태>"; Enter 한 줄 입력 필드에서도 제출합니다.
3. 지하실: 가장 첫 번째는 "취소", 가장 마지막은 "취소" (appearance="ghost" scheme="on-surface"), 간격 gap-1/3. 별도의 기록 조작 (“상품 삭제”) – 가장 먼 곳에서.
4. 오류: invalid 및 error-message 논밭에 한 번의 실수는, 논밭에 집중하는 것; 두 번 이상 — sf-alert status="error" 필드 위에 링크를 표시하고 요약 영역으로 포커스를 이동합니다 tabindex="-1". 메인 버튼이 꺼지지 않습니다..
5. 저장: loading 주요 버튼에 적용하고 필드는 readonly, ‘취소’ disabled, sf-modal-close 서버를 기다리는 동안 취소됩니다. 거부되었습니다. — sf-alert status="error" 창에 적힌 글이 남아 있습니다..
6. 수정 사항: unsaved 대화상자에; 위에 sf-modal-close 변경 사항이 있을 때 — preventDefault() 두 번째 창 size="question": ‘저장하지 않기’ status="danger" 가장 먼저, "편집 계속" – 조용하고 집중적인 (data-sf-safe, initial-focus="safe").
7. “변경 사항이 저장되지 않은 경우, 창에 표시하지 않도록 합니다.”. -->
<sf-modal id="new-page" heading="새 페이지" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="이름" required error-message="페이지 이름을 입력하세요"></sf-input>
    <sf-input name="slug" label="주소" hint="미리보기: shop.example.ru/catalog/주소"></sf-input>
    <sf-dropdown name="parent" label="섹션" options='[{"text":"카탈로그","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="사이트 메뉴에 표시"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="페이지 만들기" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="취소" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="저장하지 않고 닫기?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">새 페이지의 이름과 주소가 사라집니다.</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="저장하지 않기" status="danger"></sf-button>
    <sf-button text="편집 계속" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena 관리자 화면 | 새로운 페이지, 새로운 카탈로그 섹션, 이름 변경 |
| SIMAI Pro | 새로운 폴더, 파일 속성 |
| 심아이(simai.io) 플랫폼 | 새로운 웹사이트, 프로젝트 참여 초대 |

## 유의 사항

이 양식은 필드들로 구성되며, "저장 없이 닫기?"라는 질문과 휴대폰에서의 레이아웃은 페이지의 규칙에 따라 진행됩니다.

## 관련 문서

- [창](/ko/smart/overlays/modal/) — 창의 모든 설정
- [설정 양식](/ko/recipes/edit/settings-form/) 5개 이상의 필드가 있는 경우
- [삭제](/ko/recipes/remove/delete/) 위험한 문제의 창
