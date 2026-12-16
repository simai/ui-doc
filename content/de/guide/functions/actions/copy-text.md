---
title: "Text kopieren"
description: "SF.copyText schreibt Text in die Zwischenablage. Falls der Browser die Clipboard API sperrt, wird ein Ersatzverfahren verwendet."
---

# Text kopieren

`SF.copyText` kopiert Text wie einen Schlüssel, einen Link oder eine Bestellnummer in die Zwischenablage. Steht die moderne Browser-API wegen eines unsicheren Kontexts, eines eingebetteten Frames oder einer Berechtigungsrichtlinie nicht zur Verfügung, versucht die Funktion eine alternative Methode. Das Ergebnis nennt die verwendete Methode oder den Grund für das Scheitern. Die [Kopierschaltfläche](/de/smart/actions/copy-button/) und die Klasse [Kopieren](/de/components/actions/clipboard/) verwenden dieselbe Funktion.

## Aufruf

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' oder 'legacy'
} catch (error) {
  // Markieren Sie den Text und geben Sie bitte die Anweisung, darauf zu klicken. Ctrl+C
}
```

| Parameter | Wirkung |
| :--- | :--- |
| `text` | Text für den Zwischenspeicher. |
| `{document}` | Dokument, aus dem kopiert wird; für den Element in einem anderen Fenster – `element.ownerDocument`. |

Die Versprechen werden mit dem Wert `'native'` (Clipboard-API) oder `'legacy'` (kopieren über ein verstecktes Feld, das sofort entfernt wird) ausgeführt.

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Die Schaltfläche kopiert die Rechnungsnummer. Im Protokoll ist der Art, wie sie kopiert wurde; fügen Sie sie unten ein, um sie zu überprüfen.

:::example {id="guide/functions/copy-text" label="Text kopieren" preview=sandbox log_console=true}
:::

## Sonderfälle

- Die Versicherung wird aufgrund des Fehlers mit der Meldung `copy_unsupported` abgelehnt, falls keiner der Methoden funktioniert, oder aufgrund des Browser-Fehlers (`NotAllowedError`, `SecurityError`), falls der Browser das Kopieren verboten hat. Andernfalls markieren Sie den Text und weisen dem Benutzer darauf hin, Strg+C zu drücken – genau das macht die Kopiervorlage.
- Der Browser erlaubt das Kopieren im Antwort auf eine Aktion des Benutzers: Rufen Sie die Funktion aus dem Mausklick-Handler auf.
- `SF.Clipboard` mit Großbuchstaben – Skript des Komponentenklassen, nicht diese Funktion.

## Rückmeldung für eine eigene Schaltfläche

`SF.copyFeedback` — der gleiche Rückruf wie bei der Kopiervorlage für das eigene Steuerelement: Er kopiert, behält den Zustand und gibt die Wörter zurück und zeichnet sie an das jeweilige Element. Eine normale Schaltfläche benötigt ihn nicht – ausreichend ist der Attributwert `data-sf-copy` oder `data-sf-copy-target` (vgl. [Kopier-Schaltfläche](/de/smart/actions/copy-button/#bestehende-schaltfläche-erweitern)).

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending, success, error, dann erneut idle nach zwei Sekunden
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} oder {outcome: 'refused', reason}
});
```

`run()` bei einem Browserausfall identifiziert der Browser selbst die Quelle, während die Nachricht „Ausgewählt – drücken Sie Ctrl+C“ (⌘C auf Mac) in `onPhase` gelangt. Während des Kopiervorgangs antwortet ein erneuter `run()` mit `{outcome: 'refused', reason: 'busy'}`.

## Siehe auch

- [Kopierungs-Knopf](/de/smart/actions/copy-button/) – fertige Schaltfläche mit dem Hinweis „Kopiert“.
- [Code-Auskopieren in den Text](/de/guide/functions/actions/code-copy/) – Code im Absatz durch Klick.
