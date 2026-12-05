---
title: "Benachbarte Seiten"
description: "Mit Karten, Titellinks oder einem Datensatzzähler zum vorherigen oder nächsten Eintrag einer Folge wechseln."
---

# Benachbarte Seiten

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Mit dem Pager wechseln Besucher zum vorherigen oder nächsten Eintrag einer Folge, etwa zu einer Dokumentationsseite, einem Beitrag, Produkt oder Datensatz. Für nummerierte Listenseiten (1, 2, 3 …) verwenden Sie die [Seitennavigation](/de/smart/navigation/pagination/). Für einen Ablauf mit mehreren Etappen eignen sich [Schritte](/de/smart/navigation/steps/), für Abschnitte derselben Seite ein [Inhaltsverzeichnis](/de/smart/navigation/contents/).

## Beispiel

:::example {id="smart-components/pager/overview" label="Zwei Karten unter einer Seite" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

Die Karten auf dieser Seite verweisen auf die Dokumentation. Die Beispiele verhindern den Seitenwechsel, damit Sie auf dieser Seite bleiben. Im Protokoll erscheint die Anforderung `sf-pager-navigate`.

## Markup

Die Komponente unterstützt zwei Arten von Eingaben.

- **Vorheriges und nächstes Ziel.** Mit `prev-href`, `prev-title`, `next-href` und `next-title` setzen Sie die Ziele für `cards` und `row`. Der Server liefert gewöhnliche Links aus, die auch ohne JavaScript funktionieren.
- **Liste mit aktueller Position.** Übergeben Sie in `items` eine Liste mit Einträgen der Form `{id, title, href?}` und in `current` den nullbasierten Index. Der Zähler verwendet diese Form. Auch `cards` und `row` lesen die benachbarten Ziele aus der Liste, wenn die einzelnen Zielattribute fehlen.

```html
<sf-pager prev-href="/docs/install/" prev-title="Installation"
  next-href="/docs/fields/" next-title="Eingabefelder"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "Anfrage Nr. 1040"}, {"id": "1041", "title": "Anfrage Nr. 1041"},
               {"id": "1042", "title": "Anfrage Nr. 1042"}, {"id": "1043", "title": "Anfrage Nr. 1043"}]}
  </script>
</sf-pager>
```

Übergeben Sie `items` als Eigenschaft oder als eingebetteten JSON-Block wie im zweiten Element. Das Array lässt sich nicht als Attribut setzen.

Der Pager erzeugt Links, Schaltflächen und Positionsangabe, verarbeitet Tastatureingaben und fragt vor dem Wechsel die Seite an. Die Seite lädt weitere Datensätze und öffnet den ausgewählten Eintrag.

## Varianten

Mit `appearance` wählen Sie die Darstellung. Die Beschriftungen für „Zurück“, „Weiter“ und die Positionsangabe folgen der Seitensprache.

### Karten

`appearance` • Standardwert `cards` • [Attributreferenz](#attribute)

Mit `appearance="cards"` (Standard) stehen zwei Karten unter einer Dokumentationsseite: „‹ Zurück / Titel“ und „Weiter › / Titel“. Fehlt ein Ziel, bleibt dessen Platz frei. Die Karte für die nächste Seite bleibt dadurch auch auf der ersten Seite in der zweiten Spalte.

:::example {id="smart-components/pager/first-page" label="Karten"}
:::

### Zeile

`appearance` • Standardwert `cards` • [Attributreferenz](#attribute)

Verwenden Sie `appearance="row"` unter Beiträgen, Nachrichten und Produkten. Die Titel stehen an den gegenüberliegenden Enden der Zeile und belegen jeweils bis zu zwei Textzeilen. Auf Smartphones stehen sie untereinander. Die Richtungsangabe ist nur für Screenreader hörbar.

:::example {id="smart-components/pager/row" label="Zeile"}
:::

### Zähler

`appearance`, `total`, `has-next`, `list-href`, `keys` • [Attributreferenz](#attribute)

Mit `appearance="counter"` zeigt eine Datensatzansicht eine Position wie „‹ 3 von 240 ›“. Wer eine Anfrage aus einer Liste geöffnet hat, kann so zu benachbarten Anfragen wechseln, ohne die Liste erneut zu öffnen.

- **Gesamtzahl bekannt.** Setzen Sie `total` auf die Anzahl aller Datensätze und `current` auf die Position des geöffneten Datensatzes in der Gesamtliste. In `items` stehen nur bereits geladene Einträge. Auch am Ende der geladenen Einträge fordert der Pager den Wechsel an. `sf-pager-navigate` enthält dann den nächsten `index` und eine leere `id`. Laden Sie die nächste Seite und ergänzen Sie `items`.
- **Gesamtzahl unbekannt.** Ohne `total` lautet die Positionsangabe beispielsweise „3 von vielen“. Mit `has-next` bleibt „Weiter“ verfügbar.
- **Tastatur.** Aktivieren Sie `keys`, um mit `←`, `→`, `[` oder `]` zu wechseln, solange der Fokus außerhalb eines Eingabefelds liegt.
- **Zurück zur Liste.** Geben Sie in `list-href` die ursprüngliche Listen-URL einschließlich Filtern und Seitenzahl an. Vor den Pfeilen erscheint ein dezenter Symbollink zurück zur Liste.

Die Beispielliste enthält 240 Anfragen, von denen zunächst 20 geladen sind. Wechseln Sie zur Anfrage Nr. 1060, um die zweite Seite zu laden.

:::example {id="smart-components/pager/counter" label="Zähler" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### Größe

`size` • Standardwert `1` • [Attributreferenz](#attribute)

Mit `size` wählen Sie die Größenstufe `1` (Standard) oder `1/2`. Schaltflächen, Text, Bilder und Innenabstände der Karten passen sich gemeinsam an.

:::example {id="smart-components/pager/sizes" label="Zwei Größen"}
:::

## Verhalten

### Nachbarseiten oder nummerierte Seiten

Verwenden Sie einen Pager, um auf eine benachbarte Seite oder zum benachbarten Datensatz zu wechseln. Für lange Listen mit Seitenzahlen und wählbarer Seitengröße eignet sich die [Seitennavigation](/de/smart/navigation/pagination/). Einen Ablauf stellen Sie mit [Schritten](/de/smart/navigation/steps/) dar. Bildzähler und Punkte sind unter [Galerie](/de/smart/content/gallery/) und [Karussell](/de/smart/content/slider/) beschrieben.

### Wechsel zulassen

Vor jedem vom Benutzer ausgelösten Wechsel, auch über einen Link, sendet der Pager die abbrechbare Anforderung `sf-pager-navigate` mit `{direction, index, id, href}`. Die Richtung `direction` ist `prev`, `next` oder `go-to`. Der `index` bezeichnet die Position des Ziels in der Liste. Für Ziele aus `prev-href` oder `next-href` ist er `null`. Mit `preventDefault()` bleiben Besucher bei ungespeicherten Änderungen auf dem aktuellen Datensatz. Auch eine eigene Navigation kann so den Wechsel übernehmen.

:::example {id="smart-components/pager/validation" label="Wechsel zulassen"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

Im Modus `counter` öffnet sich ein Eintrag mit `href`, wenn der Wechsel zugelassen wird.

### Nach dem Wechsel

Wechselt ein Benutzer innerhalb von `items`, meldet `sf-pager-change` die Daten `{previous, current, complete, item}`. Ein Seitenwechsel über einen Link, ein Methodenaufruf oder ein von außen gesetzter Wert lösen dieses Ereignis nicht aus.

### Aktionen

Mit `prev()`, `next()` und `goTo({index})` wechseln Sie nach derselben abbrechbaren Anforderung wie bei einer Benutzeraktion. Diese Methoden lösen kein `sf-pager-change` aus. Sie melden `applied` oder `refused`. An einer Listengrenze, beim bereits aktuellen Eintrag oder bei abgebrochener Anforderung wird der Wechsel abgelehnt.

### Beschriftungen

Mit `label` benennen Sie den Navigationsbereich. Die deutsche Standardbeschriftung lautet „Benachbarte Seiten“. Mit `prev-label` und `next-label` ersetzen Sie „Zurück“ und „Weiter“.

### Darstellung

Der Pager verwendet die Farbrollen des Designs: `--sf-primary` für Links, `--sf-on-surface-variant` für Hinweise, `--sf-surface-card` für Karten und `--sf-outline-variant` für Kartenränder. Beim Überfahren des Rands mit dem Zeiger gilt `--sf-primary-outline`.

| Variable | Standardwert | Wirkung |
|:---|:---|:---|
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | Abstand zwischen Elementen |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | Hintergrund der Karte |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | Kartenrand |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | Eckenradius der Karte |
| `--sf-pager-link-color` | `var(--sf-primary)` | Titel in Karten und Zeilen |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | Richtungsangaben und Positionstext |

### Erste Darstellung

Bei Karten und Zeilen entstehen die Links aus den Zeichenfolgen der Einstellungen. Der Snapshot entspricht dem serverseitigen Markup. Die Links funktionieren vor dem Laden von JavaScript und behalten ihren Platz. Der Zähler reserviert anhand seiner Einstellungen Platz und kürzt zu langen Positionstext einzeilig mit einem Auslassungszeichen.

## Barrierefreiheit

- Die Komponente erzeugt ein `<nav>` mit dem Namen aus `label`.
- Links erhalten `rel="prev"` bzw. `rel="next"`. Ihre Namen enthalten Richtung und Zieltitel.
- Die Positionsangabe ist eine zurückhaltende Live-Region. Screenreader kündigen nach dem Wechsel die neue Position an.
- Die Pfeile des Zählers haben zugängliche Namen für den vorherigen und nächsten Datensatz. Der Symbollink führt zurück zur Liste.
- Wird am Listenende eine Schaltfläche deaktiviert, wandert der Fokus zur anderen Schaltfläche.
- `keys` lässt Pfeiltasten in Eingabefeldern unverändert und ignoriert bereits von anderen Komponenten verarbeitete Tasten. Bei Schreibrichtung von rechts nach links sind die Pfeile vertauscht.
- Bei aktivem `prefers-reduced-motion` entfallen Übergangsanimationen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `appearance` | Zeichenfolge | `cards` | `cards`, `row`, `steps`, `course`, `counter` | `cards`: Karten mit Titeln für „Zurück“ und „Weiter“. `row`: benachbarte Beitragstitel mit bis zu zwei Zeilen, mobil untereinander. `counter`: Position in der Gesamtliste mit `total`, `has-next`, Tastenkürzeln und `list-href`. Zwei ältere Modi sind bis zum 1. Januar 2027 verfügbar (Journaleintrag `value-pager-steps-course-retired`): `steps` zeigt „Zurück“, „Schritt 2 von 5“ und „Weiter“ im Assistenten (für den Assistenten selbst: `sf-wizard`); `course` zeigt Lektionspunkte und die nächste Lektion und wurde bisher in keinem Produkt eingesetzt. Für Bildzähler und Punkte dienen `sf-gallery` und `sf-slider`. |
| `size` | Zeichenfolge | `1` | `1/2`, `1` | Größenstufe der Schaltflächen. Textzeilen, Bilder und Karteninnenabstände folgen derselben Stufe. |
| `prev-href` | Zeichenfolge | leer | — | Adresse der vorherigen Seite bei Karten oder Zeilen. Zusammen mit dem Titel entsteht ein serverseitiger Link, der ohne Skript funktioniert. |
| `prev-title` | Zeichenfolge | leer | — | Titel der vorherigen Seite bei Karten oder Zeilen. Fehlen URL und Titel, dient der Eintrag aus `items` als Ziel. Andernfalls bleibt der Platz frei. |
| `next-href` | Zeichenfolge | leer | — | Adresse der nächsten Seite bei Karten oder Zeilen. |
| `next-title` | Zeichenfolge | leer | — | Titel der nächsten Seite bei Karten oder Zeilen. |
| `total` | Ganzzahl | `0` | ab 0 | Anzahl aller Datensätze. Der Zähler zeigt etwa „3 von 240“. Der nullbasierte Index `current` bezieht sich auf die Gesamtliste. Jenseits der geladenen `items` enthält die Anforderung den Zielindex zum Nachladen. Bei 0 gilt die Länge von `items`. Ist `has-next` gesetzt, bleibt die Gesamtzahl unbekannt. |
| `has-next` | boolesch | false | — | Kennzeichnet bei unbekanntem `total` weitere Datensätze. Bei `true` bleibt „Weiter“ verfügbar und der Zähler zeigt etwa „3 von vielen“. |
| `list-href` | Zeichenfolge | leer | — | Ursprüngliche Listen-URL mit Filtern und Seitenzahl. Ergänzt vor den Pfeilen einen Symbollink zurück zur Liste. |
| `label` | Zeichenfolge | leer | — | Name des Navigationsbereichs. Auf Deutsch standardmäßig „Benachbarte Seiten“. |
| `prev-label` | Zeichenfolge | leer | — | Beschriftung für die vorherige Seite. Auf Deutsch standardmäßig „Zurück“. |
| `next-label` | Zeichenfolge | leer | — | Beschriftung für die nächste Seite. Auf Deutsch standardmäßig „Weiter“. |
| `done-label` | Zeichenfolge | leer | — | Beschriftung zum Abschließen des letzten Schritts oder der letzten Lektion. Auf Deutsch standardmäßig „Fertig“. |
| `keys` | boolesch | false | — | Im Zähler wechseln Pfeil links und rechts sowie [ und ] zwischen Einträgen. Bei Schreibrichtung von rechts nach links wechseln die Pfeile ihre Richtung. Eingabefelder und bereits behandelte Tastendrücke sind ausgenommen. |
| `current` | Ganzzahl | `0` | ab 0 | Nullbasierter Index des aktuellen Eintrags in `items`. |
| `complete` | boolesch | false | — | Der Ablauf ist abgeschlossen: letzter Schritt erledigt oder Kurs bestanden (`steps`, `course`). |
| `items` | Array | `[]` | — | Geordnete Liste von Seiten, Schritten, Lektionen oder Datensätzen mit `{id, title, href?, meta?}`. `current` gibt die Position an. Übergabe als Eigenschaft oder serverseitig eingebetteter JSON-Block. `meta` enthält etwa die Lektionsdauer „6 Minuten“. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `prev()` | Objekt | Wechselt zum vorherigen Eintrag. Löst zuerst `sf-pager-navigate` aus. Bei Abbruch oder am ersten Eintrag wird der Wechsel abgelehnt. Es folgt kein Änderungsereignis (§8). |
| `next()` | Objekt | Wechselt zum nächsten Eintrag. Beim letzten Schritt oder der letzten Lektion beendet die Methode den Ablauf mit `direction: "finish"` und `complete: true`. Löst zuerst `sf-pager-navigate` aus und meldet keine Änderung (§8). Ablehnung am Ende oder bei Abbruch. |
| `goTo(args: object)` | Objekt | Wechselt nach derselben Anforderung zum Index innerhalb der Grenzen von `items`. Meldet keine Änderung. Beim aktuellen Eintrag oder bei Abbruch wird der Wechsel abgelehnt. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | Anforderung eines Wechsels von Seite, Schritt oder Datensatz. Mit Abbruch kann die Seite Eingaben prüfen oder die Navigation übernehmen. `index` ist die Zielposition in `items`, bei `finish` der aktuelle Index und bei Zielen aus `prev-href` oder `next-href` gleich `null`. Nach einer zugelassenen Linkanforderung folgt der Browser dem Link. |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | Meldet nach einer Benutzeraktion innerhalb von `items` die vorherige und aktuelle Position, den Abschluss und den aktuellen Eintrag. Aufrufe der Methoden und von außen gesetzte Werte lösen dieses Ereignis nicht aus (§8). |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-pager>`, Vertrag `smart.pager`, Version `1.4.7` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Benannter Navigationsbereich. Tab erreicht Links und Schaltflächen, Eingabe folgt einem Link. Eingabe oder Leertaste aktiviert eine Schaltfläche. Mit `keys` wechseln die Pfeiltasten zum benachbarten Datensatz. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/pager` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-pager` |

## Siehe auch

- [Seitennavigation](/de/smart/navigation/pagination/) wechselt anhand der Seitenzahl zwischen Listenseiten.
- [Schritte](/de/smart/navigation/steps/) zeigt Etappen ohne eigene Navigationsschaltflächen.
- [Inhaltsverzeichnis](/de/smart/navigation/contents/) verlinkt Abschnitte derselben Seite.
