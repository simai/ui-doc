// The panel reports the chosen tab; the page puts that tab's rows into the
// content slot. The head with the tabs stays, the rows scroll, the width holds.
const demo = document.querySelector('[data-context-menu-demo="panel"]');
const menu = demo.querySelector('sf-menu-context');
const rows = demo.querySelector('[data-panel-rows]');
const result = demo.querySelector('[data-panel-result]');

const tabs = {
  0: ['Название', 'Статус', 'Ответственный', 'Срок', 'Создано', 'Изменено', 'Теги', 'Приоритет'],
  1: ['Таблица', 'Карточки', 'Список'],
};
const labels = ['Поля', 'Вид'];

function show(index) {
  // «Поля» shows any number of fields: one checkbox per row. «Вид» is one
  // view of three: a radio group of one name, so only one is ever on. Each
  // list is one Tab stop; the arrows walk its rows, and the mark stands at
  // the row's end whatever the label's length.
  rows.replaceChildren(...tabs[index].map((text, position) => {
    const row = document.createElement('label');
    row.className = 'sf-context-menu-row';
    const mark = document.createElement(index === 1 ? 'sf-radio' : 'sf-checkbox');
    if (index === 1) {
      mark.setAttribute('name', 'context-menu-panel-view');
      mark.setAttribute('value', String(position));
    }
    if (index === 1 ? position === 0 : position < 4) mark.setAttribute('checked', '');
    const label = document.createElement('span');
    label.className = 'sf-context-menu-row-text';
    label.textContent = text;
    row.append(label, mark);
    return row;
  }));
  result.textContent = `Открыта вкладка «${labels[index]}».`;
}

menu.addEventListener('sf-menu-context-tab', (event) => show(event.detail.index));
show(0);
