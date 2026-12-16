---
title: "Karten"
description: "sf-view-cards zeigt Datensätze in einem Raster mit Titelbild, Namen und bis zu vier Feldern je Karte. Über „Mehr anzeigen“ lassen sich weitere Datensätze laden."
---

# Karten

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

Die Kartenansicht ordnet Datensätze in einem Raster an, dessen Spaltenzahl sich nach der verfügbaren Breite richtet. Jede Karte enthält ein Titelbild aus einem Dateifeld, einen Titel und bis zu vier Felder. Mehr anzeigen fordert weitere Datensätze von der Anwendung an und hängt sie an. Verwenden Sie diese Ansicht, wenn sich Datensätze wie Produkte, Fotos oder Dokumente anhand ihrer Bilder erkennen lassen.

**Komponente aus dem Paket `view`, Vorschau.** Sie gehört zu
[SIMAI View](/de/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`)
und steht unter der [Pro-Lizenz](/de/sets/licence/). Die Komponentenversion
steht unter [Paketausgabe](/de/sets/view/#paketausgabe).

## Beispiel

Das Raster zeigt sechs Bestellungen pro Seite. Beim Aktivieren einer Karte
erhält die Anwendung `record.open`. „Mehr anzeigen“ fordert die nächste Seite
an und hängt sie am Ende an.

:::example {id="smart-components/view-cards/overview" label="Bestellungen als Karten" preview=sandbox}
:::

## Markup

Normalerweise rendert eine [Datenansicht](/de/sets/view/view/) mit
`layout="cards"` das Raster. Sie fordert eine Seite `{page, per_page}`
mit standardmäßig 24 Datensätzen an, übergibt die Antwort an das Raster
und verarbeitet die Ereignisse zum Öffnen, Auswählen oder Anwenden einer
Aktion auf die Auswahl. Beim Aktivieren einer Karte öffnet sich die
[Datensatzkarte](/de/sets/view/properties/) neben der Liste.

```html
<sf-view layout="cards" aria-label="Produkte" preferences-key="shop.products"></sf-view>
```

## Antwort auf die Seitenabfrage

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* Felder des Datensatzes, wie in der Tabelle */],
    records: [/* Datensätze dieser Seite */],
    total: 240,
    view_config: {layouts: {cards: {/* Karteneinstellungen */}}},
  },
}
```

Kennt die Anwendung die Gesamtzahl nicht, meldet sie `has_next: true`
anstelle von `total`. „Mehr anzeigen“ bleibt verfügbar, solange weitere
Datensätze vorliegen.

## Karteneinstellungen

Die Anwendung liefert die Einstellungen unter `view_config.layouts.cards`:

| Schlüssel | Bedeutung |
|:---|:---|
| `cover_field` | Dateifeld mit Bildern oder `null` für Karten ohne Titelbild. Ohne Angabe verwendet die Ansicht das erste Bildfeld. |
| `cover` | `fit`: `cover` beschneidet das Bild am Rahmen, `contain` zeigt das ganze Bild. `ratio`: `1:1`, `4:3`, `3:4` oder `16:9`. |
| `title_field` | Feld für den Titel. Nach zwei Zeilen wird der Titel mit „…“ gekürzt. |
| `card_fields` | Bis zu vier Felder unter dem Titel. Die gemeinsamen Feldrenderer von SIMAI Framework stellen sie dar. |
| `card_labels` | Feldbeschriftungen einblenden. Ist eine Beschriftung ausgeblendet, liest der Screenreader sie weiterhin vor. |
| `size` | `s`, `m` oder `l` für die Mindestbreite der Karte. |
| `density` | `default` oder `compact`. |
| `more` | `button` für „Mehr anzeigen“ unter dem Raster. |

Zur Gruppierung nach Feldwert eignet sich das [Board](/de/sets/view/board/).

## Barrierefreiheit

Die Pfeiltasten bewegen den Fokus durch die Zeilen des Rasters. Enter
öffnet den Datensatz, die Leertaste wählt die Karte aus, Umschalt+F10 öffnet
ihr Menü und Escape hebt die Auswahl auf. Nach „Mehr anzeigen“ bleibt der
Fokus an seiner Position.

## Siehe auch

- [Datenansicht](/de/sets/view/view/) — `layout="cards"` und die Datenschnittstelle.
- [Board](/de/sets/view/board/) — Datensätze nach Feldwert in Spalten aufteilen.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente für die Ausgabe
`view-b3726e054f88` des Pakets `view` und Framework `ui-22467e65a6a9`. Er
wird mit der Ausgabe aktualisiert. Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zum Attribut
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-cards>` |
| Zweck | Datensätze als Karten in einem Raster darstellen. Die Spalten richten sich nach der verfügbaren Breite. Das Raster rendert das Titelbild, den Namen und bis zu vier Felder im Kurzbereich. „Mehr anzeigen“ ergänzt die nächste Seite. `<sf-view layout="cards">` rendert das Raster an der vorgesehenen Stelle. |
| Vertrag | `smart.view-cards`, Version `1.5.4` |
| Paket | `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |
| Platzhalter vor dem Laden | Der Server setzt `data-sf-skeleton="block"`. Bis die Daten ankommen, rendert die Komponente ihren eigenen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |

### Attribute

- `template` — `string`, Standard und einziger Wert `default`. Name der integrierten Rendervorlage.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen des gerenderten Elements.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `size` — `string`, Standard `1/2`, Werte `1/2` oder `1`. Größe der Texte und Bedienelemente.
- `card-size` — `string`, standardmäßig leer. Überschreibt `size` in `layouts.cards`. `s`, `m` und `l` ergeben auf dem Desktop eine Mindestbreite von 224, 288 bzw. 352 px (`--sf-measure-28`, `--sf-measure-36`, `--sf-measure-44`). Die Zahl der Spalten folgt der Breite. Ohne Wert gilt die konfigurierte Größe (`m`).
- `selectable` — `boolean`, Standard `true`. Karten haben ein Auswahlkästchen. Die Leertaste wählt eine Karte, Umschalt+Leertaste einen Bereich.
- `creatable` — `boolean`, Standard `false`. Bietet bei leerer Liste „Erstellen“ an und löst `create` aus.
- `total` — `integer` ab 0. Die Gesamtzahl der gefilterten Datensätze im Host. Ohne Angabe wird die Zahl der angezeigten Datensätze verwendet.
- `has-next` — `boolean`, Standard `false`. Gibt an, ob eine weitere Seite vorliegt (`has_next` in der Antwort). Ohne Angabe wird aus `total` und der angezeigten Anzahl ermittelt, ob noch Datensätze folgen.
- `count-known` — `boolean`, Standard `true`. Setzen Sie `false`, wenn die Gesamtzahl unbekannt ist. Die Anzeige lautet dann „N angezeigt“.
- `keep-selection` — `boolean`, Standard `false`. Die Auswahl umfasst auch Datensätze außerhalb des sichtbaren Ausschnitts. `sf-view` aktiviert dies, damit die Auswahl über alle Seiten des Rasters erhalten bleibt, jeweils getrennt nach Darstellung. `selected` kann Datensätze anderer Seiten enthalten. Die Auswahlleiste zählt alle ausgewählten Datensätze.
- `all-selected` — `boolean`, Standard `false`. Alle gefilterten Datensätze sind ausgewählt. Die Kartenleiste bietet „Alle N auswählen“, die Tabelle behält ihre eigene Anzeige „Alle N ausgewählt“. Jede Karte erscheint ausgewählt, die Leiste zeigt die Gesamtzahl und Aktionen senden `scope: all`. Das Abwählen einer einzelnen Karte beendet die Gesamtauswahl.
- `bulk-bar` — `boolean`, Standard `true`. Zeigt die eigene Auswahlleiste des Kartenrasters an. `sf-view` setzt `false` und verwendet seine gemeinsame Leiste, sodass auch beim Wechsel von der Tabelle nur eine Leiste erscheint.
- `current` — `string`, standardmäßig leer. Kennzeichnet die Karte des Datensatzes, der neben der Liste geöffnet ist.
- `aria-label` — `string`, standardmäßig leer.
- `records` — `array`, Standard `[]`. Angezeigte Datensätze in Ansichtsreihenfolge, einschließlich aller bisher angeforderten Seiten (`{page, per_page}`).
- `fields` — `array`, Standard `[]`. Feldbeschreibungen (Spalten von `sf-view`), einschließlich Titelbild, Titel und Kartenfelder. Die Kartenfelder verwenden die gemeinsamen Feldrenderer von SIMAI Framework.
- `options` — `object`, Standard `{}`. `layouts.cards` in `simai.view-config/1`: `cover_field` (Dateifeld oder `null`, Standard erstes Bildfeld), `cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`, `title_field`, `card_fields` (bis zu vier), `card_labels`, `size` `s|m|l`, `density` `default|compact`, `more` (`button`) und `per_page` (24). Das Raster bietet keine Gruppierung.
- `actions` — `array`, Standard `[]`. Aktionen des Hosts für ausgewählte Datensätze. Diese Sammelaktionen aus `sf-view` erscheinen auch im Menü der einzelnen Karte.
- `selected` — `array`, Standard `[]`. Ausgewählte `id`-Werte.
- `empty-context` — `object`, Standard `{}`. Grund für die leere Liste aus `sf-view`: `{kind: no-data|nothing-found|no-access|error, message?}`. `sf-empty-state` stellt ihn dar.

### Methoden

- `appendRecords(args: object)` — gibt `object` zurück. Hängt bei Einbindung ohne `sf-view` die nächste Seite aus der Antwort auf `more` an. Bereits sichtbare Datensätze werden dabei nicht wiederholt.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Bedeutung der Verben erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-view-cards-open` — `detail`: `{ id: any, trigger: string }`. Aktivierung per Klick, Enter oder „Öffnen“ im Menü. Verb `open`, `trigger` ist `pointer|keyboard|menu|api`. Der Host öffnet die Datensatzkarte (`sf-view-properties` neben der Liste).
- `sf-view-cards-select` — `detail`: `{ ids: array, all: boolean }`. Die Auswahl hat sich geändert (Verb `select`). `all` ist `true`, solange alle Datensätze des Filters ausgewählt sind, und danach `false`.
- `sf-view-cards-more` — `detail`: `{ page: number, offset: number, per_page: number }`. Nach „Mehr anzeigen“ liefert der Host die nächste Seite. `sf-view` hängt sie an `records` an. Bei Einbindung ohne `sf-view` ruft der Host `appendRecords` auf.
- `sf-view-cards-menu` — `detail`: `{ id: any }`. Das Kartenmenü öffnet sich per Rechtsklick, Umschalt+F10 oder „⋯“. Brechen Sie das Ereignis ab, um ein eigenes Host-Menü zu öffnen.
- `sf-view-cards-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Host-Aktion für die Auswahl (`scope: selection`) oder aus dem Kartenmenü (`scope: record`). Bei Gesamtauswahl gilt `scope: all`.
- `sf-view-cards-create` — ohne Daten. „Erstellen“ in einer leeren Liste.
- `sf-view-cards-reset` — ohne Daten. „Filter zurücksetzen“ bei leerem Suchergebnis. Der Host leert Suche und Filter.
- `sf-view-cards-refresh` — ohne Daten. „Erneut versuchen“ nach einem Ladefehler.

### Barrierefreiheit

- Rolle: Liste.
- Barrierefreier Name: erforderlich.
- Tastatur: Pfeiltasten im Raster, Enter zum Öffnen, Leertaste zur Auswahl, Umschalt+F10 für das Menü, Escape zum Aufheben der Auswahl.
- Fokus: bleibt nach „Mehr anzeigen“ erhalten. Eine Live-Region meldet Position und Auswahländerungen. Beim Schließen der Datensatzkarte kehrt der Fokus zur zugehörigen Karte zurück.

### Quelle

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
