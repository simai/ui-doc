---
title: "브랜드 색상과 테마"
description: "사이트 소유자가 브랜드 색상과 테마를 선택하면 미리보기에 즉시 반영됩니다. 사이트에는 ‘저장’을 누른 뒤 적용됩니다."
---

# 브랜드 색상과 테마

브랜드 색상과 라이트, 다크 또는 시스템 테마를 고르면 미리보기에서 결과를 즉시 확인할 수 있습니다. ‘저장’을 누르기 전까지 방문자에게는 기존 디자인이 표시됩니다.

## 예제

Larena 관리자 화면의 디자인 설정입니다. ‘로고’를 선택하면 오른쪽 미리보기가 즉시 바뀌고 밝은 배경에는 어두운 글자가 표시됩니다. 버튼 아래에는 아직 사이트에 반영되지 않았다는 안내가 나타납니다. ‘저장’을 누르세요. 실패 상태를 확인하려면 ‘서버 오류 시뮬레이션’을 켜세요.

:::example {id="recipes/brand-theme/overview" label="웹사이트 디자인" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 웹사이트 소유자가 브랜드 색상과 테마를 지정합니다. | 이 레시피는 "디자인" 화면과 색상, 테마 및 샘플 필드가 포함된 것입니다. |
| 헤더에서 색상만 빠르게 선택할 때 | 색상 모임 `variant="theme"`: 단순히 색상만, 설명이나 주제 없음 |
| 방문자에게는 자신에게 맞는 주제와 색상을 의미합니다. | [설정 메뉴](/ko/smart/navigation/settings/) ‘색상’과 ‘색상’의 단어 |
| 레이블 또는 그래프 시리즈의 색 | 일반적인 [색깔의 들판](/ko/smart/forms/color/), 이 레시피가 아닌 |

## 상태

:::example {id="recipes/brand-theme/states" label="스타일 또는 디자인 상태" preview=sandbox}
:::

## 모바일

처음 예시를 휴대폰 너비로 엽니다. 제목과 버튼들이 열거형으로 배열되고, 예시는 그 아래에 있습니다. 휴대폰에서 색상 선택 창은 아래에서 슬라이드로 나타납니다.

## 밀도

Larena 관리자 인터페이스는 작습니다. 포털의 브랜딩 화면은 일반적인 해상도로 표시할 수 있습니다.

:::example {id="recipes/brand-theme/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- "스타일 - '브랜드 색상' 및 '웹사이트 테마'; 테마 - '밝은', '어두운', '시스템과 동일'."
- 다음 색상 이름은 다음과 같습니다: “시니 AIMAI”, “로고티프”.
- 아직 저장되지 않음: “저장되지 않은 변경 사항: 현재 웹사이트는 기존 디자인입니다.”
- 저장됨: "사이트 업데이트 완료".
- 방문자들이 보고한 내용은 “웹사이트는 이전의 색상을 보여줍니다. ‘저장’ 버튼을 다시 누르세요.”

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 브랜드 색상 | [색깔의 들판](/ko/smart/forms/color/) | `variant="brand"`; `swatches` – 제품의 색상; `target` – 샘플, 이 주제는 바로 그 샘플을 기반으로 합니다; `clearable` – SIMAI 색상 반환 |
| 사이트 테마 | [세그먼트 스위치](/ko/smart/actions/segmented/) | "밝은", "어두운", "시스템 내와 같은"; 변화는 단지 샘플 |
| 샘플 | 페이지 레이아웃 | 헤더에는 `--sf-brand`와 `--sf-on-brand`를 사용하고 표지와 버튼에는 테마 색상을 적용합니다 |
| 저장 | [버튼](/ko/smart/actions/buttons/) | 주요: “SIMAI로 되돌리기” – `appearance="ghost"` `scheme="on-surface"`; 유지 시 – `loading` |
| 기억과 결론 | `role="status"` | 버튼 위 또는 버튼 주변 |
| 오류 | [메시지](/ko/smart/feedback/alert/) | `status="error"` |

## 접근성

키보드 탐색 순서:

1. 색상 필드: 엔터 키를 누르면 색상 선택 창이 열립니다. 준비된 색상: 화살표를 사용하여 선택하고, 엔터 키를 눌러 선택하며, Esc 키를 누르면 창을 닫고 포커스를 되돌립니다.
2. 주제는 한 번의 Tab 버튼, 키는 옵션을 변경합니다.
3. “저장”, “원래 색상 복원 SIMAI”. 알림과 결과는 자동으로 표시됩니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 들판 | SIMAI의 상징적인 파란색 | `label`이름은 에서 `swatches` |
| 테마 | "사이트의 주제, 시스템에서 선택됨" | `aria-labelledby` |
| 샘플 | 샘플 웹사이트 | `aria-label` |
| 기억하다 | 저장되지 않은 변경 사항이 있습니다. | `role="status"` |

## 구현 방법

:::example {id="recipes/brand-theme/do-dont" label="구현 방법" preview=sandbox}
:::

- **미리보기에는 즉시, 사이트에는 저장 후 적용합니다.** 사용자가 여러 색상을 비교하는 동안 방문자는 이전 디자인을 봅니다.
- **관리자 화면의 색상은 유지합니다.** 선택한 테마는 미리보기에만 적용해 사용 중인 관리자 버튼의 색상이 뜻하지 않게 바뀌지 않도록 합니다.
- **브랜드 색상 위의 글자색은 코어가 결정합니다.** 밝은 배경에는 어두운 글자를, 어두운 배경에는 흰 글자를 사용합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘표지 디자인: 색상 및 주제 ui-1ed6b6c9a040.
규칙:
1. 브랜드 색상 — sf-input-color variant="brand" 초 label, swatches (제품의 색상과 이름), target="#<샘플>" 및 clearable.
2. 사이트 테마 — sf-segmented ‘라이트 / 다크 / “시스템”에 대한 설명과 함께, 클래스를 변경합니다. theme-dark / theme-light (단 하나의 예시).
3. 샘플은 즉시 변경됩니다. 웹사이트는 "저장"을 통해만 변경 가능합니다. "저장"하기 전에는 표시가 변경되지 않습니다. role="status" ‘저장하지 않은 변경 사항이 있습니다. 사이트에는 이전 디자인이 표시됩니다.».
4. 미리보기 헤더의 배경: --sf-brand 및 --sf-on-brand; 특정 색상의 텍스트는 직접 지정하지 마세요..
5. 버튼: "저장"을 먼저 (loading (저장 상태에서), “색 되돌리기” SIMAI» — appearance="ghost" scheme="on-surface"; 간격 gap-1/3.
6. 오류 — sf-alert status="error": 선택된 것은 그대로이며, 사이트는 이전과 같습니다..
7. 관리자 화면 — data-sf-density="compact"; 그녀의 색은 변하지 않습니다.. -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="브랜드 색상" name="brand" value="#0b57d0" swatches="#0b57d0|파란색 SIMAI, #e8a33d|로고" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="사이트 테마" name="theme" value="system" items='[{"value":"light","label":"라이트"},{"value":"dark","label":"다크"},{"value":"system","label":"시스템 설정 사용"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="저장"></sf-button>
    <sf-button text="색상 복원 SIMAI" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="사이트 미리보기">…</div>
</div>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena 관리자 화면 | 사이트 디자인 |
| 심아이(simai.io) 플랫폼 | 조직의 브랜딩 |

## 관련 문서

- [색깔의 들판](/ko/smart/forms/color/) – 다양한 방식 및 `brand`, `theme`
- [설정 메뉴](/ko/smart/navigation/settings/) - 방문자를위한 주제와 색상
- [설정 양식](/ko/recipes/edit/settings-form/) — 사이트의 나머지 설정
