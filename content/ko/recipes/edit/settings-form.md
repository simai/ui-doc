---
title: "설정 양식"
description: "사이트, 프로젝트, 프로필 설정을 섹션별 카드에 모으고 마지막 카드 아래에서 한 번에 저장합니다."
---

# 설정 양식

사이트, 프로젝트 또는 프로필 설정을 섹션별로 나눕니다. 각 섹션에는 제목이 있는 카드를 사용하고 마지막 카드 아래에 ‘저장’과 ‘취소’를 배치합니다. 오류는 해당 필드에 표시하고 저장을 완료하면 화면 모서리에서 알려 줍니다.

## 예제

제목을 입력하고 "저장"을 클릭하세요. 그러면 오류가 표시되고 커서 해당 필드로 이동합니다. 제목이 입력되면 양식은 저장되고, 모서리에 알림이 나타납니다. "취소"는 초기 값을 되돌립니다.

:::example {id="recipes/settings-form/overview" label="사이트 설정" preview=sandbox log="change" log_console=true log_open=false}
:::

## 언제 사용하나요?

- 설정 옵션이 다섯 또는 여섯 개 이상 있으며, 이러한 옵션들은 의미에 따라 여러 섹션으로 분류됩니다.
- 변경 사항은 한 번의 버튼으로 모두 적용됩니다.

한 두 가지 설정을 즉시 적용할 수 있도록, 페이지 내에서 바로 스위치 형태로 제공합니다. 설정 유형은 밀도, 열, 정렬 – [설정 메뉴](/ko/smart/navigation/settings/)에서 관리하고, 두 또는 세 필드가 있는 간편한 형태로 – 창에서 관리합니다. 관리자 인터페이스에서 사이트 설정을 관리하며, "모든 사이트" 레벨에서 가져오는 값 – 레시피 [관리자 설정 페이지](/ko/recipes/edit/admin-settings/)에서 관리합니다.

## 상태

오류 필드가 "저장" 후 나타나며, 수정해야 할 내용을 알려줍니다. 양식이 저장되는 동안 버튼이 사용 중이며, 다시 눌러야 합니다. 저장에 성공하면 짧은 확인 메시지가 표시됩니다. 저장에 실패하면 수정 사항이 양식에 남아있고, "다시 시도"라는 알림이 제공됩니다.

:::example {id="recipes/settings-form/states" label="상태" preview=sandbox}
:::

## 모바일

전화 화면에서 항목들이 한 줄씩 쌓여 있고, 필드는 전체 너비로 표시되며, 텍스트는 필드 위에 위치합니다. "저장"과 "취소" 버튼은 입력란 아래에 한 줄로 표시됩니다. 화면 예제를 전체 화면으로 열고, 전화기의 너비를 선택하세요.

:::example {id="recipes/settings-form/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 설정 – 간결한 레이아웃: `data-sf-density="compact"` 화면의 기본 부분에서 필드, 체크박스 및 버튼을 줄입니다.

:::example {id="recipes/settings-form/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 제목 및 경로 | [페이지 헤더](/ko/smart/composite/page-header/) | `heading`, 경로는 설정이 속한 레코드를 거침 |
| 섹션 | [카드](/ko/components/content/card/) | `section.sf-card` 안에 제목 `h2`를 둡니다. 카드 사이는 `gap-3`로 띄우고 내부에는 카드의 기본 안쪽 여백을 사용합니다. 양식 열의 너비는 `max-w-h0` 이하로 제한합니다. |
| 텍스트 필드 | [텍스트 상자](/ko/smart/forms/inputs/), [긴 텍스트](/ko/smart/forms/textarea/) | `label` 들판 위에서; `hint` – 설명; `required` 및 `error-message` – 필수적인 것 |
| 선택 | [라디오 버튼](/ko/smart/forms/radio/) | `fieldset` 및 `legend`; 다양한 경우 `description` |
| 켜고 끌 것 | [체크 표시](/ko/smart/forms/checkbox/) | `label` 및 `description`; '저장' 버튼 형태로 제공되며, 스위치 형태가 아닌 체크박스 형태로 제공됩니다. 체크박스는 즉시 작동합니다. |
| 일 부분 | [텍스트 상자](/ko/smart/forms/inputs/) | 도시와 인덱스를 한 줄에 입력 `flex flex-wrap gap-1`; 답변의 길이에 따라 필드 레이아웃을 설정: 인덱스 `w-e6`, 도시 `flex-auto w-f6` |
| 답변 | [버튼](/ko/smart/actions/buttons/) | “저장” - `native-type="submit"`, 사전 유형; “ 취소” - `native-type="reset"` `appearance="ghost"` `scheme="on-surface"` |
| 결과 | [알림](/ko/smart/feedback/toast/) | `status="success"`, `duration="5000"`, 컨테이너의 한쪽 구석에 `role="status"` |

## 접근성

- 각 필드는 명확한 표시를 가지고 있습니다. 힌트와 오류는 해당 필스와 함께 읽히도록 진행됩니다.
- 오류가 있는 "저장" 후, 오류가 있는 첫 번째 필드로 초점이 이동합니다.
- 라디오 버튼 그룹 “누가 웹사이트를 본다” – `fieldset` 및 `legend`.
- 저장 완료 메시지가 표시됩니다: "설정 저장 완료".
- 키보드 경로: 섹션 순서대로 → "저장" → "취소".

## 구현 방법

:::example {id="recipes/settings-form/do-dont" label="구현 방법"}
:::

- **‘취소’는 덜 강조합니다.** 빨간색은 삭제나 복구 불가능한 작업에 사용합니다. 취소는 위험한 동작이 아니므로 배경을 채우지 않습니다.
- **오류 메시지는 필드 아래에 둡니다.** 무엇을 고쳐야 하는지 알려 주세요. 양식 위에 ‘입력 오류가 있습니다’만 표시하면 사용자가 잘못된 필드를 직접 찾아야 합니다.
- **필드 위에 레이블을 둡니다.** 레이블은 항상 보여야 합니다. 필드 안에는 형식 예시만 표시하세요. 레이블을 필드 안에만 두면 사용자가 입력하는 순간 사라집니다.
- **양식에 ‘저장’ 버튼은 하나면 됩니다.** 카드마다 저장 버튼을 두면 무엇이 저장됐는지 구분하기 어렵습니다.
- **기본 테두리형 필드를 유지합니다.** 채움형은 표 위의 검색과 필터에만 사용합니다. 회색 페이지 배경에 필드를 바로 놓지 말고 먼저 섹션 카드를 배치하세요. 이유는 [형태: 배경 및 구성](/ko/guide/colour/forms/)에서 확인할 수 있습니다.

동일한 설정은 셔츠에서 카드 없이 사용됩니다. 그룹은 제목과 선을 분할하며, 레시피 [패널 안의 필터](/ko/recipes/find/filter-drawer/)과 유사합니다. 스마트폰에서는 하나의 열만 있는 양식: 도시와 인덱스가 한 줄로 합쳐지고, 버튼은 양식의 끝에 배치됩니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘설정 옵션, 호환 버전 ui-1ed6b6c9a040.
규칙:
1. 관리자 화면의 기본/핵심 코드 — data-sf-density="compact"; 제목 — sf-header-page 레코드 상세 화면을 거치는 경로.
2. 형식은 열(열거) max-w-h0; 각 부분 — section.sf-card 초 h2 class="m-0 text-1 weight-medium".
3. 각 필드가 label 논 위에서; placeholder — 단지 형식 예시; 설명 — hint. 테두리가 있는 필드(기본 스타일), appearance="filled" 받지 않습니다. 하나의 답변의 일부 (도시와 인덱스)는 한 줄에 있습니다. flex flex-wrap gap-1; 응답의 폭에 따라 필드 테두리가 결정됩니다: 인덱스 div class="w-e6", 도시에서 div class="flex-auto w-f6".
4. 필수 항목 — required 및 error-message; 오류 발생 시 페이지가 표시됩니다. invalid 그리고, 필드 내에서 집중, 그리고 형태에 대한 오류 플래그 없음..
5. 선택 — sf-radio (없음) fieldset 초 legend; 켜고 끌 수 있다. — sf-checkbox 초 label 및 description (“저장” 기능을 사용하지 않고 sf-switch: 그는 즉시 행동합니다.).
6. 마지막 섹션의 양식에 대한 일부 답변: sf-button native-type="submit" text="저장" (기본 스타일) 및 sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="취소". 번역할 내용이 없습니다. status="danger".
7. 저장됨 — sf-toast status="success" icon="check_circle" duration="5000" 컨테이너 안에 role="status" 모서리에 표시. -->
<div data-sf-density="compact">
  <sf-header-page heading="사이트 설정">
    <sf-breadcrumbs slot="path" aria-label="페이지 경로" items='[{"label":"사이트","href":"/sites/"},{"label":"노스윈드 상점","href":"/sites/s1/"},{"label":"설정"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">기본 설정</h2>
      <sf-input id="settings-name" name="name" label="사이트 이름" required error-message="이름을 입력하세요."></sf-input>
      <sf-input name="domain" label="주소" input-type="url" placeholder="https://example.ru" hint="방문자가 사이트를 여는 주소입니다"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">접근 권한</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">사이트를 볼 수 있는 사용자</legend>
        <sf-radio name="access" value="all" label="모든 방문자" checked></sf-radio>
        <sf-radio name="access" value="link" label="링크가 있는 사용자만" description="사이트가 검색 결과에 표시되지 않습니다"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="검색 엔진에 표시" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">우편 주소</h2>
      <sf-input name="street" label="도로명 및 건물 번호"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="도시"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="우편번호" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="저장"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="취소"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', '설정을 저장했습니다');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## 관련 문서

- [레코드 상세 화면](/ko/recipes/edit/record-card/) 어디서 설정이 열리는가
- [삭제](/ko/recipes/remove/delete/) - 위험한 설정: 사이트를 삭제, 데이터를 삭제
