---
title: "크기, 간격, 글자와 형태"
description: "SIMAI Framework에서 글자와 컨트롤의 크기, 간격, 줄 높이, 테두리 두께, 모서리 반경과 포커스 링을 정하는 방법을 살펴봅니다."
---

# 크기, 간격, 글자와 형태

이 장에서는 SIMAI Framework의 크기와 간격, 글자 크기와 줄 높이, 테두리 두께, 모서리 반경, 포커스 링을 다룹니다. 레이아웃과 화면 문구에 영향을 주는 쓰기 방향과 페이지 언어도 함께 살펴봅니다.

**치수는 공통 척도에서 선택합니다.** 버튼 높이와 입력 필드의 안쪽 여백은 모두 줄 높이를 기준으로 정하고, 블록의 모서리 반경은 여백 단계에 따라 정합니다. 기준값을 바꾸면 그 값에 의존하는 치수도 함께 바뀝니다. 눈대중으로 값을 정하면 어디가 어긋났는지 짚기 어려워도 화면에서 균형이 깨져 보입니다.

색상은 [토큰, 색상, 테마](/ko/guide/colour/)에서 설명합니다. `p-4`, `md:gap-2`, `text-3` 같은 클래스로 치수를 적용하는 방법은 [유틸리티와 레이아웃](/ko/guide/utilities/)을, 컴포넌트별 적용 방식은 [모든 컴포넌트의 공통 크기 단계](/ko/guide/components/settings/#모든-컴포넌트가-공유하는-크기-척도)를 참고하세요.

- [척도와 기본 단위](/ko/guide/size-and-type/scales/)
- [반응형 크기](/ko/guide/size-and-type/adaptive-sizing/)와 [세로 치수 참조표](/ko/guide/size-and-type/vertical-sizing/)
- [공통 크기 단계](/ko/guide/size-and-type/size-ladder/)
- [밀도](/ko/guide/size-and-type/density/) — 좁은 공간에 더 많은 항목 표시하기
- [간격](/ko/guide/size-and-type/spacing/)과 [간격 값 참조표](/ko/guide/size-and-type/spacing-scale/)
- [가로 간격](/ko/guide/size-and-type/horizontal-spacing/) — 아이콘과 레이블 사이, 필드 가장자리, 인접 요소와 그룹 사이의 여백
- [타이포그래피](/ko/guide/size-and-type/typography/)와 [기본 본문 스타일](/ko/guide/size-and-type/default-text/)
- [테두리, 모서리 반경과 높이](/ko/guide/size-and-type/borders-and-radii/)
- [포커스](/ko/guide/size-and-type/focus/)
- [터치스크린](/ko/guide/size-and-type/touch-screens/) — 레이아웃, 포인터 입력, 제스처, 휴대전화용 메뉴 항목과 44 px 터치 영역
- [텍스트 방향](/ko/guide/size-and-type/directions/)
- [인터페이스 언어](/ko/guide/size-and-type/language/)와 [언어 파일 표준](/ko/guide/size-and-type/language-file/) — 언어를 추가하거나 단어 하나를 바꾸는 방법
- [기하 규격과 검증](/ko/guide/size-and-type/geometry/)
- [모션](/ko/guide/size-and-type/motion/) — 전환 시간과 속도 곡선
