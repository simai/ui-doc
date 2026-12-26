---
title: "Betriebsbereitschaft des Loaders"
description: "SF.ready signalisiert den Start des Loaders. Sie können eine Funktion ausführen, sobald Loader und Dokument bereit sind."
---

# Betriebsbereitschaft des Loaders

`SF.ready` signalisiert, dass der Loader gestartet ist und seine Funktionen wie `SF.Loader`, `SF.create`, `SF.whenDefined` und `SF.loadSmartBase` bereitstehen. Sie können das Promise abwarten oder einen Callback übergeben. Das funktioniert unabhängig davon, ob der Loader vor oder nach Ihrem Skript startet.

## Aufruf

```js
const SF = await window.SF.ready;      // window.SF mit aktiviertem Loader
window.SF.ready((SF) => { /* … */ });  // Funktion aufrufen, sobald alles bereit ist
```

| Aufrufvariante | Wirkung |
| :--- | :--- |
| `await SF.ready`, `SF.ready.then(fn)` | Das Promise wird mit `window.SF` erfüllt, sobald der Loader `sf-loader-init` ausgelöst hat. Es wird nie abgelehnt. |
| `SF.ready(fn)` | Ruft `fn(window.SF)` genau einmal auf, wenn der Loader gestartet ist und der Browser das Dokument eingelesen hat. Sind beide Bedingungen bereits erfüllt, erfolgt der Aufruf sofort und synchron. |
| `window.SF_ON_READY.push(fn)` | Für Skripte, die vor `core.js` eingebunden sind: Der Callback wartet in einer Warteschlange und wird zum selben Zeitpunkt wie `SF.ready` ausgeführt. |

## Verfügbarkeit

`SF.ready` ist Teil des Kerns und steht in `window.SF` unmittelbar nach der Ausführung von `core.js` bereit, noch vor dem nächsten Skript der Seite. Pro Seite gibt es nur eine Instanz. Ein zweites `core.js` oder ein Komponentenpaket ersetzt sie nicht.

## Beispiel

Das Beispiel wartet beim Laden und erneut beim Klick auf die Schaltfläche. Beim zweiten Mal ist der Loader bereits gestartet, sodass die Antwort sofort vorliegt.

:::example {id="guide/functions/ready" label="Betriebsbereitschaft des Loaders" preview=sandbox log_console=true}
:::

Ein Skript, das vor `core.js` eingebunden ist, kann den Callback in die Warteschlange stellen:

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## Sonderfälle

- Wird ein Listener für `sf-loader-init` erst nach dem Ereignis registriert, wird er nie aufgerufen. Warten Sie stattdessen auf `SF.ready`. Das funktioniert auch dann, wenn der Loader bereits gestartet ist.
- `SF.ready` wartet weder auf einzelne Komponenten noch auf die Smart-Basis. Für Komponenten siehe [Auf ein Element warten](/de/guide/functions/loading/when-defined/), für die Basis siehe [`SF.loadSmartBase()`](/de/guide/functions/loading/smart-base/).

## Siehe auch

- [So funktioniert der Loader](/de/guide/connection/loader/#ereignisse-des-loaders) – Ereignisse des Loaders und Verfügbarkeit der API.
- [Bei Bedarf laden](/de/guide/functions/loading/loader/) – Funktionen von `SF.Loader`.
