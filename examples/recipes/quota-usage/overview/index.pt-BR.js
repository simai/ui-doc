// A página conta a parte e as palavras; a barra compara-a com a sua
// (aviso de 80, erro de 95) e leva a cor em si. O
// O controle deslizante apenas reproduz o armazenamento enchendo.

const LIMIT = 10;
const gb = (n) => n.toLocaleString('pt-BR', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent}%, ${gb(used)} de ${LIMIT} GB`;
  const help = left > 0 ? `${gb(used)} de ${LIMIT} GB · ${gb(left)} GB livre` : 'O armazenamento está cheio. Não é possível salvar novos arquivos.';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} de ${LIMIT} GB`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
