---
title: "언어"
description: "Smart 구성 요소의 언어 파일에 레이블과 메시지를 정의하고, 페이지의 언어 우선순위와 번역 누락 시의 동작, 개수에 따른 표현을 살펴봅니다."
---

# 언어

구성 요소가 사용자에게 표시하거나 읽어 주는 문구는 구성 요소와 함께 배포하는 `lang/<언어>.json`에 저장합니다. 매니페스트에는 기술 식별자를 기록합니다.

## 언어 파일

다음은 한국어 파일의 예입니다.

```json
{
  "title": "레코드 목록",
  "settings": {
    "collection": "섹션"
  },
  "values": {
    "selected": "선택됨",
    "total": "레코드 수"
  },
  "events": {
    "open": {
      "label": "레코드 열림",
      "carries": {
        "id": "레코드 ID"
      }
    }
  },
  "actions": {
    "refresh": {
      "label": "새로 고침"
    },
    "delete": {
      "label": "레코드 삭제",
      "with": {
        "ids": "레코드 ID 목록"
      }
    }
  },
  "keys": {
    "chosen": "선택한 레코드"
  },
  "roles": {
    "search": {
      "title": "검색",
      "settings": {
        "label": "레코드 찾기"
      }
    },
    "confirm": {
      "title": "확인",
      "words": {
        "delete": {
          "other": "레코드 {n}개를 삭제할까요?"
        }
      }
    },
    "toast": {
      "words": {
        "delete-failed": "삭제하지 못했습니다"
      }
    }
  },
  "rules": {
    "r-open": "레코드 열기"
  },
  "runtime": {
    "decrement": "값 줄이기",
    "inherited": "상속됨",
    "close": "닫기",
    "total": {
      "other": "레코드 {n}개"
    }
  }
}
```

| 항목 | 용도 |
|:---|:---|
| `title` | 구성 요소 이름 |
| `settings`, `values`, `events`, `actions` | 스튜디오, 문서 및 로그에 표시할 인터페이스 레이블 |
| `keys` | `logic`이 소유한 조립 구성의 키 이름 |
| `roles` | 역할 이름과 문구. 고정 설정은 `roles.<역할>.settings.<설정>`, 규칙에서 전달한 코드의 문구는 `roles.<역할>.words.<코드>`, 고정 목록은 `roles.<역할>.items.<값>`과 `roles.<역할>.columns.<키>`에 저장합니다. |
| `rules` | 규칙의 `id`에 해당하는 이름 |
| `runtime` | 구성 요소가 페이지에서 직접 사용하는 문구 |

- 전달할 필드와 매개변수에는 공통 용어집의 용어를 지정합니다. 스튜디오는 같은 용어를 쓰는 필드로 매개변수를 채우고 자동으로 짝지었음을 표시합니다.
- 레이블이 누락되면 검사 결과에 표시됩니다.
- 스튜디오에서 입력한 역할 이름과 고정 설정의 문구는 조립 구성의 언어 파일에 있는 `roles`에, 규칙 이름은 `rules`에 기록됩니다.
- 구성 요소 고유의 동사(`"own-verb": true`)에 붙이는 레이블은 언어 파일의 `events.<이름>.label`에 둡니다.

## 구성 요소 자체의 문구

‘값 줄이기’, ‘상속됨’, ‘닫기’ 같은 문구를 `runtime`에 정의합니다.

- 빌드할 때 이 문구를 `SF.language`에 등록합니다.
- `"default-from": "runtime.decrement"`처럼 설정의 기본값으로 참조할 수 있습니다.
- `"from-page": "lang"`으로 페이지 언어를 따를 수 있습니다. 화면에 표시하는 숫자는 해당 언어의 표기법을 따르며, 폼으로 제출하는 값은 원래 형식을 유지합니다.

## 규칙에서 코드로 전달하는 문구

규칙은 하위 구성 요소에 코드와 개수를 전달합니다. 코드에 해당하는 문구는 조립 구성의 언어 파일에 있습니다. [규칙에서 코드 전달하기](/ko/guide/smart-components/rules/#규칙은-문구-대신-코드를-전달합니다)

- 역할의 `words.<코드>`에는 문구 하나 또는 개수를 나타내는 `{n}`을 포함한 복수형 객체를 지정합니다. `Intl.PluralRules`의 범주는 `zero`, `one`, `two`, `few`, `many`, `other`입니다. `other`는 필수이며 `zero` 이외의 모든 형식에는 `{n}`이 있어야 합니다.
- `code`와 `count`를 받은 하위 구성 요소는 자신이 속한 조립 구성의 `roles.<역할>.words.<코드>`에서 요소 언어와 개수에 맞는 표현을 선택합니다.
- 코드는 kebab-case 식별자입니다. 알 수 없는 코드이면 호스트의 `message`를 사용하고, 그것도 없으면 자체 문구를 사용합니다. 로그에 경고를 남깁니다.
- 규칙에 상수로 적은 코드(예: `{"value": "delete-failed"}`)는 배포하는 모든 언어 파일에 문구가 있어야 합니다(검사 12). `failed` 이벤트의 `{"from": "reason"}`이나 ‘그 외’ 분기의 `{"outcome": "reason"}`으로 읽는 코드는 호스트가 정합니다. 조립 구성에는 예상하는 사유별 문구를 정의합니다.

관리 화면 테스트에서는 규칙이 확인 창에 복수형을 갖춘 코드 세 개, 페이지 내 알림에 코드 다섯 개, 토스트 메시지에 코드 한 개를 전달했습니다.

## 고정 목록의 레이블

역할은 선택 항목, 고정 탭, 버튼 그룹의 항목 또는 표의 열을 하위 구성 요소에 제공할 수 있습니다. 규칙이 비교하고 호스트가 저장할 값은 매니페스트에 둡니다.

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

사용자가 읽는 레이블은 언어 파일에 둡니다.

```json
"roles": {
  "status": {"title": "상태", "items": {"open": "진행 중", "won": "수주", "lost": "실주"}},
  "table":  {"title": "거래 목록", "columns": {"title": "거래", "amount": "금액"}}
}
```

- 매니페스트에는 값과 기술 필드만 기록합니다. `items`와 `options`의 항목은 `value`를 사용합니다. `sf-tabs`처럼 항목에 `value`가 없으면 `id`를 사용합니다. 열은 `key`를 사용합니다. 고정 항목에 `label`, `text`, `title`, `hint`, `placeholder`, `description`으로 문구를 넣거나 항목 자체를 표시 문자열로 지정하면 검사 12에 실패합니다.
- 각 고정 항목의 레이블은 모든 배포 언어 파일의 `roles.<역할>.items.<값>` 또는 `roles.<역할>.columns.<키>`에 있어야 합니다.
- 하위 구성 요소는 항목 형식이 지정한 필드(`label` 또는 `text`)로 요소 언어에 해당하는 레이블을 받습니다.
- 키에 바인딩한 목록은 데이터입니다. 호스트가 데이터와 함께 레이블을 제공합니다.

## 언어 선택 순서

2026년 10월 26일에 정한 원칙에 따라 **페이지 일부에 지정한 언어가 페이지 전체의 언어보다 우선합니다.** 다음 순서로 적용합니다.

1. 요소 자체의 속성 또는 설정에 직접 지정한 문구
2. `<html>` 아래에서 가장 가까운 `[lang]`
3. `SF.language.use(<언어>)`로 선택한 페이지 언어(이 호출은 `<html lang>`도 설정합니다)
4. `<html lang>`
5. `en`

지역 코드가 붙으면 기본 언어로 처리합니다. 예를 들어 `ru-RU`는 `ru`가 됩니다.

```html
<html lang="ru">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- 러시아어 사용 -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- SF.language.use('ru') 호출 후에도 영어 사용 -->
    </section>
  </body>
</html>
```

## 실행 중 언어 변경

SIMAI Framework는 하나의 관찰자로 문서의 `lang` 속성을 감시합니다. 속성이 바뀌면 해당 요소 아래의 구성 요소를 다시 그립니다. `[lang]`의 변경 사항은 페이지를 새로 고치거나 `SF.language.use`를 호출하지 않아도 적용됩니다.

## 번역이 누락된 경우

실행 중 문구를 찾지 못하면 영어 문구, 구성 요소의 원본 언어 문구, 키 순으로 찾아 표시합니다. 원본 언어나 키를 쓰면 로그에 경고를 남깁니다. 키가 표시된 경우에도 해당 문구는 번역이 필요한 상태입니다.

## 개수에 따른 표현

개수를 받는 `runtime` 문구는 복수형 객체입니다. 요소 언어의 `Intl.PluralRules`가 형식을 선택합니다. 위의 한국어 예에서는 모든 개수에 `other`를 사용합니다. 다음은 러시아어 요소에서 실제로 선택되는 형식과 출력입니다.

| 개수 | 형식 | 러시아어 출력 |
|:---|:---|:---|
| 1 | `one` | 1 запись |
| 3 | `few` | 3 записи |
| 25 | `many` | 25 записей |
| 1,5 | `other` | 1,5 записи |

## 구성 요소와 함께 배포하는 파일

- 빌드는 각 구성 요소의 `lang/<언어>.json`을 배포하고 이 파일에서 세트의 문구를 등록합니다. 모든 문구에는 구성 요소별 원본이 있습니다.
- 정적 마크업은 배포 언어별로 `static/<템플릿>/<예제>.<언어>.html`에 생성됩니다.
- 빌드 시 각 언어 파일에 전체 인터페이스와 `logic` 소유 키의 레이블, 원본 언어에 정의된 모든 `runtime` 문구, 규칙이 상수로 전달하는 모든 코드의 문구, 모든 고정 목록 항목의 레이블이 있는지 검사합니다.

## 관련 문서

- [접근성](/ko/guide/smart-components/accessibility/)에서는 스크린 리더가 읽는 문구를 다룹니다.
- [창과 패널](/ko/guide/smart-components/layers/)에서는 포털로 렌더링한 레이어의 언어를 다룹니다.
- [이름과 공통 용어](/ko/guide/smart-components/names/)에서 데이터 용어집을 확인할 수 있습니다.
