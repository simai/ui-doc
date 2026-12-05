---
title: "E-Mail-Liste"
description: "Listet E-Mails im Editor mit Titelsuche, Sortierung und Zeilenaktionen zum Öffnen, Kopieren, Umbenennen und Löschen."
---

# E-Mail-Liste

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

Die Liste zeigt die E-Mails der Person an. Sie können nach dem Titel suchen, die Sortierung ändern und eine E-Mail über ihre Zeile öffnen. Das Menü ⋯ bietet Kopieren, Umbenennen und Löschen an. Die Liste meldet die Auswahl. Die Anwendung liefert, speichert und aktualisiert die E-Mails. Verwenden Sie die Liste auf der Startseite des E-Mail-Editors.

**Komponente aus dem Paket `mail`.** Sie gehört zu [SIMAI Mail](/de/sets/mail/)
(`simai/ui-mail`, npm `@simai-studio/mail`) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Die Komponentenversionen stehen unter
[Paketausgabe](/de/sets/mail/#paketausgabe).

## Beispiel

:::example {id="smart-components/mail-letters/overview" label="Vier E-Mails, die erste ist im Editor geöffnet"}
:::

## Markup

Im Markup steht der Tag. Das Skript übergibt die E-Mails in der Eigenschaft
`letters`.

- Eine E-Mail hat `{id, title, at, blocks}`. `at` ist der Änderungszeitpunkt. Die Zeile formatiert ihn in der Seitensprache, etwa „vor 5 Minuten“. `blocks` ist die Anzahl der Blöcke. Die Zeile nutzt die passende Wortform, etwa „1 Block“ oder „4 Blöcke“.
- `current` benennt die E-Mail, die im Editor geöffnet ist.

## Varianten

### Sortierung

`order` ist `changed` für zuletzt geänderte E-Mails zuerst oder `title`
für eine Sortierung nach Titel in der Seitensprache. Die interne
Sortierauswahl setzt dieses Attribut.

:::example {id="smart-components/mail-letters/by-title" label="E-Mails nach Titel sortiert"}
:::

## Zustände

### Keine Ergebnisse

`query` enthält den Suchtext für die Titelsuche. Die interne Eingabe
aktualisiert ihn beim Tippen. Wenn kein Titel passt, zeigt die Komponente
„Keine Ergebnisse“.

:::example {id="smart-components/mail-letters/nothing-found" label="Suche ohne Treffer"}
:::

### Keine E-Mails

Wenn die Liste ganz leer ist, zeigt die Komponente „Noch keine E-Mails“
und die Schaltfläche „Neue E-Mail“. So lässt sich eine leere Liste von
einer Suche ohne Treffer unterscheiden.

:::example {id="smart-components/mail-letters/empty" label="Noch keine E-Mails"}
:::

## Verhalten

### Daten und Ereignisse

Aktionen der Person werden als Ereignisse gemeldet. Die Anwendung ändert
die E-Mail und übergibt die aktualisierte Liste in `letters`:

- `sf-mail-letters-open` — `{id}`. „Öffnen“ wurde gewählt.
- `sf-mail-letters-copy` — `{id}`. „Kopieren“ im Menü „⋯“ wurde gewählt.
- `sf-mail-letters-rename` — `{id}`. „Umbenennen“ im Menü „⋯“ wurde gewählt. Die Anwendung fragt den neuen Titel ab.
- `sf-mail-letters-delete` — `{ids: [id], id}`. „Löschen“ im Menü „⋯“ wurde gewählt. Die Anwendung bestätigt und löscht.
- `sf-mail-letters-create` — „Neue E-Mail“ wurde gewählt.

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### Geöffnete E-Mail

Die Zeile der E-Mail aus `current` ist markiert und meldet „Aktuell
geöffnet“ auch als Text. Für diese Zeile entfällt „Öffnen“.

### Suche und Sortierung

Verwenden Sie die Bedienelemente der Komponente. Die Anwendung kann
`query` und `order` alternativ über die Attribute oder die Aktionen
`search {query}` und `sort {order}` setzen. Eine unbekannte Sortierung
lehnt die Aktion mit `refused unknown` ab.

## Barrierefreiheit

- `Tab` erreicht zuerst Suche, Sortierung und „Neue E-Mail“ in der Leiste, danach „Öffnen“ und „⋯“ in jeder Zeile.
- Das Zeilenmenü verwendet `sf-menu-context` mit eigener Tastatursteuerung.
- Der Name der Schaltfläche „⋯“ enthält den Titel: „Aktionen für E-Mail: &lt;Titel&gt;“. So sind die Zeilen auch akustisch unterscheidbar.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `query` | Zeichenfolge | leer | — | Titelsuche. Die interne Eingabe aktualisiert den Wert beim Tippen. |
| `order` | Zeichenfolge | `changed` | `changed`, `title` | `changed` zeigt zuletzt geänderte E-Mails zuerst. `title` sortiert nach Titel in der Seitensprache. Die interne Sortierauswahl setzt den Wert. |
| `current` | Zeichenfolge | leer | — | Im Editor geöffnete E-Mail. Die markierte Zeile meldet „Aktuell geöffnet“ und bietet „Öffnen“ nicht an. |
| `letters` | Liste von Objekten | `[]` | — | Eine Zeile je E-Mail: `{id, title, at, blocks}`. Die Zeile formatiert den Änderungszeitpunkt `at` und die Blockanzahl in der Seitensprache. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | `default` | Name der integrierten Rendervorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa `iconStart`
zu `icon-start`. Die Eigenschaft zu `template` heißt `templateName`.

### Methoden

| Methode | Rückgabe | Wirkung |
|:---|:---|:---|
| `search(args: object)` | Objekt | Setzt `query` wie das Suchfeld. |
| `sort(args: object)` | Objekt | Ordnet die Zeilen wie die Sortierauswahl. Bei einem anderen Wert als `changed` oder `title` folgt `refused unknown`. |
| `choose(args: object)` | Objekt | Sendet wie die Zeile oder die Leiste `open`, `copy`, `rename`, `delete` oder `create`. Beim erneuten Öffnen der aktuellen E-Mail folgt `refused current`. |

### Ereignisse

Die Ereignisse entstehen am Element selbst und werden nach oben
weitergereicht. Die Verben folgen dem [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen im
[Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | Eine E-Mail soll geöffnet werden: `{id}`. Für die aktuelle E-Mail wird diese Aktion nicht angeboten. |
| `sf-mail-letters-copy` | `{ id: any }` | Eine Kopie dieser E-Mail wurde angefordert: `{id}`. |
| `sf-mail-letters-rename` | `{ id: any }` | Eine Umbenennung wurde angefordert: `{id}`. Die Anwendung fragt den Titel ab. |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | Ein Löschen wurde angefordert: `{ids: [id], id}`. Die Anwendung bestätigt und löscht. |
| `sf-mail-letters-create` | leeres Objekt | Eine neue E-Mail wurde angefordert. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-mail-letters>`, Vertrag `smart.mail-letters`, Version `1.1.3` |
| Paket | `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Vorschau. Änderungen in späteren Ausgaben sind möglich. Die Komponente setzt eine Anwendung an der Host-Schnittstelle voraus. |
| Barrierefreiheit | Wird als Liste vorgelesen. Die Komponente vergibt ihren Namen. Tastatur: `Tab`, `Enter`, `Space`. |
| Quelle | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| Klassenregel | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
