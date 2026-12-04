// Um host que vive nesta página: ele entrega a lista suas letras e faz o que
// O elemento não armazena nada e não muda nada por si só.
const minute = 60 * 1000;
const day = 24 * 60 * minute;
const ago = (span) => new Date(Date.now() - span).toISOString();
let letters = [
  {id: 'prj_1', title: 'Correspondência de outono', at: ago(5 * minute), blocks: 7},
  {id: 'prj_2', title: 'Convite', at: ago(day), blocks: 4},
  {id: 'prj_3', title: 'Divulgação do webinar', at: ago(9 * day), blocks: 11},
  {id: 'prj_4', title: 'Liquidação de verão', at: ago(40 * day), blocks: 1},
];
let next = 5;

const list = document.getElementById('mail-letters-overview');
const show = () => { list.letters = letters; };
list.addEventListener('sf-mail-letters-open', (event) => list.setAttribute('current', event.detail.id));
list.addEventListener('sf-mail-letters-copy', (event) => {
  const letter = letters.find((entry) => entry.id === event.detail.id);
  letters = [{...letter, id: `prj_${next++}`, title: `${letter.title} (cópia)`, at: ago(0)}, ...letters];
  show();
});
list.addEventListener('sf-mail-letters-rename', (event) => {
  letters = letters.map((entry) => (entry.id === event.detail.id ? {...entry, title: 'Novo nome', at: ago(0)} : entry));
  show();
});
list.addEventListener('sf-mail-letters-delete', (event) => {
  letters = letters.filter((entry) => !event.detail.ids.includes(entry.id));
  show();
});
list.addEventListener('sf-mail-letters-create', () => {
  letters = [{id: `prj_${next++}`, title: 'Novo e-mail', at: ago(0), blocks: 0}, ...letters];
  show();
});
show();
