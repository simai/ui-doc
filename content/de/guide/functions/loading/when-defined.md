---
title: "Auf ein Element warten"
description: "Auf die Registrierung eines benutzerdefinierten Elements warten, bevor sein öffentliches API verwendet wird."
---

# Auf ein Element warten

Der Loader lädt den Code eines Smart-Elements, nachdem es im Markup erscheint. Mit `SF.whenDefined` warten Sie, bis die Definition vorliegt und die Eigenschaften und Methoden des Elements verfügbar sind. Die Funktion akzeptiert Framework-Kurznamen und vollständige Elementnamen aus Paketen. Sie kann mehrere Tags zugleich abwarten.

## Aufruf

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| Argument | Zulässige Werte |
| :--- | :--- |
| Tags | Zeile, Array von Zeilen oder mehrere Zeilen hintereinander. Die kurze Bezeichnung (`input-date`) bezeichnet den Framework-Element (`sf-input-date`); der vollständige Name des Element-Pakets (`shop-catalog`) bleibt bestehen, wenn das Regel-Paket es benennt. |

Die Promise wird mit einem Array vollständiger Tag-Namen in der gleichen Reihenfolge ausgeführt – auch für einen einzigen Tag. Ohne Argumente erfolgt dies sofort mit einem leeren Array.

## Verfügbarkeit

Loader: nach dem Ereignis `sf-loader-init`, gemeinsam mit `SF.Loader`. Warten Sie darauf, bis er nach [`await SF.ready`](/de/guide/functions/loading/ready/) eintritt.

## Beispiel

Die Kennzahlenkarte befindet sich in der Ausrichtung: die Versprechen werden erfüllt, sobald der Loader sie geladen hat, und das Beispiel liest den Wert des Elements. Die zweite Schaltfläche wartet auf einen Tag, der auf der Seite nicht existiert: nach drei Sekunden zeigt der Protokoll, dass die Antwort immer noch fehlt.

:::example {id="guide/functions/when-defined" label="Auf ein Element warten" preview=sandbox log_console=true}
:::

## Sonderfälle

- `SF.whenDefined` lädt nichts. Eine Versprechung für einen Tag, der in der Markierung nicht vorkommt und der von niemandem geladen wurde, wird niemals erfüllt. Für diesen Element verwenden Sie entweder [`SF.Loader.ensure()`](/de/guide/functions/loading/loader/) oder [`SF.createAsync()`](/de/guide/functions/loading/create/).
- Gefixt – noch nicht gezeichnet. Um Abmessungen oder Inhalt zu lesen, warten Sie nach der Festlegung auf `await element.whenRendered()` (siehe [Warten auf Bereitschaft](/de/guide/smart-components/page/#betriebsbereitschaft-abwarten)).
- Der Paket-Tag, dessen Regeln noch nicht eingetroffen sind, wird unter beiden Namen (`shop-catalog` und `sf-shop-catalog`) erwartet: Der erste definierte wird ausgeführt.
- Der Projekt-Tag ohne Paketregel (`project-greeting`) wartet über `customElements.whenDefined('project-greeting')`: `SF.whenDefined` wird den Namen ohne Regel als Framework-Name lesen.

## Siehe auch

- [Wie funktioniert der Loader](/de/guide/connection/loader/#ereignisse-des-loaders) – wann erscheint ein bestimmtes Namen.
- [Seite](/de/guide/smart-components/page/) – Eigenschaften, Methoden und Ereignisse des smarten Elements.
