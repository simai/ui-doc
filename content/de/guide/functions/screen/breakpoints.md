---
title: "Haltepunkte"
description: "Mit SF.breakpoints greifen Skripte auf die Breakpoints des SIMAI Framework zu, erhalten die passende MediaQueryList und prüfen die Breite des Ansichtsfensters."
---

# Haltepunkte

Die Framework-Stile verwenden die Breakpoints `sm`, `md`, `lg`, `xl` und `xxl`. Mit `SF.breakpoints` stehen dieselben Schwellenwerte in JavaScript zur Verfügung. So kommen Skript und Stylesheet auch genau an einer Größengrenze zur gleichen Entscheidung.

## Aufruf

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // Ist die Seite derzeit breit?
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| API-Element | Wirkung |
| :--- | :--- |
| `ladder` | Skalenschritte in rem, wie sie in Styles geschrieben werden. |
| `query(name, {below})` | Medienanfrage für den Schritt: ab dieser Breite und darüber, ab `below: true` – genau dieser Breite, wie `breakpoint-max` in den Styles. |
| `media(name, {below, view})` | `MediaQueryList` des gleichen Anfrages: darauf werden signiert, um eine Änderung der Breite zu erkennen. `view` – das Fenster, nach dem gemessen wird (Standardmäßig das aktuelle). |
| `matches(name, {below})` | `true`, falls die Seite derzeit diese Breite hat. |

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Der Beispiel zeigt, welche Schritte derzeit ausgeführt werden, und aktualisiert sich bei Änderung der Breite. Öffnen Sie das Beispiel im Vollbildmodus und wechseln Sie die Breite eines Telefons, Tablets oder eines Computers: Der Protokoll wird jede Änderung aufzeichnen.

:::example {id="guide/functions/breakpoints" label="Haltepunkte" preview=sandbox log_console=true}
:::

## Sonderfälle

- Unbekannte Schrittname liefert `null` bei `query` und `media` und `false` bei `matches`: Anfrage, die immer ausgeführt wird, existiert nicht.
- Die Breite wird nach dem Dokumentfenster berechnet: im Beispiel nach der Breite der Rahmenlinie.

## Siehe auch

- [Anpassbare Größen](/de/guide/size-and-type/adaptive-sizing/) – wie Styles sich mit der Breite ändern.
- [Nutztools und Tastaturbelegungen](/de/guide/utilities/) – Präfixe von Schritten in Klassen.
