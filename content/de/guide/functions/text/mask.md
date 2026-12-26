---
title: "Eingabemaske"
description: "SF.Mask versieht Felder für Telefonnummern, Codes und Zahlen mit einer Eingabemaske. Werte können auch ohne Eingabefeld formatiert werden."
---

# Eingabemaske

Eingabemasken formatieren Telefonnummern, gliedern Codes und setzen Trennzeichen in Geldbeträgen schon während der Eingabe. Eingabefelder des Frameworks lesen ihre Maske aus `data-mask-pattern`. Mit `SF.Mask` wendet ein Skript die Maske auf ein eigenes oder später erzeugtes Feld an oder formatiert einen Wert ohne Eingabefeld.

## Aufruf

```js
const phone = await SF.Mask.create(input, {mask: '+{49} 000 00000000', lazy: false});
phone.unmaskedValue;   // '715112345678'
phone.destroy();

await SF.Mask.pipe('15112345678', '+{49} 000 00000000');       // '+49 151 12345678'
await SF.Mask.pipe(1234.5, {mask: Number, thousandsSeparator: ' ', scale: 2, padFractionalZeros: true}); // '1 234,50'
```

| API-Element | Wirkung |
| :--- | :--- |
| `create(target, options)` | Wendet die Maske auf das Feld an. Übergeben Sie ein Element oder einen Selektor. Das Promise liefert die Maskeninstanz oder `null`, falls das Feld oder die Einstellungen fehlen. |
| `pipe(value, mask)` | Liefert ein Promise mit dem formatierten Text, ohne ein Feld zu benötigen. `mask` ist eine Maskenvorlage als Zeichenfolge oder ein Einstellungsobjekt. |
| `destroy(instance)` | Entfernt die Maske, entsprechend `instance.destroy()`. |
| `load()` | Liefert ein Promise für die Funktion, die eine Maske erzeugt. `create` ruft sie selbst auf. |

In der Vorlage steht `0` für eine Ziffer, `a` für einen Buchstaben und `*` für ein beliebiges Zeichen. `{…}` kennzeichnet einen festen Bestandteil, der auch im Wert enthalten ist (zum Beispiel `+{49}`). Nach `\` wird das nächste Zeichen wörtlich behandelt. Andere feste Zeichen erscheinen nur in der Anzeige.

| Konfiguration | Wirkung |
| :--- | :--- |
| `mask` | Zeichenfolge mit der Vorlage, `Number` für Zahlen, ein regulärer Ausdruck oder eine Funktion |
| `lazy` | Mit `false` erscheint die gesamte Vorlage einschließlich der Platzhalter sofort. Standardmäßig werden die Positionen erst während der Eingabe angezeigt. |
| `placeholderChar` | Zeichen für leere Stelle, Standardwert `_`. |
| `radix`, `thousandsSeparator`, `scale`, `padFractionalZeros`, `min`, `max`, `signed` | Für die Zahl: Dezimalzeichen (Standard: Komma), Trennzeichen für Stellen, Nachkommastellen (Standard: 2), Nullen hinzufügen, Grenzen definieren, Minuszeichen erlauben. |

An der Maskeninstanz liefert `value` den sichtbaren Feldinhalt, `unmaskedValue` die Eingabe mit den festen Wertbestandteilen und `typedValue` bei einer numerischen Maske den Zahlenwert. Alle drei Eigenschaften sind beschreibbar. `updateValue()` liest den Feldinhalt neu ein. `destroy()` entfernt die Maske.

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Der Skript schaltet die Telefonmaske und die Betragsmaske für zwei Felder ein. Der Protokoll zeigt den eingegebenen Wert ohne Maske bei jedem Eingabe.

:::example {id="guide/functions/mask" label="Eingabemaske" preview=sandbox log_console=true}
:::

## Sonderfälle

- Die Anzahl wird überprüft, sobald der Benutzer das Feld verlässt: Damit werden dann `min`, `max` und `scale` angewendet. Solange er tippt, bleiben `12,` und `-` unverändert.
- Das Zeichen, das der Vorlage an dieser Stelle nicht erwartet wird, wechselt auf den nächsten Platz, der es akzeptiert.

## Siehe auch

- [Textfelder](/de/components/forms/inputs/) – Maske nach Attribut `data-mask-pattern`.
- [Dates, numbers, and sizes](/de/guide/functions/text/format/) — geben die Zahl an, entsprechend der Seite.
