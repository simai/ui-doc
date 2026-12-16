// このページにはポートはありません。このメニューは印刷された回答を表示し、ページ内の行は単純なリンクです。この例では、リンクはページ内に留まります。
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node.tagName === 'A');
  if (link?.getAttribute('href')?.startsWith('#')) event.preventDefault();
});
