---
title: "Schließen-Schaltfläche"
description: "Schließt ein Fenster, ein Panel oder eine Meldung über ein Kreuzsymbol."
---

# Schließen-Schaltfläche

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Mit `<sf-button-close>` schließen Sie Fenster, Seitenpanels, Meldungen oder eine Bildansicht. Sie können damit auch ein Tag ausblenden oder ein Suchfeld leeren. Die Schaltfläche erhält den Tastaturfokus, lässt sich mit der Eingabe- oder Leertaste auslösen und trägt standardmäßig den zugänglichen Namen „Schließen“ in der Seitensprache. Die Seite reagiert auf das Ereignis `click`. Bei jeder Größe bleibt das Kreuz mit einer Strichstärke von 2 px lesbar.

Für statisches HTML ohne JavaScript verwenden Sie die [klassenbasierte Schließen-Schaltfläche](/de/components/actions/close/).

## Beispiel

:::example {id="smart-components/close/overview" label="Schließen-Schaltfläche" preview=inline}
:::

```html
<!-- Fenster, Panel, Meldung oder Hinweisleiste -->
<sf-button-close aria-label="Meldung schließen"></sf-button-close>
<!-- Tag ausblenden, Feld leeren oder Eintrag aus der Ansicht entfernen -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="Suchfeld leeren"></sf-button-close>
<!-- Über Fotos und Videos -->
<sf-button-close appearance="media" size="1" aria-label="Vorschau schließen"></sf-button-close>
```

## Einsatz

- **Fenster, Panel oder Meldung schließen, Tag ausblenden:** `<sf-button-close aria-label="…">` stellt sowohl die Schaltfläche als auch das passend skalierte Symbol bereit.
- **Bestehende Schaltfläche mit eingebettetem Kreuz:** Bei `<button class="sf-icon-button …"><sf-button-close>` dient das innere Element als Symbol. Name und Aktion gehören der äußeren Schaltfläche. Beim Umstellen können Sie sie durch ein einzelnes `<sf-button-close aria-label="…">` ersetzen.
- **Daten löschen:** Verwenden Sie eine Schaltfläche mit Papierkorbsymbol. Das Kreuz steht für Schließen und Ausblenden.

## Darstellung

### Variante

`appearance` · Standardwert `ghost` · [Attributreferenz](#attribute)

| Variante | Darstellung | Einsatz |
|:---|:---|:---|
| `ghost` | Kreuz in der Umgebungsfarbe, beim Überfahren mit Hintergrundfläche | Fenster, Panels, Meldungen und Karten |
| `plain` | Das Kreuz wird beim Überfahren dunkler. Ein Ring kennzeichnet den Tastaturfokus. | Tags, Suchfelder und Aktionen innerhalb einer Zeile |
| `media` | Weißes Kreuz auf einem dunklen, halbtransparenten Kreis in beiden Farbschemata | Fotos und Videos |

Mit `radius="rounded"` erhält die Variante `ghost` einen runden Hintergrund, passend zu benachbarten runden Symbolschaltflächen. Auf einer farbigen Leiste übernimmt das Kreuz mit `backdrop="color"` deren Textfarbe.

:::example {id="smart-components/close/appearance" label="Varianten ghost, plain und media" preview=inline}
:::

### Größe

`size` · Standardwert `1/3` · [Attributreferenz](#attribute)

Für die Größenstufen `1/3`, `1/2`, `1`, `2` und `3` misst die Schaltfläche am Desktop 28, 32, 40, 48 und 56 px, am Smartphone 24, 28, 36, 44 und 52 px. Die Maße entsprechen `sf-button-icon` und der Höhe von `sf-button` auf derselben Stufe. Die Standardgröße `1/3` entspricht am Desktop 28 px. Neben Schaltflächen der Größe `1` verwenden Sie `size="1"`.

:::example {id="smart-components/close/sizes" label="Größenstufen" preview=inline}
:::

Mit `height` wählen Sie unabhängig von der Symbolgröße zwischen `low`, `default`, `high` und `highest`, wie bei `sf-button`. Die Schaltfläche bleibt quadratisch. Ohne `size` misst `<sf-button-close height="low">` 32 px, in kompakten Bereichen und auf Smartphones 28 px, wie beim Schließen einer Meldung.

## Barrierefreiheit

Mit der Tabulatortaste erreichen Sie die Schaltfläche. Mit der Eingabe- oder Leertaste lösen Sie sie aus. Ohne `aria-label` lautet ihr Name „Schließen“ in der Seitensprache. Bei mehreren solchen Schaltflächen geben Sie das Ziel an, etwa „Meldung schließen“. Mit `disabled` erscheint das Kreuz in jeder Variante in der Farbe für deaktivierte Elemente.

Innerhalb einer nativen Schaltfläche dient die Komponente als Symbol. Sie bleibt für Screenreader verborgen und erhält keinen eigenen Tastaturfokus. Den zugänglichen Namen und das Klickereignis liefert die äußere Schaltfläche.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Legt die Größe des Kreuzes und die Basisgröße der quadratischen Schaltfläche fest. Für die fünf regulären Stufen gelten die Maße im Abschnitt „Größe“. Die Stufen `1/4` und `4` bis `7` skalieren nur das Symbol. Die Schaltfläche verwendet die nächstliegende reguläre Stufe. Die Strichstärke beträgt immer 2 px. |
| `height` | Zeichenfolge | `default` | `low`, `default`, `high`, `highest` | Wählt wie bei `sf-button` und `sf-button-icon` die Höhe innerhalb einer Größenstufe. Das Kreuz behält seine Größe. Auf Stufe 1 sind es am Desktop 32/40/48/56 px und am Smartphone 28/36/44/52 px. Mit `height` allein gilt Stufe 1, in kompakten Bereichen eine Stufe darunter. Auch eine explizite Größe wird dort herabgestuft. Mit `data-sf-density="normal"` gilt wieder die reguläre Stufe. Ohne beide Attribute gilt `1/3`. In einer äußeren Schaltfläche hat `height` keine Wirkung. Unbekannte Werte entsprechen `default`. |
| `appearance` | Zeichenfolge | `ghost` | `ghost`, `plain`, `media` | Steuert die Darstellung nach C14. Bei `ghost` erscheint beim Überfahren und Drücken eine Fläche in der Form von `radius`. Bei `plain` wird nur das Kreuz dunkler, ein Ring kennzeichnet den Fokus. Bei `media` liegt das weiße Kreuz in beiden Farbschemata auf einem dunklen, halbtransparenten Kreis. |
| `radius` | Zeichenfolge | `default` | `default`, `rounded` | Form des Hintergrunds bei `ghost`: abgerundetes Quadrat oder Kreis. Bei `plain` entfällt die Fläche, bei `media` ist sie immer rund. |
| `scheme` | Zeichenfolge | `on-surface` | `on-surface`, `on-surface-variant` | Textfarbe oder eine dezentere Farbe, die beim Überfahren zu `on-surface` wechselt. Bei `media` bleibt das Kreuz weiß. |
| `backdrop` | Zeichenfolge | `surface` | `surface`, `color` | `surface` eignet sich für Seiten, Karten und Fenster. Auf farbigen Leisten übernimmt `color` die Textfarbe für das Kreuz und dieselbe Farbe mit den Zustandsstufen 8 und 12 für den Hintergrund. |
| `disabled` | boolesch | nein | — | Blendet die Hintergrundfläche aus, kennzeichnet das Kreuz als deaktiviert und nimmt die Schaltfläche aus der Tabulatorreihenfolge. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Keine öffentlichen Methoden.

### Ereignisse

Keine komponentenspezifischen Ereignisse. Die gemeinsamen Ereignisse erläutert die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-button-close>`, Vertrag `smart.button-close` in Version `1.4.7` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Verfügbarkeit](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Erprobung: eigenes Szenario dokumentiert und geprüft, Produkterprobung steht aus. Änderungen in späteren Ausgaben sind möglich. |
| Vor dem Laden | Kein Platzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Als Schaltfläche erkennbar. Beschriftung oder `aria-label` empfohlen. Tastatur: Tabulator, Eingabe, Leertaste. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-close` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-close` |

## Siehe auch

- [Symbolschaltflächen](/de/smart/actions/icon-buttons/) für andere Aktionen mit Symbolen.
- [Modaldialog](/de/smart/overlays/modal/) mit eigener Schließen-Schaltfläche.
- [Klassenbasierte Schließen-Schaltfläche](/de/components/actions/close/) für statisches HTML.
- Rezept: [Erster Bildschirm und Werbebereich](/de/recipes/decorate/hero-and-promo/)
