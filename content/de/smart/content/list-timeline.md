---
title: "Zeitleiste"
description: "Zeigt Ereignisse auf einer senkrechten Zeitachse nach Tagen gruppiert, etwa Aktivitäten, Audit-Protokolle oder einen Datensatzverlauf."
---

# Zeitleiste

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

Die Zeitleiste zeigt einen kurzen Verlauf von oben nach unten, etwa die letzten Aktivitäten auf einem Server, Prüfprotokolle, Datensatzänderungen, Benachrichtigungen oder den Verlauf einer Aufgabe. Ereignisse stehen auf einer senkrechten Linie mit Statusmarkierung, Titel, Zeit, Autor und einer Textzeile. Ereignisse eines Tages stehen unter der Tagesüberschrift. Am Ende kann „Mehr anzeigen“ weitere Einträge abrufen.

Für eine Unterhaltung oder ein Ausgabeprotokoll, das mit dem neuesten Eintrag unten beginnt, verwenden Sie den [Feed](/de/smart/content/list-feed/).

## Beispiel

:::example {id="smart-components/list-timeline/overview" label="Aktivitäten" preview=sandbox log_console=true log_open=false}
:::

## Markup

Übergeben Sie die Ereignisse als serverseitigen JSON-Block oder über `items` in der gewünschten Anzeigereihenfolge:

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "Website-Sicherung erstellt", "actor": "Aufgabenplanung",
       "text": "1,2 GB, 30 Tage gespeichert"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "Verwaltungsoberfläche aktualisiert", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

Felder eines Ereignisses:

| Feld | | Bedeutung |
|:---|:---|:---|
| `id` | erforderlich | Identifiziert das Ereignis. Eine bereits vorhandene `id` wird nicht erneut gezeigt. |
| `title` | erforderlich | Was geschah. |
| `time` | | Zeitpunkt nach ISO 8601 mit Offset (`2026-10-27T11:58:00+03:00`) oder in Millisekunden. Ohne Zeit gehört der Eintrag zum Tag des vorherigen Ereignisses. |
| `status` | | Farbe der Markierung: `success`, `warning`, `error` oder `info`, standardmäßig `neutral`. |
| `icon` | | Symbol anstelle des Punkts, etwa `add_circle` oder `system_update_alt`. |
| `actor` | | Name oder `{name, avatar, hue, system}`. Avatar und fett gesetzter Name stehen am Zeilenanfang. |
| `state` | | `done`, `current` oder `upcoming` zeigt das Ereignis als [Schritt](#schritte). |
| `text` | | Textzeile unter dem Titel. |
| `href` | | Macht den Titel zu einem Link. |

Die Anwendung bestimmt die Reihenfolge. Die Liste sortiert nicht. Neueste Einträge zuerst wie im Verlauf und älteste zuerst wie im Protokoll werden gleich gruppiert: Aufeinanderfolgende Ereignisse am selben Tag stehen unter einer gemeinsamen Überschrift.

## Varianten

### Nach Tagen gruppieren

`group` • Standardwert `day` • [Referenz](#attribute)

`day` bildet eine Überschrift je Tag in der Zeitzone der lesenden Person: „Heute“, „Gestern“, innerhalb einer Woche den Wochentag, danach das Datum. `none` ergibt eine einzige Liste, die `label` für den Screenreader benennt. `heading-level` bestimmt die Ebene der Tagesüberschriften, standardmäßig `3`. Die Tagesüberschrift nutzt die [Gruppenüberschrift](/de/smart/content/list/#gruppenüberschrift) des Listensystems mit denselben Klassen für eigenes Markup.

:::example {id="smart-components/list-timeline/group" label="Tagesgruppen und gemeinsame Liste" preview=sandbox}
:::

### Zeitangabe

`time-format`, `now` • Standardwert `relative` • [Referenz](#attribute)

`relative` zeigt zum Beispiel „vor 2 Minuten“, `exact` die genaue Uhrzeit wie „11:58“ und ohne Tagesgruppen auch das Datum. Der Tooltip beim Überfahren zeigt das genaue Datum und die Uhrzeit.

`now` legt den Bezugspunkt für relative Zeit und Tagesgruppen fest. Ohne Wert verwendet die Liste die lokale Uhr. Sie aktualisiert Zeiten einmal pro Minute und Tagesüberschriften um Mitternacht. Die Beispiele verwenden feste Bezugspunkte.

:::example {id="smart-components/list-timeline/time-format" label="Relative und genaue Zeitangabe" preview=sandbox}
:::

### Schritte

`state` am Ereignis • [Ereignisfelder](#markup)

Die Zeitleiste kann den Fortschritt etwa einer Bestellung, einer Website-Migration oder einer Dokumentenprüfung zeigen. `state` bestimmt ihn je Ereignis: `done` abgeschlossen, `current` aktuell und `upcoming` bevorstehend. Die Form der Markierung zeigt den Fortschritt, ihre Farbe den Status:

- Abgeschlossen: ausgefüllter Punkt in Akzentfarbe.
- Aktuell: derselbe Punkt mit einem schmalen Abstand zum umgebenden Ring.
- Bevorstehend: leerer Kreis mit dezentem Ring.

Mit `icon` folgt der Schritt denselben Regeln: ausgefüllter Kreis, Kreis im Ring oder leerer Kreis mit Symbol. `success`, `warning` oder `error` färbt die Markierung, ohne ihre Form zu ändern. Ein aktueller Schritt mit Warnung erscheint als gelber Punkt im Ring. Screenreader erkennen den aktuellen Schritt über `aria-current="step"`.

:::example {id="smart-components/list-timeline/steps" label="Schritte einer Bestellung und eines Website-Umzugs" preview=sandbox}
:::

### Dichte

`density` • Standardwert `normal` • [Referenz](#attribute)

Bei `normal` bricht der vollständige Text um und zwischen Ereignissen bleibt Abstand. `compact` beschränkt das Ereignis auf eine Zeile in der Höhe eines gleich großen Eingabefeldes und kürzt den Text mit Auslassungspunkten.

:::example {id="smart-components/list-timeline/density" label="Normale und kompakte Dichte" preview=sandbox}
:::

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`1/2` eignet sich für Seitenleisten, `1` ist normal und `2` groß. Die Stufe bestimmt Titel, Zeitangabe, Text und Markierung.

:::example {id="smart-components/list-timeline/sizes" label="Größen 1/2, 1 und 2" preview=sandbox}
:::

## Zustände

### Keine Ereignisse

`empty-text` • Standardwert „Noch keine Ereignisse“ • [Referenz](#attribute)

Ohne Ereignisse erscheint eine dezente Textzeile.

:::example {id="smart-components/list-timeline/empty" label="Leere Zeitleiste" preview=sandbox}
:::

### Nächste Seite laden

`has-more`, `loading` • [Referenz](#attribute)

Bei `has-more` erscheint unter dem letzten Ereignis die Schaltfläche „Mehr anzeigen“. Solange `loading` gesetzt ist, meldet sie den Ladevorgang und fordert keine weitere Seite an.

:::example {id="smart-components/list-timeline/more" label="Schaltfläche „Mehr anzeigen“" preview=sandbox}
:::

Im ersten Beispiel werden die nächsten Ereignisse unten angehängt. Danach verschwindet die Schaltfläche.

## Verhalten

### Nächste Seite

„Mehr anzeigen“ löst `sf-list-timeline-load-more` mit `{direction: 'after', after}` aus. `after` enthält die `id` des letzten sichtbaren Ereignisses. Die Anwendung setzt `loading`, hängt die nächste Seite an `items` an und entfernt `has-more` nach der letzten Seite.

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### Link im Titel

Ein Klick auf einen verlinkten Ereignistitel löst zuerst `sf-list-timeline-navigate` mit `{id, href}` aus. Ein eigener Router kann das Ereignis abbrechen und die Navigation übernehmen. Andernfalls folgt der Browser `href`. Im ersten Beispiel ist „Verwaltungsoberfläche aktualisiert“ verlinkt.

## Barrierefreiheit

- Die Tagesüberschriften folgen `heading-level`. Die Ereignisse eines Tages stehen in einer nummerierten Liste mit dieser Überschrift als Name.
- Der Status wird vorgelesen. Die Markierung ist dekorativ.
- Der genaue Zeitpunkt steht im `time`-Element.
- Neue Ereignisse kündigt die Liste nicht selbst an. Die Anwendung löst bei Bedarf eine Ansage aus.
- Mit `Tab` erreichen Sie Links und „Mehr anzeigen“. Eingabe öffnet einen Link und Eingabe oder Leertaste aktiviert die Schaltfläche.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `label` | Zeichenfolge | leer | — | Zugänglicher Name einer Liste ohne Tagesgruppen und ohne benennende Überschrift. |
| `group` | Zeichenfolge | `day` | `day`, `none` | `day` gruppiert Ereignisse nach dem Kalendertag in `time-zone` oder der Zeitzone der lesenden Person. Die Überschriften lauten „Heute“, „Gestern“, innerhalb einer Woche der Wochentag und anschließend das Datum. Die Tage folgen der Ereignisreihenfolge. `none` erzeugt eine einzige Liste. |
| `time-format` | Zeichenfolge | `auto` | `auto`, `relative`, `exact` | `auto` folgt `sf-time`: unter einer Tagesüberschrift immer die Uhrzeit, auch in der ersten Stunde, ohne Gruppen relative Angaben innerhalb des Schwellenwerts und später etwa „gestern, 19:40“ oder „5. November“. `relative` ist immer relativ, `exact` liefert mit Tagesüberschrift die Uhrzeit, sonst Datum und Uhrzeit. `sf-time` zeigt den vollständigen Zeitpunkt im Tooltip beim Überfahren und Fokussieren, sein `datetime` enthält den ISO-Zeitpunkt. |
| `time-zone` | Zeichenfolge | leer | — | IANA-Zeitzone der Ereignisse (`Europe/Moscow`), wenn die Website oder die lesende Person eine bekannte Zeitzone hat. Jedes `sf-time` übernimmt sie. Auch Tagesüberschriften, „heute“, „gestern“ und der Tageswechsel um Mitternacht richten sich danach. Ohne gültigen Wert gilt die Zeitzone der lesenden Person. |
| `now` | Zeichenfolge | leer | — | ISO-8601-Bezugspunkt für relative Zeiten und Tagesüberschriften, der an jedes `sf-time` weitergegeben wird. Ohne Wert gilt die lokale Uhr. `sf-time` aktualisiert relative Zeiten und die Liste aktualisiert um Mitternacht die Tagesüberschriften. |
| `collapse` | ganze Zahl | `5` | ab 0 | Überzählige aufeinanderfolgende Ereignisse desselben Autors und Typs an einem Tag werden in „N weitere“ zusammengefasst. Bleibt nur eines übrig, erscheint es direkt. Ein Klick klappt die Ereignisse an Ort und Stelle auf, setzt den Fokus auf das erste und kündigt das Aufklappen an. Ereignisse ohne Autor sowie Schritte bilden keine Serie. Mit 0 bleibt alles aufgeklappt. |
| `sticky-headings` | Ja/Nein | nein | — | Tagesüberschriften bleiben beim Scrollen mit deckendem Hintergrund sichtbar. |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Zeilenhöhe und Schriftgröße folgen der Stufe. Detailzeile, Kommentartext, Markierung (`.sf-featured-icon`) und Avatar sind kleiner. `1/2` eignet sich für Seitenleisten. |
| `heading-level` | ganze Zahl | `3` | 2 bis 6 | Ebene der Tagesüberschriften. |
| `has-more` | Ja/Nein | nein | — | Es gibt weitere Ereignisse. „Mehr anzeigen“ am Ende löst `sf-list-timeline-load-more` aus. |
| `loading` | Ja/Nein | nein | — | Die nächste Seite ist unterwegs: Die Schaltfläche zeigt, dass sie beschäftigt ist, und fordert nichts weiter an. Solange es keine Ereignisse gibt (erste Seite), stehen drei Platzhalterzeilen in der Liste und es wird „Wird geladen…“ angesagt, keine leere Zeile (1.7). |
| `empty-text` | Zeichenfolge | — | — | Dezenter Text einer leeren Liste. Ohne Vorgabe verwendet die Komponente ihre Standardübersetzung, auf Englisch „No events yet“. |
| `items` | Liste | `[]` | — | Ereignisse in Anzeigereihenfolge, neueste zuerst wie in einer Historie oder älteste zuerst wie in einem Protokoll, als `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`. `time` wird als ISO 8601 mit Offset oder als Millisekunden übergeben und von sf-time dargestellt. `actor` ist ein Name oder `{name, avatar?, hue?, system?}`, dargestellt mit einer sf-avatar-Zeile und fettem Namen am Satzanfang; bei einem Systemautor nur der Name. `status` (success, warning, error, info; standardmäßig neutral) tönt die Markierung: error, warning und success färben sie, info wird in Worten benannt. `icon` setzt ein Zeichen auf die Markierung (`.sf-featured-icon`), andernfalls gilt das Zeichen der Art (comment – chat_bubble, sms – phone_iphone), sonst ein Punkt. Die Art `comment` setzt `text` in einen Rahmen unter der Detailzeile. `note` (1.7) enthält Worte des Hosts zu einem beliebigen Ereignis (Grund einer Feldänderung) im selben Rahmen unter der Detailzeile. `state` (done, current, upcoming) zeigt Ereignisse als Schritte, bei current gilt `aria-current=step`. `change {label, before, after}` (oder die Liste `changes`) wird mit sf-change dargestellt. `href` verlinkt den Titel. `items` sind verschachtelte Ereignisse (dieselben Felder; IDs listenweit eindeutig; bis zu drei Ebenen): eingeklappt unter einer dezenten Aufklappzeile mit `summary`, sonst „N weitere Ereignisse“, und nach Aktivierung an Ort und Stelle eine Stufe kleiner dargestellt – Wegpunkte einer Route, Stationen einer Sendung, die Mitte eines langen Protokolls. `slot` benennt einen Slot des Elements: Inhalte des Hosts unter der Detailzeile des Ereignisses (Kurierkarte, Schaltflächen). Übergabe als Eigenschaft oder vom Server geschriebene JSON-Insel; die nächste Seite hängt der Host daran an. Ein Ereignis ohne ID oder Titel oder mit bereits vorhandener ID wird übersprungen. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | Ein Ereignistitel wurde als Link aktiviert. Ein eigener Router kann das Ereignis abbrechen und selbst navigieren. Andernfalls folgt der Browser `href`. Mit Modifikatortaste oder mittlerer Maustaste öffnet der Browser das Ziel an anderer Stelle ohne Anfrage. |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | „Mehr anzeigen“ wurde aktiviert. `direction` lautet `after`, `after` ist die `id` des letzten Ereignisses. Die Anwendung setzt `loading`, hängt die nächste Seite an `items` an und entfernt `has-more` nach der letzten Seite. |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | „N weitere“ wurde aktiviert. Die Ereignisse werden eingeblendet und das erste erhält den Fokus. `detail` enthält die ID des ersten zuvor eingeklappten Ereignisses (`run`), deren IDs (`ids`) und Anzahl (`count`). Das Ereignis braucht keine Antwort, kann der Anwendung aber als Signal zum späteren Nachladen dienen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-list-timeline>`, Vertrag `smart.list-timeline`, Version `1.7.0` |
| Auslieferung | Framework-Ausgabe `ui-87018fb0417e` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Liste gelesen. Empfohlen ist eine Beschriftung oder `aria-label`. `Tab` erreicht in Lesereihenfolge Titellinks, `sf-time` mit Tooltip, „N weitere“ und „Mehr anzeigen“. Eingabe öffnet Links. Eingabe oder Leertaste aktiviert Schaltflächen. Escape schließt den Tooltip. |
| Quelle | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| Klassenregel | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## Siehe auch

- [Feed](/de/smart/content/list-feed/) – Einträge mit dem neuesten Eintrag unten.
- [Liste](/de/smart/content/list/) – Zeilen mit eigenen Aktionen.
- Rezepte: [„Datensatzkarte“](/de/recipes/edit/record-card/), [„Übersicht mit Kacheln“](/de/recipes/notify/dashboard/), [„Bestell- oder Anfragestatus“](/de/recipes/progress/order-status/).
