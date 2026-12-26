---
title: "Barrierefreiheit"
description: "Wie Smart-Komponenten ihre Rolle, ihren zugänglichen Namen und die Tastaturbedienung deklarieren. Mit Ansagen für Screenreader und Browserprüfungen für die Beispiele."
---

# Barrierefreiheit

Das Manifest beschreibt die Barrierefreiheit einer Komponente so, dass sie sich automatisch prüfen lässt. Es hält Rolle, Namensquelle, Tastenbelegung und Ansagen fest. Dieses Kapitel erläutert den Abschnitt `accessibility` für Bausteine und Kompositionen und zeigt die Prüfung im Browser.

## Abschnitt `accessibility`

```json
"accessibility": {
  "role": "spinbutton",
  "name": {"from": ["label", "slot:label", "aria-label"]},
  "keys": {"Tab": "reach", "ArrowUp": "step:+1", "ArrowDown": "step:-1",
           "PageUp": "step:+page", "PageDown": "step:-page",
           "Home": "to:min", "End": "to:max", "Enter": "commit"}
}
```

## Zugänglichen Namen aus der angegebenen Quelle übernehmen

- `name.from` nennt die Namensquellen in ihrer Prioritätsreihenfolge: Einstellung, Slot und `aria-label`. Für jedes Beispiel muss eine Namensquelle vorhanden sein.
- **Der Name muss genau stimmen.** Der berechnete zugängliche Name entspricht exakt dem ersten nicht leeren Eintrag aus `from`.
- Hilfetexte, Beschreibungen und Hinweise gehören in die zugängliche Beschreibung (`aria-describedby`). Fügt ein Schalter die Beschreibung in sein `<label>` ein, liest der Screenreader sie als Teil des Namens vor.

## Tasten und ihre Funktionen

`accessibility.keys` ordnet jeder Taste genau eine der folgenden zulässigen Aktionen zu:

| Aktion | Was tut die Taste? |
| :--- | :--- |
| `reach` | macht das Element per Tastatur erreichbar |
| `toggle:<Zustand>` | wechselt den Zustand: `toggle:checked` |
| `step:<±n oder ±page>` | ändert den Wert um einen Schritt oder eine Seite |
| `to:<min, max, first oder last>` | springt zum Anfang oder Ende |
| `focus:<next, prev, first oder last>` | verschiebt den Fokus |
| `open`, `close` | öffnet, schließt |
| `commit`, `revert` | bestätigt die Eingabe oder verwirft sie |
| `select` | wählt aus |
| `activate` | aktiviert eine Zeile, Karte, Kachel oder einen Schritt mit der Funktion einer Schaltfläche |
| `remove` | entfernt den letzten ausgewählten Wert eines Mehrfachauswahlfelds (Rücktaste bei leerem Suchfeld) |

Die Taste, die nur unter bestimmten Einstellungen funktioniert, gibt dies über `when` bekannt.

```json
"Escape": {"effect": "close", "when": {"orientation": "horizontal"}}
```

Abgesehen von den Tasten für die Barrierefreiheit deklariert der Manifest die Tastatur anhand der Elemente – Host, `row`, `cell`, `header`, `panel` – im obersten Ebenefeld `keyboard`:

```json
"keyboard": {"row": {"ArrowDown": "focus:next", "Enter": "open"}}
```

Das Feld heißt `keyboard`, weil `keys` in einer Komposition bereits deren Daten bezeichnet. Beide Felder müssen im selben Manifest Platz finden.

Für jede deklarierte Taste muss es ein Beispiel geben, in dem sie gedrückt wird. Ist eine dokumentierte Taste ohne Funktion, schlägt die Prüfung fehl.

## Ansagen einer Komposition

- Eine Komposition deklariert ihre Rolle und ihren Namen wie jede andere Komponente.
- `accessibility.announces` — `{"total": "polite"}` — listet die Werte auf, über die die Komposition Benachrichtigungen ausschickt. Sie zeichnet einen lebenden Bereich (live region) und schreibt dort die Werte, sobald diese geändert werden.

```json
"accessibility": {"role": "region", "name": {"from": ["runtime.title"]},
                  "announces": {"total": "polite"}}
```
- Die Komposition übersetzt Datenzustände (`loading`, `ready`) anhand des Wörterbuchs in verständliche Ansagen wie „Liste wird geladen“ oder „25 Einträge gefunden“.
- Die Assembly, die den Header zeichnet, zieht den Levels aus der Einstellung `heading-level`. Ohne Einstellung zeichnet sie die Gruppenunterschrift anstatt den Header. Im Beispiel `sf-record-list` – ein Beispiel für einen solchen Tag ist in der Lieferung nicht enthalten:

```html
<sf-record-list collection="orders" heading-level="2"></sf-record-list>
```

## Prüfungen im Browser

Für jeden Beispiel:

- Rolle und Name im Barrierefreiheitsbaum stimmen. Der Name entspricht seiner Quelle.
- Jede in `accessibility.keys` deklarierte Taste wird gedrückt und löst die erwartete sichtbare Aktion aus.
- Am fokussierten Element oder an seinem aktiven Teil ist ein Fokusring sichtbar.
- Jede Wertänderung ist im Barrierefreiheitsbaum (`checked`, `expanded`, `valuenow`, `selected`) oder in der Live-Region erkennbar.
- axe-core ohne Verletzungen auf dem Level `serious` und höher. Die Seitenlevel-Regeln (`heading-order`, `region`, `landmark-*`) werden auf der Beispielseite ausgeführt, nicht auf dem Komponenten.

Zusätzlich prüft der Build, ob Nebenwirkungen deklariert sind und eine Version angegeben ist.

## Siehe auch

- [Sprache](/de/guide/smart-components/language/) – Quellen der Wörter für den Sprecher.
- [Fenster und Panels](/de/guide/smart-components/layers/) – Fokus in Schichten.
- [Prüfungen](/de/guide/smart-components/quality/) – alle Prüfungen der Komponente.
