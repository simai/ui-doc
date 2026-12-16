---
title: "Symbol auswählen"
description: "SF.icons.choices liefert die gemeinsame Symbolauswahl für Bereiche, Menüeinträge und Kacheln."
---

# Symbol auswählen

Wenn jemand für einen Bereich, einen Menüeintrag oder eine Kachel ein Symbol auswählt, erleichtert eine überschaubare Auswahl die Suche. `SF.icons.choices` liefert allen Sets dieselbe nach Bedeutung gegliederte Liste, etwa für Art, Zuständigkeit, Zeitpunkt, Kosten und Bestandteile. Die Auswahl erscheint als aufklappbares Symbolraster.

## Aufruf

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length;   // Wie viele Schaltzeichen sind in der Liste enthalten?
```

| API-Element | Bedeutung |
| :--- | :--- |
| `choices` | Unveränderbarer Array mit den Namen von Material-Symbolen. |

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Der Dropdown-Liste in Gitterform ist aus `SF.icons.choices` zusammengesetzt: Jeder Eintrag hat den Ansichttyp `icon`. Im Protokoll – der ausgewählte Symbol.

:::example {id="guide/functions/icons" label="Symbol auswählen" preview=sandbox log_console=true}
:::

## Sonderfälle

- Gefrorenes Liste: Es kann nicht geändert werden. Nehmen Sie eine Kopie Ihres Auswahl – `[...SF.icons.choices, 'rocket']`.
- In der Liste stehen nur die Namen; die Unterschriften der Punkte für den Screenreader werden von der Seite selbst bereitgestellt.

## Siehe auch

- [Auswahlliste](/de/smart/navigation/dropdown/) – Art von Gitter und Punkten mit Symbol.
- [Schaltzeichen](/de/components/content/icons/) – Schriftsatz von Schaltzeichen und die Art, wie der Loader ihn lädt.
