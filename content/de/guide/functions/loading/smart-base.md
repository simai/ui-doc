---
title: "Gemeinsame Basis für Smart-Komponenten laden"
description: "SF.loadSmartBase und SF.smartBaseReady laden die gemeinsame Basis auf einer Seite, die noch keine Smart-Elemente enthält."
---

# Gemeinsame Basis für Smart-Komponenten laden

Alle Smart-Komponenten einer Seite verwenden dieselbe Basis für die Basisklasse, die Vorlagen und die Seitensprache. Normalerweise löst das erste Smart-Element den Ladevorgang aus. Benötigen Sie die Basis früher, etwa für eine eigene Komponente, können Sie sie mit `SF.loadSmartBase()` laden. `SF.smartBaseReady` meldet ihre Verfügbarkeit unabhängig davon, wer sie angefordert hat.

## Aufruf

```js
const smart = await SF.loadSmartBase();   // das gleiche, wie SF.smart
const same = await SF.smartBaseReady;      // Grundlage, wie sie auch kommen mag
```

| Name | Wirkung |
| :--- | :--- |
| `SF.loadSmartBase()` | Lädt die Basis, falls sie noch nicht vorhanden ist, und wird mit `SF.smart` ausgeführt. Ein erneuter Aufruf löscht die Basis nicht erneut. |
| `SF.smartBaseReady` | Versprechen der Basis: Ausgeführt bei `SF.smart`, wenn das Basis-Element vom Smart-Element oder `SF.loadSmartBase()` übermittelt wurde. Das selbst lädt nichts. |

## Verfügbarkeit

Loader: Beide Funktionen erscheinen nach dem Ereignis `sf-loader-init`, die eigentliche Basis nach dem Aufruf. Warten Sie den Loader über [`await SF.ready`](/de/guide/functions/loading/ready/).

## Beispiel

Die Schaltfläche lädt die Basis und zeigt an, dass sie vorhanden ist. Beide Aufrufe werden mit demselben Objekt `SF.smart` ausgeführt.

:::example {id="guide/functions/smart-base" label="Laden der Basis" preview=sandbox log_console=true}
:::

## Sonderfälle

- Auf der Seite ohne Smart-Elemente lädt die Basis nicht: Ohne Aufruf von `SF.loadSmartBase()` wartet das Promise `SF.smartBaseReady`.
- Wenn die Basis nicht geladen wird, wird `SF.loadSmartBase()` nicht abgelehnt: Es wird mit `null` ausgeführt, und in der Konsole erscheint eine Warnung `smart base load failed`. Prüfen Sie das Ergebnis vor `extends`.
- Sobald die Basis eingetroffen ist, tritt auf `window` das Ereignis `sf-smart-base-ready` auf – einmal pro Seite. Die Versprechen sind zuverlässiger: Sie werden auch dann ausgeführt, wenn ein später eingeführter Skript die Anfrage stellt.

## Siehe auch

- [Smart-Komponente](/de/guide/functions/loading/smart/) – was in `SF.smart` und wie man eine Komponente schreibt.
- [Laden und allgemeine Umgebung](/de/guide/smart-components/runtime/) – als Grundlage teilt sich zwischen den Seitenkomponenten.
