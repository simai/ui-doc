---
title: "Elemente erzeugen"
description: "SF.create und SF.createAsync erzeugen ein Komponentenelement anhand seines Namens und setzen Attribute, Ereignishandler und Inhalte."
---

# Elemente erzeugen

Mit `SF.create` erzeugen Sie eine Komponente direkt im Skript, etwa eine Schaltfläche in einer Tabellenzeile oder ein Eingabefeld in einem Dialog. Ein Aufruf genügt für Tag-Kurzname, Attribute, Ereignishandler und untergeordnete Inhalte. `SF.createAsync` lädt zusätzlich den Komponentencode und wartet, bis der Tag definiert ist.

## Aufruf

```js
const button = SF.create('button', {
  text: 'Speichern',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: 'Neu'});
list.append(tag);
```

| Parameter | Wirkung |
| :--- | :--- |
| `name` | Kurze Bezeichnung des Frameworks (`button` — `sf-button`) oder vollständige Bezeichnung des Elements des Pakets. Das alte Name eines neu benannten Tags erzeugt ein Element mit dem aktuellen Namen. Leeres Name — Fehler `SF.create(name, params): name is required`. |
| Schlüssel `params` | Jeder Schlüssel – Attribut: `appearanceKind` wird geschrieben als `appearance-kind`, `className` – als `class`. `true` setzt ein leeres Attribut, `false`, `null` und `undefined` setzen es nicht, der Array wird durch Leerzeichen verbunden, der Objekt in `style` wird zu einem String-Stil. |
| `onName` mit der Funktion | Ereignis-Handler: `onClick` hört auf `click`, `onSfTabsChange` – `sf-tabs-change`. |
| `attrs`, `attributes` | Die gleichen Attribute gehören zu einem einzelnen Objekt. |
| `dataset` | Attribut `data-*`: `{rowId: 7}` – `data-row-id="7"`. |
| `children` | Knoten und Zeilen innerhalb des Elements; verschachtelte Arrays werden ausgeklappt. |
| `html`, `textContent` | Inhalt der Zeile: `html` – Markierung, `textContent` – Text. |

`SF.create` liefert den Element direkt zurück, `SF.createAsync` – das Promise für das Element nach der Bestimmung des Tags. Beide setzen das Element nicht auf die Seite.

## Verfügbarkeit

Loader: `SF.create` und `SF.createAsync` erscheinen nach dem Ereignis `sf-loader-init`. Warten Sie darauf, bis es durch [`await SF.ready`](/de/guide/functions/loading/ready/) erfolgt.

## Beispiel

Die Schaltfläche erstellt ein Feld für die Menge über `SF.createAsync` und fügt es der Zeile hinzu. Im Protokoll wird der erzeugte Element-Tags sowie der Status der Bestimmtheit bis zum Einfügen aufgenommen.

:::example {id="guide/functions/create" label="Elemente erzeugen" preview=sandbox log_console=true}
:::

## Sonderfälle

- `SF.create` lädt den Code nicht: ein Element der Komponente bleibt bis der Loader es findet als undefiniertem Tag, solange es noch auf der Seite nicht vorhanden ist. Wenn das Element sofort für die Arbeit benötigt wird, nehmen Sie `SF.createAsync`.
- Der Wert des Attributs ist eine Zeichenkette. Der Objekt oder der Array an Daten wird über die Eigenschaft des Elements nach der Erstellung übermittelt, nicht über dem Schlüssel `params`.
- `html` fügt die Markierung genau so ein, wie sie ist. Text aus einem fremden Quell ist zunächst über [`SF.sanitizeHtml`](/de/guide/functions/text/sanitize-html/) zu bereinigen.

## Siehe auch

- [Warten auf das Element](/de/guide/functions/loading/when-defined/) – Warten auf ein Element aus der Markierung.
- [Laden nach Anfrage](/de/guide/functions/loading/loader/) – Code laden ohne Element zu erstellen.
