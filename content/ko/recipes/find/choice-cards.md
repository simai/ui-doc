---
title: "카드로 옵션 선택"
description: "가격, 기간 또는 설명을 비교해야 하는 옵션을 카드로 제시합니다. 배송, 결제, 요금제와 설치 모듈에 활용할 수 있습니다."
---

# 카드로 옵션 선택

배송 방법, 결제 수단, 요금제, 사이트 템플릿, 설치할 모듈처럼 가격이나 기간, 설명이 붙는 옵션에는 카드를 사용합니다. 이름 바로 옆에 가격과 기간을 표시하고 카드 전체를 눌러 선택할 수 있게 합니다.

## 예제

펌프 상점에서 주문하기. 배송을 선택하면 아래에 총액이 계산됩니다. "주문하기"를 클릭하여 결제를 선택하지 않은 경우, 그룹에서 오류 메시지가 표시되고 포커스가 그 부분으로 이동합니다.

:::example {id="recipes/choice-cards/overview" label="배송 및 결제" preview=sandbox log="change" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 레이아웃 |
|:---|:---|
| 두 가지에서 여섯 가지 옵션까지, 각 옵션마다 설명, 가격 또는 기간이 있습니다. | 배송 또는 결제 방법에는 `layout="list"` 행을 사용합니다. 선택지를 테두리 하나로 묶고 선으로 각 행을 구분하며 라디오 버튼은 행 앞에 둡니다. |
| 두 개의 ~ 네 개의 문장을 비교하세요. | 타일 `layout="tile"`: 오른쪽 상단 모서리에 있는 그룹, 가격은 아래에 줄 아래에 있습니다 - 요금제, 모듈 |
| 선택 기준 | 이미지와 함께 `layout="picture"`: 이미지가 화면 전체를 꽉 채우고, 그 아래에 템플릿 설명 |
| 여러 가지를 선택할 수 있습니다. | `multiple`카드에 깃발 |
| 여섯 개 이상 | 처음 여섯 항목과 "모두 N 표시"는 카드 아래에 있습니다. |
| 옵션 (다양한 옵션) | 카드 내역: [라디오 버튼](/ko/smart/forms/radio/), [세그먼트 스위치](/ko/smart/actions/segmented/) 또는 [드롭다운 목록](/ko/smart/navigation/dropdown/) |

## 변형

### 타일과 그림

가격은 아래에, 선 아래에 있습니다. 웹사이트 디자인은 그림을 참고하세요.

:::example {id="recipes/choice-cards/variants" label="요금 및 템플릿" preview=sandbox log="change" log_console=true log_open=false}
:::

### 다양한 선택지

Larena 설치 모듈 옵션: 총 9가지이며, 처음 6개는 표시됩니다. 숨겨진 모듈은 항상 표시됩니다.

:::example {id="recipes/choice-cards/variants-2" label="모듈" preview=sandbox log="change" log_console=true log_open=false}
:::

## 상태

:::example {id="recipes/choice-cards/states" label="선택의 상태" preview=sandbox}
:::

## 모바일

화면 너비에 예시를 보여주세요. 줄들은 여전히 줄로 유지되고, 타일들은 서로 아래에 배치되며, 이미지 카드는 줄 형태로 표시됩니다: 이미지가 왼쪽에, 설명이 오른쪽에 위치합니다.

## 밀도

매장은 일반적인 밀도로 되어 있습니다. Larena 설치 및 관리 인터페이스는 간결하게 구성되어 있습니다: 카드 필드와 텍스트가 한 단 낮게 구성되어 있습니다.

:::example {id="recipes/choice-cards/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 그룹의 설명은 다음과 같은 선택 사항을 제시합니다: "배달", "결제", "요금".
- 제목: 2,000개 이상, 7일 보관
- 가격과 기간은 별도로, 가장: “150 RUB”, “1–2일”; 무료 – “무료”.
- 이 설명은 다음과 같은 이유를 제시합니다: "20kg 이상의 펌크에 대해 일시적으로 사용 불가".
- 오류 메시지가 “결제 방법을 선택하세요”라고 나타납니다.
- 버튼의 제목은 "모든 9개 보기"라고 표시됩니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 그룹 | [카드로 옵션 선택](/ko/smart/forms/input-choice/) | 카드 위에는 `label`를 둡니다. `layout`에 사용할 수 있는 값은 `list`, `tile`, `picture`입니다. 여러 개를 선택할 때는 `multiple`를 사용합니다. |
| 카드 | [카드로 옵션 선택](/ko/smart/forms/input-choice/) | 기록 `items`: `value`, `label`, `caption`, `price`, `term`, `badge`, `icon`, `image`, `disabled` |
| 설명과 오류 | [카드로 옵션 선택](/ko/smart/forms/input-choice/) | `hint`; `required`, `invalid` 및 `error-message` |
| 모두 보기 | [버튼](/ko/smart/actions/buttons/) | 카드 아래에 `appearance="ghost"` `scheme="on-surface"`를 둡니다. 페이지에는 처음 여섯 개와 선택한 항목을 표시합니다. |
| 어떤 선택의 여지가 없습니다. | [메시지](/ko/smart/feedback/alert/) | `status="warning"`이유와 무엇을 해야 하는가 |
| 로딩 중 | [준비](/ko/smart/feedback/skeleton/) | 행의 크기 |

## 접근성

키보드 탐색 순서:

1. 탭은 선택된 카드에 그룹으로 추가되며, 선택이 없을 경우 첫 번째 카드로 이동합니다. 사용자는 선택하고, 사용 불가능한 항목은 건너뜁니다.
2. `multiple`에서 각 카드는 독립적인 Tab 및 공백으로 표시되는 구간입니다.
3. "모든 9개를 표시하기"는 일반적인 버튼입니다. 이 버튼을 누르면 열려 있는 카드 중 첫 번째로 포커스가 이동합니다.
4. 지불 후 주문 처리: 핵심은 특정 그룹에 집중하고, 오류 메시지는 그 그룹의 설명으로 활용됩니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 그룹 | 배송, 그룹, 지불 후부터 계산 | `label`, `hint` |
| 카드 | 배달 장소, 저렴한 가격, 150₽, 1–2일, 선택 완료 | `label`, `badge`, `price`, `term` |
| 접근 불가능 | 러시아 우편, 접속 불가, 일시 접속 불가… | `disabled`, `caption` |

## 구현 방법

:::example {id="recipes/choice-cards/do-dont" label="구현 방법" preview=sandbox}
:::

- **카드 전체를 누를 수 있게 합니다.** 작은 선택 표시를 정확히 누를 필요 없이 마우스와 터치 모두 쉽게 선택할 수 있습니다.
- **선택 상태는 테두리와 옅은 배경으로 나타냅니다.** 배경색만 바꾸지 말고 선택 표시도 함께 제공합니다.
- **옵션이 여섯 개를 넘으면 접습니다.** 처음 여섯 개를 보여 주고 ‘N개 모두 보기’를 제공하면 긴 카드 목록이 양식을 가리지 않습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «"카드 기반 학습", 1화 ui-1ed6b6c9a040.
규칙:
1. 선택과 설명, 비용 또는 기간 — sf-input-choice 초 label. 배송 및 결제 관련 정보) — layout="list"; 타일(요금제, 모듈) — layout="tile"; 외관(템플릿)) — layout="picture". 바로 몇 개 — multiple.
2. 카드 – 기록 items: value, label, caption, price, term, badge, icon, image, disabled. 접근하기 어려운 설명은 이유를 [다음 내용]에 나타냅니다. caption.
3. 필수 그룹 — required; 오류 — invalid 및 error-message, 그룹에 집중.
4. 여섯 가지 이상의 옵션: 처음 여섯 개와 강조 표시된 항목을 보여주기 sf-button appearance="ghost" scheme="on-surface" ‘모두 보기 N»; 첫 번째 카드에 포커스를 적용한 후.
5. 어떤 선택의 여지가 없습니다. — sf-alert status="warning" 이유와 어떻게 해야 하는 것. 로딩 — sf-skeleton 행의 크기.
6. 옵션들은 - 카드가 아님: sf-radio, sf-segmented 또는 sf-dropdown. -->
<sf-input-choice name="delivery" label="배송" layout="list" value="pickup" hint="배송 기간은 결제일부터 계산합니다." items='[
  {"value":"courier","label":"택배 배송","caption":"원하는 시간대에 배송하며 한 시간 전에 연락드립니다","price":"350 RUB","term":"2~3일"},
  {"value":"pickup","label":"방문 수령","caption":"더 보기 2,000 개 지점, 보관 기간 7일","price":"150 RUB","term":"1~2일","badge":"할인"},
  {"value":"post","label":"러시아 우체국","caption":"다음 중량을 초과하는 펌프는 배송할 수 없습니다 20 kg","disabled":true}]'></sf-input-choice>
<sf-input-choice name="payment" label="결제" layout="list" required error-message="결제 방법을 선택하세요." items='[
  {"value":"card","label":"온라인 카드 결제","caption":"미르, Visa, Mastercard","icon":"credit_card"},
  {"value":"sbp","label":"간편 계좌이체","caption":"은행 앱의 QR-코드로 결제","icon":"qr_code_2"}]'></sf-input-choice>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena와 비트릭스 상점 | 주문 처리: 배송, 결제 |
| Larena, 설치 프로그램 | 웹사이트 템플릿, 모듈 |
| 심아이(simai.io) 플랫폼 | 요금 |

## 유의 사항

페이지는 로딩 준비를 카드 형태로 보여줍니다. 현재 필드에는 아무것도 표시되지 않습니다. 처음 6개 항목과 "모든 N 항목 표시" 기능도 페이지에서 제공합니다.

## 관련 문서

- [카드로 옵션 선택](/ko/smart/forms/input-choice/) 모든 설정
- [라디오 버튼](/ko/smart/forms/radio/) 짧은 선택, 설명 없이
- [설정 양식](/ko/recipes/edit/settings-form/) 큰 형태 내에서 선택
