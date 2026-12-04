// 이 페이지에는 포트가 없습니다. 메뉴는 미리 렌더링된 응답을 사용하며, 행에는 일반 링크를 표시합니다.
// 이 예제 프레임에서 링크를 눌러도 다른 페이지로 이동하지 않습니다.
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node.tagName === 'A');
  if (link?.getAttribute('href')?.startsWith('#')) event.preventDefault();
});
