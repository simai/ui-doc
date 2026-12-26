// Agora: os valores dos elementos vêm do relógio do leitor e se redesenham novamente a cada minuto enquanto o momento for relativo.
const time = document.querySelector('#time-live');
if (time && !time.getAttribute('datetime')) time.setAttribute('datetime', new Date().toISOString());
