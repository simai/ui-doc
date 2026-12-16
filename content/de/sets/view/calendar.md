---
title: "Kalender"
description: "sf-view-calendar zeigt Datensätze nach Datum im Monat, in der Woche, am Tag oder als Liste. Termine lassen sich per Maus, Touch oder Tastatur verschieben und verlängern."
---

# Kalender

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

Der Kalender zeigt Datensätze nach Datum: in einem Monatsraster mit sechs Wochen, einer Wochen- oder Tagesansicht mit Stunden oder einer nach Tagen gruppierten Liste. Verschieben Sie einen Datensatz mit Maus, Touch oder Tastatur auf einen anderen Tag oder eine andere Uhrzeit. Über den Rand passen Sie die Dauer an. Der Kalender zeigt die neue Position sofort an. Die Anwendung speichert die Änderung oder begründet die Ablehnung. Verwenden Sie den Kalender, wenn das Datum für die Datensätze im Vordergrund steht.

**Komponente aus dem Paket `view`, Vorschau.** Sie gehört zu
[SIMAI View](/de/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`)
und steht unter der [Pro-Lizenz](/de/sets/licence/). Die Komponentenversion
steht unter [Paketausgabe](/de/sets/view/#paketausgabe).

## Beispiel

Der Kalender zeigt Bestellungen dieses Monats nach Lieferdatum. Verlegen
oder öffnen Sie eine Lieferung. Über die Auswahl oberhalb des Rasters
wechseln Sie zur Wochenansicht oder Liste. Eine Verlegung auf Sonntag
lehnt die Anwendung ab, und die Lieferung kehrt zum bisherigen Tag zurück.

:::example {id="smart-components/view-calendar/overview" label="Lieferungen im Monatskalender" preview=sandbox}
:::

## Markup

Eine [Datenansicht](/de/sets/view/view/) mit `layout="calendar"` fragt
die Datensätze der sichtbaren Tage an und übergibt sie an den Kalender.
Seine Einstellungen kommen aus `options` oder aus
`view_config.layouts.calendar` in der Antwort der Anwendung:

```html
<sf-view layout="calendar" aria-label="Lieferungen">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| Einstellung | Bedeutung |
|:---|:---|
| `date_field` | Startfeld: `date` für ganztägige Termine oder `datetime` für Uhrzeiten. |
| `end_field` | Endfeld desselben Typs. Die Größenänderung eines Termins verändert dieses Feld. |
| `mode`, `modes` | Anfangsansicht und angebotene Ansichten: `month`, `week`, `day` und `list`. |
| `color_field` | Auswahlfeld, dessen Optionsfarbe der Termin übernimmt. |
| `event_fields` | Bis zu drei Felder für die Listenzeile und den Tooltip. |
| `per_day` | Zahl der sichtbaren Termine am Kalendertag, bevor „+N“ erscheint. |
| `hours`, `slot` | Sichtbare Stunden der Wochen- und Tagesansicht und Zeitraster zum Verschieben in Minuten. |
| `weekends` | `show` oder `hide`. |
| `undated` | `button`, `panel` oder `none` für Datensätze ohne Datum. |

## Anfrage und Antwort

`query.change` nennt die sichtbaren Tage und den Kontext:

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Europe/Berlin', weekStart: 1, locale: 'de'}
```

Die Anwendung liefert die Datensätze für diese Tage und die Regeln des
Datumsfeldes in `rules`: `past`, `sunday` … `saturday`, `weekdays`,
`min`, `max` und `dates`, jeweils mit `reason`. Verschieben und
Verlängern lösen `record.set` mit einem `patch` der Datumsfelder und
`revision` aus. Bis zur Antwort erscheint der Termin abgeschwächt.
Bei Ablehnung (`refused` mit `message`) kehrt er zur alten Position
zurück und der Kalender meldet den Grund. Mit
`can: {update: false, reason}` ist der Termin nicht verschiebbar.

## Barrierefreiheit

Das Raster hat einen Tabstopp. Pfeiltasten bewegen den Fokus zwischen
Tagen und Wochen. Pos1 und Ende springen zum Wochenanfang und -ende,
Bild auf und Bild ab wechseln den Zeitraum, mit Umschalt das Jahr.
T springt zu heute. Enter wechselt in die Termine des Tages oder
öffnet den fokussierten Termin. Umschalt+F10 öffnet sein Menü.
Strg+Umschalt+Pfeiltasten verschiebt einen Termin um einen Tag oder
ein Zeitintervall. Der Screenreader kündigt jede Verschiebung an.

## Siehe auch

- [Datenansicht](/de/sets/view/view/) — `layout="calendar"` und die Datenschnittstelle.
- [Kalender von SIMAI Framework](/de/smart/forms/datepicker/) — Datumsauswahl in einem Formularfeld.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente für die Ausgabe
`view-b3726e054f88` des Pakets `view` und Framework `ui-22467e65a6a9`.
Er wird mit der Paketausgabe aktualisiert. Ändern Sie Beschreibungen
im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-calendar>` |
| Zweck | Kalender aus `view` mit Monat, Woche, Tag und Liste. Das Datumsfeld bestimmt den Tag. Der Host übernimmt Änderungen an Datumsfeldern beim Verschieben oder Verlängern. `<sf-view layout="calendar">` rendert den sichtbaren Zeitbereich. |
| Vertrag | `smart.view-calendar`, Version `1.3.3` |
| Paket | `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |
| Platzhalter vor dem Laden | Der Server setzt `data-sf-skeleton="block"`. Beim Laden der Daten rendert die Komponente keinen eigenen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |

### Attribute

- `template` — `string`, Standard und einziger Wert `default`. Name der integrierten Rendervorlage.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen am gerenderten Element.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `size` — `string`, Standard `1/2`, Werte `1/2` und `1`. Größe der Leiste, Tageszahlen, „+“, „+N“ und Listenzeilen.
- `title-field` — `string`, Standard `title`. Datensatzschlüssel für den Termintitel. Als Ersatz dienen `title`, `name` und `id`.
- `mode` — `string`, standardmäßig leer. Werte: `month`, `week`, `day`, `list`. Aktuelle Ansicht, sonst `mode` aus `layouts.calendar`, danach `month`. Auf dem Smartphone zeigt die Wochenansicht drei Tage und die Tagesansicht wird nicht angeboten.
- `date` — `string`, standardmäßig leer. Bezugstag des angezeigten Zeitraums in `yyyy-mm-dd`, sonst „heute“ in der Zeitzone der Anfrage.
- `time-zone` — `string`, standardmäßig leer. Zeitzone der Anfrage (`context.timeZone`) zum Anzeigen und Schreiben von Datum und Uhrzeit. Ohne Angabe gilt die Browser-Zeitzone.
- `week-start` — `integer`, 0 bis 7. Erster Wochentag der Anfrage (`context.weekStart`). 0 und 7 stehen für Sonntag, 6 für Samstag. Ohne Angabe richtet sich der Wert nach der Seitensprache, bei `ru` ist das Montag. Der Wert wird nicht in der Ansicht gespeichert.
- `locale` — `string`, standardmäßig leer. Sprache für Monats- und Tagesnamen (Intl). Ohne Angabe gilt die Seitensprache.
- `now` — `string`, standardmäßig leer. „Jetzt“ für eine Seite mit festem Zeitpunkt (`yyyy-mm-ddThh:mm`). Bestimmt heute und die Jetzt-Linie. Ohne Angabe gilt die Systemzeit.
- `selectable` — `boolean`, Standard `true`. Listenzeilen haben ein Auswahlkästchen. Die Leertaste wählt die Zeile aus.
- `creatable` — `boolean`, Standard `false`. „+“ am Tag, bei Maus und Tastatur beim Überfahren oder Fokus und auf Touchscreens stets sichtbar. Löst `create` mit dem Datum aus.
- `movable` — `boolean`, Standard `true`. Verschieben und Verlängern sind verfügbar. `false` lehnt beide mit „Keine Änderungsberechtigung“ ab.
- `truncated` — `boolean`, Standard `false`. Der Host hat nur die ersten 1000 Datensätze des Zeitraums geliefert. Die Anzeige bittet darum, den Filter einzugrenzen.
- `undated-total` — `integer` ab 0. Zahl der gefilterten Datensätze ohne Datum, sichtbar in „Ohne Datum N“. Ohne Angabe gilt die Länge der Liste ohne Datum.
- `undated-open` — `boolean`, Standard `false`. Die Spalte „Ohne Datum“ ist offen. Die Ansicht speichert dies nach `save`.
- `current` — `string`, standardmäßig leer. Datensatz, dessen Karte geöffnet ist. Sein Termin ist markiert.
- `aria-label` — `string`, standardmäßig leer.
- `records` — `array`, Standard `[]`. Datensätze der sichtbaren Tage (`{range}`), höchstens 1000. Jeder enthält `id`, Revision, Datumsfelder und gegebenenfalls die Einschränkung `can {update, reason}` vom Host.
- `undated` — `array`, Standard `[]`. Datensätze ohne Datum aus dem Anfragefenster `{undated}` für die Spalte „Ohne Datum“.
- `fields` — `array`, Standard `[]`. Feldbeschreibungen (Spalten von `sf-view)): Datumsfelder (`date` ganztägig, `datetime` mit Uhrzeit, `timeZone` als Quellzeitzone), Optionen des Farbfelds und Kurzfelder.
- `options` — `object`, Standard `{}`. `layouts.calendar` in `simai.view-config/1`: `date_field`, `end_field`, `all_day_field`, `mode`, `modes`, `color_field`, `event_fields` (bis zu drei), `per_day` (3), `hours` (`["08:00", "20:00"]`), `slot` (30), `weekends` `show|hide`, `undated` `button|panel|none`, `span_days` (31, bis 366, bestimmt den Rückblick des Hosts für früher begonnene Termine) und `rules` wie unten.
- `rules` — `array`, Standard `[]`. Host-Regeln aus `describe().rules` für das Datumsfeld und aus `layouts.calendar.rules` in `simai.view-config/1`: `[{code, reason}]`. Unterstützt `past`, `weekdays {days}` (ISO-Wochentage 1…7 für erlaubte Starttage), `locked {field, in}` (blockiert Datensätze mit einem der Feldwerte), `ability {ability}` (Antwort je Datensatz in `can {update, code, reason}`) sowie `sunday`…`saturday`, `min {date}`, `max {date}` und `dates {dates}`. Unzulässige Tage erscheinen beim Ziehen abgeschwächt und nennen den Grund. Für Regeln ohne Grund sowie Ablehnungen mit `storage_calendar_update_*` (`past`, `weekday`, `locked`, `denied`, `end_before_start`, `too_long`, `patch_invalid`) verwendet die Komponente Texte des Sprachpakets. Weitere Codes stammen vom Server.
- `actions` — `array`, Standard `[]`. Host-Aktionen für die Auswahl in der Listenansicht, nach „Verschieben nach …“.
- `selected` — `array`, Standard `[]`. Ausgewählte `id`-Werte der Listenansicht.

### Methoden

- `settleMove(args: object)` — gibt `object` zurück. Antwort des Hosts auf das Verschieben. `{answer: applied, record?}` übernimmt die Position. `refused` oder `conflict` mit `{reason, message}` stellt die alte Position wieder her und erklärt den Grund.
- `setMode(args: object)` — gibt `boolean` zurück. Zeigt die gewählte Ansicht (`month`, `week`, `day`, `list`).
- `goTo(args: object)` — gibt `boolean` zurück. Zeigt den Zeitraum um den angegebenen Tag (`yyyy-mm-dd`).
- `focusRecord(args: object)` — gibt `boolean` zurück. Setzt den Fokus auf den Termin des Datensatzes. Beim Schließen der Datensatzkarte kehrt der Fokus dorthin zurück.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-view-calendar-move` — `detail`: `{ id: any, patch: object, from: object, revision: string|null, how: string }`. Der Termin wurde verschoben oder verlängert, etwa per Ziehen, Touch, Tastatur, Menü, Sammelaktion oder aus bzw. nach „Ohne Datum“. `patch` behält das Format der Datumsfelder bei. Die neue Position erscheint bis `settleMove` abgeschwächt. Ein Abbruch des Ereignisses lehnt die Änderung sofort ab.
- `sf-view-calendar-open` — `detail`: `{ id: any }`. Ein Termin oder „Öffnen“ wurde gewählt (Verb `open`). Der Host zeigt `sf-view-properties` neben der Liste.
- `sf-view-calendar-create` — `detail`: `{ date: string, time?: string, field: string }`. „+“ an einem Tag wurde gewählt. Der Host öffnet einen neuen Datensatz mit Datum und gegebenenfalls Uhrzeit.
- `sf-view-calendar-range` — `detail`: `{ from: string, to: string, mode: string, window: object, context: object }`. Die sichtbaren Tage haben sich durch Zeitraum, Ansicht oder Smartphone-Darstellung geändert. Der Host liefert die Datensätze für `window.range [from, to)`.
- `sf-view-calendar-select` — `detail`: `{ ids: array }`. Die Auswahl hat sich geändert (Verb `select`).
- `sf-view-calendar-save` — `detail`: `{ mode: string, undated_open: boolean }`. Die Ansicht oder die Spalte „Ohne Datum“ hat sich geändert. Die Ansicht speichert die Wahl in `layouts.calendar`.
- `sf-view-calendar-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Eine Host-Aktion wurde in der Leiste auf die Auswahl angewandt.

### Barrierefreiheit

- Rolle: Bereich (`region`).
- Barrierefreier Name: intern vergeben.
- Tasten: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Fokus: Der Bereich heißt wie `aria-label` oder standardmäßig „Kalender“. Auf die Bedienelemente folgt ein Tabstopp für das Raster mit der Tastatursteuerung für Datumsraster nach W3C. Eine höfliche Live-Region kündigt Verschiebungen und Ablehnungen an. Nach angenommener Verschiebung behält der Termin den Fokus.

### Quelle

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
