---
title: "Leseposition"
description: "SF.readingPosition hält die Leseposition in Nachrichtenverläufen und Protokollen, wenn sich Inhalte ändern, und meldet die Annäherung an den Rand."
---

# Leseposition

In einem Feed, Protokoll oder Chat können oben ältere und unten neue Einträge hinzukommen. `SF.readingPosition` hält den gerade gelesenen Abschnitt an seiner Position. Neue Einträge rollen die Ansicht nur dann weiter, wenn sie bereits am Ende stand. Nähert sich die Ansicht einem Rand, kann sie weitere Einträge nachladen. [Feed](/de/smart/content/list-feed/) und [Liste](/de/smart/content/list/) verwenden dieses Verfahren.

## Aufruf

```js
const {create, watchEdge, scrollerOf} = SF.readingPosition;

const position = create(scroller, {onStart: () => loadEarlier()});
scroller.addEventListener('scroll', () => position.check());

position.keep(() => column.prepend(earlier));   // Geschichte von oben, lesbar an der Stelle
const follow = position.atEnd();
column.append(entry);
if (follow) position.toEnd();                   // für eine neue Aufzeichnung – nur dann, wenn sie unten war
```

| API-Element | Wirkung |
| :--- | :--- |
| `create(scroller, {nearEnd, nearStart, onStart})` | Steuerung für eine einseitig bewegliche Zone. `nearEnd` – wie viele Pixel bis zum Ende noch als „unten“ gewertet werden (96), `nearStart` – bis zum Anfang (240), `onStart` – was auszuführen ist, wenn der Anfang nahe ist. |
| `watchEdge(sentinel, callback, {root, margin})` | Überwacht die Marke am Rand und löst `callback` aus, wenn sie nahe ist (`margin`, standardmäßig `200px`). Gibt eine Funktion zurück, die das Überwachen beendet. |
| `scrollerOf(node)` | Der nächste Stammknoten des Knotens mit vertikaler Scrollbar; `null` scrollt die Seite. Er wird an `root` weitergeleitet. |
| `NEAR_END`, `NEAR_START`, `EDGE_MARGIN` | Standardwerte: 96, 240 und `'200px'`. |

Bei dem Controller: `atEnd()` und `atStart()` – ist das Ende und der Anfang nahe beieinander; `keep(mutate)` – Änderung durchführen, ohne das lesbare zu verschieben; `toEnd({instant, settle, then})` – zum Ende wechseln im nächsten Frame, glatt, sofern nicht `instant` angegeben ist; `check()` – bei der Scrollung aufrufen; `hold()` und `release()` – Nachrichten über Anfang halten und freigeben; `element` – die eigene Zone, sie kann ersetzt werden.

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Spalte der Nachrichten. „Neu unten“ fügt eine Eintrag an der Ende hinzu: Wenn Sie nach oben scrollen, bleibt die Spalte an ihrem Platz. „Historie oben“ fügt Einträge an der Anfang hinzu und verschiebt das Sichtbare nicht. Scrollen Sie nach oben – der Protokoll zeigt den Aufruf `onStart` an.

:::example {id="guide/functions/reading-position" label="Leseposition" preview=sandbox log_console=true}
:::

## Sonderfälle

- Eine noch nicht gezeichnete Spalte wird am Ende angeordnet.
- `toEnd` erfolgt glatt, wenn die Bewegungsreduktion des Benutzers deaktiviert ist (`prefers-reduced-motion: reduce`); der Übergang ist dann sofort.
- `toEnd({settle: true})` nach der Austausch der Spalte hält `onStart` an dem Frame: die Spalte, die kurzzeitig am Anfang ist, fordert keine frühe Geschichte.
- `check()` fragt `onStart` bei jedem Aufruf am Anfang. Ist der Antrag bereits abgeschlossen? Das bestimmt der aufrufende Code.
- Ohne `IntersectionObserver` `watchEdge` tut nichts: lassen Sie die Schaltfläche „Noch mehr anzeigen“ erhalten.

## Siehe auch

- [Bänder](/de/smart/content/list-feed/) – fertiges Bänder mit automatischer Einlagerung.
- [Liste](/de/smart/content/list/) – Liste, die den Platz bei der Aktualisierung speichert.
