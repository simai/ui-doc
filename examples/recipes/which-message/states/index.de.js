document.querySelector('#many').addEventListener('click', () => {
  ['E-Mail gesendet', 'E-Mail gesendet', 'Kontakt hinzugefügt', 'Datei hochgeladen', 'Vorlage gespeichert']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
