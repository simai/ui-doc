---
title: "알림과 상태"
description: "메시지, 상태, 진행률, 대기, 도움말 및 빈 화면에 알맞은 컴포넌트를 선택합니다."
profile: reference
---

# 알림과 상태

이 컴포넌트들은 방금 일어난 일이나 현재 진행 중인 일을 알립니다. 메시지의 내용과 필요한 주목도에 따라 선택하세요.

| 작업 | 사용할 컴포넌트 |
|:---|:---|
| 페이지 본문 안의 메시지 | [알림](/ko/smart/feedback/alert/) |
| 페이지 전체에 적용되는 중요한 메시지 | [알림 배너](/ko/smart/feedback/alert-bar/) |
| 사용자가 조치해야 할 문제 목록 | [주의가 필요한 항목](/ko/smart/feedback/list-attention/) |
| 짧게 나타난 뒤 사라지는 액션 결과 | [토스트 메시지](/ko/smart/feedback/toast/) |
| 항목 옆의 상태 또는 개수 | [배지](/ko/smart/feedback/badges/) |
| 전체 중 완료 비율을 알 수 있는 작업 | [진행 막대](/ko/smart/feedback/progress-bar/), [진행 링](/ko/smart/feedback/progress-ring/), [단계형 진행 표시](/ko/smart/feedback/progress-scale/) |
| 여러 단계로 진행되는 장기 작업 | [실행 진행 상황](/ko/smart/feedback/progress-run/) |
| 데이터 대기 | [스켈레톤](/ko/smart/feedback/skeleton/), 콘텐츠 형태를 표시하지 않을 때는 [스피너](/ko/smart/feedback/spinner/) |
| 요소에 대한 짧은 설명 | [도구 설명](/ko/smart/feedback/tooltip/), 물음표 아이콘은 [물음표 도움말](/ko/smart/feedback/help-mark/) |
| 빈 목록 또는 화면 | [빈 상태](/ko/smart/feedback/empty-state/) |

## 이 섹션의 모든 컴포넌트

- [알림](/ko/smart/feedback/alert/) — 본문 흐름 안에 지속적으로 표시하는 메시지입니다. 상태, 텍스트, 최대 두 개의 액션 및 닫기를 제공합니다.
- [알림 배너](/ko/smart/feedback/alert-bar/) — 오류, 경고, 안내 등 즉시 확인할 상태를 페이지 헤더 위에 전체 너비로 표시합니다.
- [주의가 필요한 항목](/ko/smart/feedback/list-attention/) — 사람이 처리해야 하는 문제를 심각한 순서대로 나열하고 항목마다 액션 하나를 제공합니다.
- [토스트 메시지](/ko/smart/feedback/toast/) — 작업을 방해하지 않고 인터페이스 위에 액션 결과를 잠깐 표시합니다.
- [배지](/ko/smart/feedback/badges/) — 항목 옆에 상태, 분류, 버전, 개수 등 클릭하지 않는 짧은 표시를 붙입니다.
- [진행 막대](/ko/smart/feedback/progress-bar/) — 0~100%의 알려진 진행률을 연속된 막대로 표시합니다.
- [진행 링](/ko/smart/feedback/progress-ring/) — 패널, 행 또는 아바타 주위에서 컨트롤 크기의 링으로 완료 비율을 표시합니다.
- [단계형 진행 표시](/ko/smart/feedback/progress-scale/) — 알려진 진행률을 눈금으로 표시합니다. 백분율에는 10칸, 수준에는 2~10칸을 사용합니다.
- [실행 진행 상황](/ko/smart/feedback/progress-run/) — 장기 작업의 단계별 상태, 소요 시간, 출력과 결과를 보여 주고 취소 및 재시도를 지원합니다.
- [스켈레톤](/ko/smart/feedback/skeleton/) — 데이터를 받기 전까지 최종 콘텐츠와 같은 형태로 자리를 확보합니다.
- [스피너](/ko/smart/feedback/spinner/) — 회전하는 호와 레이블로 소요 시간을 알 수 없는 대기를 표시합니다.
- [도구 설명](/ko/smart/feedback/tooltip/) — 자체적으로 표시 시점을 제어하는 컴포넌트에 텍스트, 설명 및 화살표가 있는 짧은 도움말 표면을 제공합니다.
- [물음표 도움말](/ko/smart/feedback/help-mark/) — 레이블 옆의 물음표를 누르면 짧은 설명이 열립니다. 터치 화면에서도 작동하며 링크를 포함할 수 있습니다.
- [빈 상태](/ko/smart/feedback/empty-state/) — 목록, 패널 또는 페이지에 표시할 것이 없는 이유를 알려 줍니다. 데이터 없음, 검색 결과 없음, 접근 불가, 오류를 구분합니다.
