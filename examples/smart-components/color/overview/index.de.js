// Zwei Farben zeigen den Unterschied zwischen Auswahl und
// Vererbung. Das erste Feld besitzt einen Wert, das
// zweite zeigt ohne eigenen Wert die geerbte Farbe.
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // Ein leerer Wert übernimmt wieder die geerbte Farbe. Nur der geerbte Wert
      // folgt dem Farbschema, auch wenn der ausdrücklich gesetzte Farbwert gerade gleich aussieht.
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: geerbt`;
    });
  }
};

initializeColourExample();
