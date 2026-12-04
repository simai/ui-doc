---
title: "Gerät, Layout und Zeigertyp"
description: "SF.device liefert das Layout phone oder desktop anhand des Platzes für die Komponente und unterscheidet zwischen grobem und präzisem Zeiger. Einträge lassen sich mit devices filtern."
---

# Gerät, Layout und Zeigertyp

`SF.device` beantwortet zwei unterschiedliche Fragen aus dem Kapitel [Touchscreens](/de/guide/size-and-type/touch-screens/): Welches **Layout** verwendet die Komponente (`phone` oder `desktop`)? Welchen **Zeigertyp** hat die Seite (`coarse` für grobe Eingaben wie Berührung oder `fine` für präzise Eingaben)? Mit demselben Objekt filtert die Komponente Einträge, die mit `devices` gekennzeichnet sind.

## Aufruf

```js
SF.device.layoutOf(element);          // 'phone' bereits 600 px Stellen des Elements, sonst 'desktop'
SF.device.pointer();                  // 'coarse' oder 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // Punkte, die auf dem Telefon angezeigt werden
SF.device.markDevices(items, {nowrap: ['desktop']});       // eigene Markierungen des Komponenten
```

| API-Element | Wirkung |
| :--- | :--- |
| `PHONE_BELOW` | `600`: bereits dieser Breite (px) zeichnet der Komponente die Layout-Struktur `phone`. |
| `LAYOUTS` | `['phone', 'desktop']` — Tastaturkombinationen. |
| `COARSE_QUERY` | Medienanfrage des groben Zeigers: `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | Ausrichtung: für den Element: nach der Breite seines Platzes, für die Zahl: nach dieser Breite, das Wort `phone` oder `desktop` wird wie gewünscht zurückgegeben. |
| `layoutOfWidth(width)` | Ausdehnung; `0` und keine Ausdehnung (Element ist noch nicht ausgelegt) — `desktop`. |
| `layoutPlace(element)` | Position des Elements: es selbst oder der nähere Vorfahre mit `container-type` (einschließlich über den tiefen Wurzel), andernfalls `null` – Seite. |
| `watchLayout(element, callback)` | Aktiviert `callback(layout)`, wenn die Tastaturvorlage geändert wird (nicht sofort). Gibt die Funktion `stop()` zurück. |
| `pointer()` | `'coarse'`, wenn `COARSE_QUERY` ausgeführt wird, sonst `'fine'`. |
| `watchPointer(callback)` | Aktiviert `callback(pointer)` bei Änderung des Mauszeigers. Gibt `stop()` zurück. |
| `devicesOf(item)` | Ausrichtungen, zu denen ein Punkt (`devices` – Array oder Zeichenkette durch Leerzeichen getrennt; unbekannte Wörter werden verworfen) oder `null` – der Punkt ist überall sichtbar. |
| `inLayout(item, layout)` | Ist der Punkt in dieser Ansicht sichtbar? |
| `itemsInLayout(items, layout, {options})` | Die Felder, die in der Ausrichtung sichtbar sind; eingebettete `items` werden ebenso ausgewählt, und mit `options: true` – sowie `options`. Die ursprünglichen Felder bleiben unverändert. |
| `markDevices(items, marks)` | Setzt Markierungen für den Komponenten `{id: ['desktop']}` (Objekt oder `Map`) an Punkte ohne eigenen `devices`, auch die eingebetteten. Die Markierung des Autors ist stärker. Gibt neue Punkte zurück. |

## Verfügbarkeit

Kern: Sofort nach der Ausführung `core.js` ist eine Wartezeit nicht erforderlich. In Ausgaben bis `core.runtime` 1.69.0 existiert das Objekt nicht; der Code, der sowohl mit der alten Ausgabe als auch mit der neuen arbeiten muss, prüft `window.SF?.device`.

## Beispiel

Wählen Sie mit den Schaltflächen eine Containerbreite von 320, 480 oder 720 Pixeln. Erreicht der Container tatsächlich 600 Pixel, wechselt das Layout von `phone` zu `desktop`. Auf einem Touchgerät ohne Maus zeigt die Zeigeranzeige `coarse` an.

:::example {id="guide/functions/device" label="Layout und Zeiger" preview=sandbox log_console=true}
:::

## Sonderfälle

- Die Ausrichtung wird an der Stelle des Bauteils bestimmt: Bauteil in der breiten Seitenkolonne einer breiten Seite zeichnet die Ausrichtung `phone`.
- Der Host, der seine Tastaturvorlage kennt, übermittelt sie mündlich; dies tut der Attribut `device` bei [Einstellungen](/de/smart/navigation/settings/#mobilgeräte-und-desktop).
- Der Modul speichert kein Zustand: die Kopie in der Kompositionsammlung verhält sich wie das Kern.

## Siehe auch

- [Touchscreens](/de/guide/size-and-type/touch-screens/) – Regeln, die hinter diesen Wörtern stehen.
- [Längeres Drücken](/de/guide/functions/screen/long-press/) – `SF.longPress`.
- [Prüfpunkte](/de/guide/functions/screen/breakpoints/) – Schritte der Fensternbreite für das Skript.
