// 모의 요청이 1.5초 뒤 응답할 때까지 스켈레톤이 카드의 자리를 확보합니다.
const api = {getAuthor: () => new Promise((resolve) => setTimeout(() => resolve({name: '김민지', role: '양식 섹션 편집자', articles: 12}), 1500))};

const renderAuthor = (author) => {
  const card = document.createElement('div');
  card.className = 'flex gap-3 items-cross-center';
  card.innerHTML = '<sf-avatar size="1"></sf-avatar><div class="flex flex-col"><strong></strong><span class="color-on-surface-variant"></span><span class="text-1/2 color-on-surface-variant"></span></div>';
  card.querySelector('sf-avatar').setAttribute('text', author.name.split(' ').map((part) => part[0]).join(''));
  card.querySelector('strong').textContent = author.name;
  card.querySelector('span').textContent = author.role;
  card.querySelectorAll('span')[1].textContent = `글 수: ${author.articles}`;
  return card;
};

const region = document.querySelector('#skeleton-replace-author');
const placeholder = [...region.children].map((node) => node.cloneNode(true));

const load = async () => {
  region.replaceChildren(...placeholder.map((node) => node.cloneNode(true)));
  region.setAttribute('aria-busy', 'true');
  const author = await api.getAuthor();
  region.replaceChildren(renderAuthor(author));
  region.removeAttribute('aria-busy');
};

document.querySelector('#skeleton-replace-again').addEventListener('click', load);
load();
