// No ahora: el elemento cuenta desde el reloj del lector y se dibuja de nuevo cada minuto mientras el momento es relativo.
const time = document.querySelector('#time-live');
if (time && !time.getAttribute('datetime')) time.setAttribute('datetime', new Date().toISOString());
