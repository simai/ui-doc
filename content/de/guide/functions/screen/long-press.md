---
title: "Langes Drücken"
description: "SF.longPress erkennt langes Drücken nach 500 ms. Scrollen bricht es ab. Browser-Kontextmenü und nachfolgender Klick werden unterdrückt."
---

# Langes Drücken

`SF.longPress` erkennt, wenn ein Finger auf einem Element liegen bleibt, und ruft nach 500 ms Ihre Funktion auf. Listen, Karten und Boards des Frameworks verwenden dieselbe Erkennung. Die Regeln dafür finden Sie unter [Touchscreens](/de/guide/size-and-type/touch-screens/#langes-drücken).

## Aufruf

```js
const watch = SF.longPress.watch(card, {
  accepts: (event) => !event.target.closest('button, a, input'),
  press: () => openMenu(card),
});

card.addEventListener('click', (event) => {
  if (watch.swallowed()) return;   // Dies ist die Freigabe nach langem Drücken.
  openCard(card);
});

watch.stop();                      // Beobachtung aufheben
```

| API-Element | Wirkung |
| :--- | :--- |
| `ms` | `500` — wie viele Millisekunden die Fingerspitze gehalten werden soll. |
| `watch(target, {accepts, press, ms})` | Aktiviert `press(event)`, wenn das Hauptkontakt `ms` ms lang `target` hält und `accepts(event)` das Beginn davon erfasst (`pointerdown`). Standardmäßig nimmt `accepts` alles auf, `ms` – 500. Gibt `{swallowed(), stop()}` zurück. |
| `swallowed()` | Einmal antwortet `true` – auf den Klick, der der Browser nach einem ausgeführten Klick sendet. Ein normaler Klick auf ein Element erfolgt nicht nach einem langen Drücken. |
| `stop()` | Entfernt alle Handler. |

## Wie verhält sich

- Funktioniert nur für Touch-Abtastung mit dem Finger (`pointerType` `touch`) und ausschließlich für die Haupttouch-Abtastung; Maus- und Stiftabtastung werden nicht ausgelöst.
- Wenn der Browser ein Touch-Event als Scroll-Event interpretiert, wird das Klicken abgebrochen (`pointercancel`) und `press` wird nicht ausgelöst.
- Solange der Finger gehalten wird, erscheint das Menü des Browsers beim langen Drücken nicht.
- Das Beenden durch Drücken entscheidet `press`: Auf der Oberfläche bei Auswahl mehrerer Elemente wählt es ein Element und aktiviert den Auswahlmodus; bei keiner Auswahl öffnet es das Menü „⋯“ des Elements. Bei langem Drücken ist stets eine sichtbare Ersatzfunktion vorhanden – die Schaltfläche „Auswählen“ oder „⋯“.

## Verfügbarkeit

Kern: Sofort nach der Ausführung `core.js` ist eine Wartezeit nicht erforderlich. In den Ausgängen bis `core.runtime` 1.69.0 ist das Objekt nicht vorhanden; prüfen Sie `window.SF?.longPress`.

## Beispiel

Öffnen Sie die Seite auf dem Smartphone oder aktivieren Sie im Entwicklertools den Touch-Bildschirm-Modus und halten Sie den Finger auf der Karte: der Journal zeigt das Tippen an. Ein kurzes Tippen öffnet die Karte, ein Klick nach einem langen Tippen wird nicht erfasst.

:::example {id="guide/functions/long-press" label="Längeres Drücken auf die Karte" preview=sandbox log_console=true}
:::

## Siehe auch

- [Touchscreens](/de/guide/size-and-type/touch-screens/) – Gesten und ihre sichtbaren Ersatzfunktionen.
- [Gerät: Tastaturbelegung und Zeiger](/de/guide/functions/screen/device/) — `SF.device`.
