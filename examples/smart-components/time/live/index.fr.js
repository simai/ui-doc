// Sans now, le composant utilise l’horloge du lecteur et actualise la valeur relative chaque minute.
const time = document.querySelector('#time-live');
if (time && !time.getAttribute('datetime')) time.setAttribute('datetime', new Date().toISOString());
