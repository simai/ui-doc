---
title: "메일 및 대화 목록"
description: "받은 메일과 대화를 날짜별로 묶고 발신자, 주제, 읽음 여부, 답변 대기 상태를 표시합니다."
---

# 메일 및 대화 목록

받은 메일과 대화를 날짜별로 묶어 누가 어떤 내용으로 연락했는지, 읽지 않았거나 답변이 필요한 항목은 무엇인지 한눈에 보여 줍니다. 하단에는 ‘더 보기’를 둡니다. 로딩 중에는 실제 행과 같은 크기의 스켈레톤으로 목록의 자리를 확보합니다.

## 예제

SIMAI 메일. 해당 줄을 누르면 메일이 오른쪽에서 열리고, 읽지 않은 편지의 개수가 해당 줄에서 사라집니다. 아래 "더 보기"를 누르면 지난주 메일이 로드됩니다. 해당 줄에서 "읽음", "아카이브", "삭제" 등의 옵션을 볼 수 있습니다.

:::example {id="recipes/mail-chat-list/overview" label="받은 편지함" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 편지, 대화, 알림 – 시간과 발신자 정보와 함께 | 이 레시피는: [목록](/ko/smart/content/list/) 날짜별 그룹으로 구성되어 있습니다. |
| 한 대화 내의 메시지 | [피드](/ko/smart/content/list-feed/)오래된 위에서, 오른쪽에서 |
| 파일 및 버전 – 사람 없이 | [목록](/ko/smart/content/list/) 꼬리표와 열쇠 그룹 |
| 표와 함께 보내는 이메일, 보고서 | 표 하단 구성은 ‘목록 하단’ 레시피를 참고하세요. |

## 상태

:::example {id="recipes/mail-chat-list/states" label="상태 목록" preview=sandbox}
:::

## 모바일

처음 예시를 휴대폰 너비로 엽니다. 목록만 남고, 편지는 자체 페이지로 열립니다. 줄은 이어지지 않아요: 긴 내용은 잘립니다. 읽지 않은 숫자는 끝에 표시됩니다.

## 밀도

컴퓨터에서 Pro 이메일 및 채팅 앱은 간결합니다: 줄이 짧고, 아바타가 작고, 글자가 작습니다. 스마트폰에서는 일반적인 밀도로 사용됩니다.

:::example {id="recipes/mail-chat-list/density" label="기본형과 컴팩트형" preview=sandbox}
:::

## 문구 작성

- 첫 번째 줄은 누가 작성했는지: 개인의 이름 또는 회사의 이름.
- 두 번째 – 주제와 편지의 시작: “12월 납품 계약 – 점심 이후에 보내겠습니다.”
- 날짜를 포함하여: “오늘”, “어제”, 그리고 날짜.
- 답변을 기다리는 짧은 문구 “기다림”.
- 비어 있음 - "수신함에 빈 메시지"; 오류 - "이메일을 불러오지 못했습니다. 이메일 서버가 응답하지 않았습니다. 이메일은 그대로 있습니다."

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 목록 | [목록](/ko/smart/content/list/) | `group-by="day"`, `sticky-headings`, `no-wrap`; `selected` – 공개 편지 |
| 아바타 | [아바타](/ko/smart/content/avatar/) | 필드 라인 `avatar`: `{text: "안"}` – 약칭, `{icon: "smart_toy"}` – 봇, `shape: "square"` – 회사 또는 뉴스레터 |
| 발신자 및 제목 | [목록](/ko/smart/content/list/) | `text` – 발신자, `supporting` – 제목 및 편지의 시작 |
| 읽지 않음 | [목록](/ko/smart/content/list/) | `count` — 줄 끝의 숫자; 답변을 기다림 — `badge` “기다림”; 고정된 — `pinned` |
| 행동 | [목록](/ko/smart/content/list/) | `actions` : “읽음”, “아카이브에”, “삭제” (`destructive`) |
| 더 보기 | [목록](/ko/smart/content/list/) | `has-more` 및 사건 `sf-list-load-more` |
| 첫 렌더링 | [목록](/ko/smart/content/list/) | `loading` — 원고 준비 |
| 대화 | [피드](/ko/smart/content/list-feed/) | 오픈 대화의 메시지 |

## 접근성

키보드 탐색 순서:

1. 목록 - 한 페이지 탐색; 위/아래 화살표 - 페이지 이동, 엔터 키 - 이메일 열기
2. Shift+F10 또는 메뉴 키는 행의 동작을 실행합니다. “⋯”은 마우스 및 터치에 적용됩니다.
3. 스크린 리더의 제목 탐색 키로 ‘오늘’, ‘어제’와 같은 날짜 제목 사이를 이동할 수 있습니다.
4. "더 보기" 버튼을 누르면, 이전 마법은 그대로 유지되고, 새로운 줄이 나타납니다.

| 요소 | 화면 낭독기로 듣는 내용 | 출처 |
|:---|:---|:---|
| 줄 | 안나 벨로바, 12월 공급 계약 - 점심 이후에 보내겠습니다, 읽지 않은 메시지 3개 | `text`, `supporting`, `count` |
| 개방적인 편지 | 현재 | `selected` |
| 로드 로딩 | 4개의 이메일이 더 도착했습니다. | 목록 |

## 구현 방법

:::example {id="recipes/mail-chat-list/do-dont" label="구현 방법" preview=sandbox}
:::

- **읽지 않은 항목은 발신자 이름을 굵게 표시합니다.** 색상에만 의존하지 마세요. 행 끝의 숫자는 새 메시지가 두 개 이상인 대화에만 표시합니다.
- **날짜별로 묶습니다.** 각 행에 날짜를 반복하는 대신 ‘오늘’, ‘어제’ 같은 그룹 제목을 사용합니다.
- **첫 화면에는 행 스켈레톤을 표시합니다.** 목록 크기에 맞는 스켈레톤을 사용하면 메일을 불러온 뒤에도 행 위치가 바뀌지 않습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «“편지 및 대화 목록”, 1권 ui-1ed6b6c9a040.
규칙:
1. 편지들과 대화 목록 — sf-list group-by="day" sticky-headings no-wrap; 한 대화의 메시지들 — sf-list-feed, 이 목록은 아닙니다..
2. 줄: text — 발신자, supporting — 주제와 이메일의 시작, date — 시간(요일별로 그룹으로 진행)), avatar — {text: 초기(들)} 또는 {icon, shape: "square"} 기업과 봇을 위한.
3. 미리 읽지 않은 발신자 이름; count — 새로 참여하는 사람이 한 명 이상 있는 대화에만 적용됩니다. 답변을 기다립니다. — badge {text: "대기 중", tone: "warning"}; 고정된 — pinned.
4. 행동 — actions: 읽음, 보관, 삭제 (destructive: true).
5. 로드 로딩 — has-more 및 sf-list-load-more; 첫 번째 장면 — loading; 텅 비어 있습니다. — empty-text; 오류 — sf-empty-state kind="error".
6. 컴퓨터에서 이메일과 채팅 — data-sf-density="compact"; 전화에는 단순히 목록만 있고, 편지는 본인의 페이지로 표시됩니다.. -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="받은 편지함" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: '안나 벨로바', supporting: '12월 공급 계약서는 점심 식사 후 보내겠습니다', avatar: {text: '안'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: '어시스턴트 Pro', supporting: '요청에 답변이 필요합니다 № 4417', avatar: {icon: 'smart_toy'}, badge: {text: '대기 중', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: '읽음', icon: 'drafts'}, {id: 'archive', text: '보관', icon: 'archive'}, {id: 'delete', text: '삭제', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* 이전 메일 더 불러오기 */ });
</script>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| SIMAI 우편 | 받는 편지, 폴더 |
| SIMAI Pro, 채팅 | 대화 목록 |
| 심아이(simai.io) 플랫폼 | 알림 |

## 관련 문서

- [목록](/ko/smart/content/list/) — 목록 설정 전부
- [피드](/ko/smart/content/list-feed/) — 채팅 내 메시지
- [아바타](/ko/smart/content/avatar/) - 이니셔티브 및 뉘앙스
