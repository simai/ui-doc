---
title: "Zeitangabe"
description: "Formatiert Zeitpunkte passend zum Kontext. Zeigt etwa „vor 28 Minuten“, eine Uhrzeit oder ein Datum und gibt den genauen Zeitpunkt im Tooltip an."
---

# Zeitangabe

:badge[sf-time]{variant=outline scheme=on-surface size=1/2} :badge[1.8.4]{variant=outline scheme=on-surface size=1/2}

Die Komponente zeigt Zeitpunkte in einer Form an, die zum Kontext passt. In der ersten Stunde steht etwa „vor 28 Minuten“, für heute eine Uhrzeit, für gestern „gestern, 19:40“, für das laufende Jahr Tag und Monat und für frühere Jahre das Jahr. Der Tooltip zeigt das genaue Datum mit Uhrzeit beim Überfahren und beim Fokussieren mit `Tab`. Verwenden Sie die Zeitangabe für Nachrichten, den Bearbeitungszeitpunkt in einem Datensatz, Protokollspalten, Dateiversionen und Benachrichtigungen. SIMAI Framework verwendet überall dieselben Formate in der Sprache der Seite.

## Beispiel

:::example {id="smart-components/time/overview" label="Fünf Zeitpunkte mit demselben Bezugspunkt" preview=sandbox}
:::

## Markup

Übergeben Sie den Zeitpunkt in `datetime` als ISO-8601-Angabe mit Zeitzonenoffset oder in Millisekunden. Die Komponente rendert ein `<time>`-Element, dessen `datetime` den exakten Zeitpunkt enthält, während der Text zum Kontext passt:

```html
<p>Anfrage eröffnet <sf-time datetime="2026-11-09T14:32:00+03:00">14:32</sf-time></p>
```

Der Server gibt im Element denselben Text aus, den die Komponente später rendert. Der Text hält vor dem Laden des Codes den Platz frei. Die Komponente ersetzt ihn beim ersten Rendern im selben Frame, ohne die Zeile zu verschieben. Ein leeres Element hält nur die Breite von „00:00“ frei. Die Breite von Datum oder „vor 5 Minuten“ kann nur der vom Server ausgegebene Text sichern.

Ein ungültiges Datum in `datetime` blendet den Inhalt aus und setzt das Attribut `data-empty`.

## Varianten

### Format

`format` • Standardwert `auto` • [Referenz](#attribute)

- `auto` verwendet innerhalb des Schwellenwerts eine relative Angabe („vor 28 Minuten“, unter einer Minute „gerade eben“, zukünftig „in 20 Minuten“). Für heute steht die Uhrzeit („14:32“) oder „heute, 18:00“ für eine spätere Uhrzeit. Gestern und morgen erscheinen als „gestern, 19:40“ und „morgen, 10:00“. Im laufenden Jahr verwendet das Format Tag und Monat („5. November“), für frühere Jahre das Datum mit Jahr.
- `time` zeigt nur die Uhrzeit, etwa in einer Gruppe mit bereits genanntem Datum.
- `date` zeigt Tag und Monat sowie das Jahr, wenn es vom aktuellen abweicht.
- `datetime` zeigt den vollständigen Zeitpunkt. Ein Tooltip ist überflüssig.
- `relative` zeigt immer eine relative Angabe, etwa um Aktualität auszudrücken.

Vermeiden Sie relative Zeitangaben in Tabellen und Protokollen. „Vor 3 Tagen“ lässt sich beim Lesen schlecht vergleichen oder sortieren. Deshalb nutzt `auto` relative Angaben standardmäßig nur in der ersten Stunde.

:::example {id="smart-components/time/formats" label="Fünf Formate für einen Zeitpunkt" preview=sandbox}
:::

### Schwellenwert

`threshold` • Standardwert `PT1H` • [Referenz](#attribute)

Für `auto` bestimmt eine ISO-8601-Dauer, wie lange die Zeitangabe relativ bleibt. `PT1H` entspricht einer Stunde, `PT15M` 15 Minuten und `P1D` einem Tag. Danach zeigt `auto` die Uhrzeit oder das Datum an.

:::example {id="smart-components/time/threshold" label="Schwellenwerte von einer Stunde und 15 Minuten" preview=sandbox}
:::

### Tooltip

`tooltip` • Standardwert `auto` • [Referenz](#attribute)

Bei `auto` ergänzt ein Tooltip das vollständige Datum mit Uhrzeit, wenn der angezeigte Text gekürzt ist. Sie öffnen ihn durch Überfahren oder Fokussieren mit der Tastatur und schließen ihn mit `Escape`. `none` blendet den Tooltip aus, etwa bei einem Datum als Tagesüberschrift oder wenn der Kontext den Zeitpunkt bereits vollständig nennt. Bewegen Sie den Zeiger im Beispiel auf die Zeitangabe.

Der Tooltip nennt die Zeitzone, etwa „13. November 2026 um 19:40, Moskau (UTC+3)“. `time-zone` legt sie als IANA-Bezeichner wie `Europe/Moscow` fest, wenn das Produkt die Zeitzone aus dem Benutzerprofil kennt. „Heute“, „gestern“ und „morgen“ richten sich dann nach den Kalendertagen dieser Zone. Standardmäßig gilt die Zeitzone der lesenden Person.

:::example {id="smart-components/time/tooltip" label="Mit und ohne Tooltip" preview=sandbox}
:::

## Verhalten

### Aktueller Zeitpunkt und Aktualisierung

`now` • Standardwert leer • [Referenz](#attribute)

Ohne `now` verwendet die Komponente die Uhr der lesenden Person. Sie aktualisiert relative Angaben einmal pro Minute und wechselt um Mitternacht von „heute“ zu „gestern“. Beim Verlassen der Seite stoppt die Aktualisierung. `now` legt den aktuellen Zeitpunkt für Tests und Dokumentation ausdrücklich fest. Die übrigen Beispiele auf dieser Seite verwenden den Wert, damit sich ihre Zeitangaben nicht ändern. Im folgenden Beispiel gilt der Zeitpunkt, zu dem Sie die Seite öffnen. Nach einer Minute wechselt der Text von selbst.

:::example {id="smart-components/time/live" label="Zeitangabe ohne now" preview=sandbox}
:::

## Verwendung

### Im Text

Die Zeitangabe steht in einer Zeile und übernimmt Schriftart, Größe und Farbe aus ihrem Kontext. In einer dezenten Infozeile bleibt sie dezent, in einer Überschrift folgt sie deren Stil. Die Ziffern sind gleich breit und ein Zeitpunkt wird nicht umgebrochen. So bleibt eine Zeitspalte bündig und „14:32“ steht zusammen. Innerhalb eines Links oder einer Schaltfläche erhält das umgebende Element den `Tab`-Fokus. Durch Überfahren bleibt der Tooltip erreichbar.

:::example {id="smart-components/time/inline" label="In einer Überschrift, einer Infozeile und einem Link" preview=sandbox}
:::

### Datum einer Seite

Verwenden Sie für das Änderungsdatum einer Dokumentationsseite `format="date"` mit Tooltip, etwa „Aktualisiert am 11. November“. Der Tooltip zeigt beim Überfahren oder mit der Tastatur den vollständigen Zeitpunkt und die Zeitzone an. Der Server gibt das Datum im Element aus, damit die Zeile sich beim Laden nicht verschiebt.

:::example {id="smart-components/time/page-date" label="Änderungsdatum einer Seite" preview=sandbox}
:::

## Barrierefreiheit

- Beim `<time>`-Element gibt `datetime` den genauen Zeitpunkt an. Der Text richtet sich nach dem Kontext.
- Der Tooltip beschreibt den Zeitpunkt (`aria-describedby`). Ein Screenreader liest zunächst den Text und anschließend die vollständige Zeitangabe. Ein `title`-Attribut fehlt, da es über die Tastatur und für viele Screenreader nicht erreichbar ist.
- Eine allein stehende Zeitangabe mit Tooltip hat einen `Tab`-Stopp. `Escape` schließt den Tooltip. In einem Link oder einer Schaltfläche bekommt das umgebende Element den Fokus.
- In einer Liste, einem Feed und einer Tabellenzelle hat die Zeitangabe keinen eigenen `Tab`-Stopp. Der vollständige Zeitpunkt steht im visuell ausgeblendeten Text der Zeile und wird zusammen mit ihr vorgelesen.
- Die Komponente vermeidet mehrdeutige Kürzel. Ein Screenreader könnte etwa „5m“ als „fünf Meter“ vorlesen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `datetime` | Zeichenfolge | leer | — | Zeitpunkt nach ISO 8601 mit Offset (`2026-11-09T14:32:00+03:00`) oder in Millisekunden. Ohne gültiges Datum rendert das Element keinen Inhalt. |
| `format` | Zeichenfolge | `auto` | `auto`, `time`, `date`, `datetime`, `relative` | `auto` zeigt innerhalb des Schwellenwerts relative Angaben, für weniger als eine Minute in der Vergangenheit etwa „gerade eben“, in der Zukunft „jetzt“. Es gibt keine Sekundenangaben. Für heute steht die Uhrzeit oder „heute, 14:00“, für gestern „gestern, 19:40“, für morgen „morgen, 10:00“, für spätere Tage Datum und Uhrzeit („17. November, 10:00“), für das laufende Jahr Tag und Monat („5. November“) und für frühere Jahre das Datum mit Jahr („30. Dezember 2025“). `time` zeigt nur die Uhrzeit, `date` das Datum mit Jahr bei einem abweichenden Jahr, `datetime` den vollständigen Zeitpunkt und `relative` immer eine relative Angabe. `Intl` liefert die Wörter in der Sprache der Seite, etwa „gestern, 19:40“ auf Deutsch. „Gerade eben“ kommt aus der Komponente (eingebaut für Russisch und Englisch, durch das Produkt ergänzbar). Ohne registrierten Eintrag nutzt die Komponente das lokalisierte „jetzt“. |
| `now` | Zeichenfolge | leer | — | Bezugspunkt für `auto` und `relative` nach ISO 8601. Standardmäßig gilt die Uhr der lesenden Person, und das Element aktualisiert sich bei Textänderungen („vor 1 Minute“ → „vor 2 Minuten“), am Schwellenwert und um Mitternacht. Ein einzelner Timer bedient die Seite und pausiert, solange sie ausgeblendet ist. Einen festen Zeitpunkt nutzen Tests und Dokumentation. |
| `threshold` | Zeichenfolge | `PT1H` | — | ISO-8601-Dauer, für die `auto` relative Angaben verwendet (`PT1H`, `PT15M`, `P1D`). Danach zeigt `auto` Uhrzeit oder Datum. |
| `time-zone` | Zeichenfolge | leer | — | Zeitzone als IANA-Bezeichner (`Europe/Moscow`), wenn das Produkt sie aus dem Profil kennt. Ist der Wert leer oder dem Browser unbekannt, gilt die Zeitzone der lesenden Person. Der Tooltip nennt die Zone in jedem Fall („…, Moskau (UTC+3)“). „Heute“, „gestern“ und „morgen“ richten sich nach dem Kalendertag in dieser Zone (C183 (3)). |
| `tooltip` | Zeichenfolge | `auto` | `auto`, `none` | `auto` ergänzt bei abgekürzter Anzeige Datum, Uhrzeit und Zeitzone („13. November 2026 um 19:40, Moskau (UTC+3)“) beim Überfahren und bei Tastaturfokus. Escape schließt den Tooltip. Eine allein stehende Zeitangabe hat einen `Tab`-Stopp. In Links, Schaltflächen, Listeneinträgen, Feeds und Tabellenzellen entfällt er. Der vollständige Zeitpunkt steht dann im ausgeblendeten Text der Zeile und wird gemeinsam mit ihr vorgelesen (C183 (2)). Mit `none` gibt es weder Tooltip noch `Tab`-Stopp, etwa für ein Datum in einer Tagesüberschrift oder wenn der vollständige Zeitpunkt bereits genannt wird. |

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

Die Komponente löst keine eigenen Ereignisse aus. Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-time>`, Vertrag `smart.time`, Version `1.8.4` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Rolle `time`. Empfohlen ist eine Beschriftung oder `aria-label`. Außerhalb von Links oder Schaltflächen erreicht `Tab` die Zeitangabe mit Tooltip und zeigt den genauen Zeitpunkt. `Escape` schließt den Tooltip. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/time` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-time` |

## Siehe auch

- [Zeitleiste](/de/smart/content/list-timeline/) – Ereignisse mit einer eigenen Zeitangabe.
- [Änderungsanzeige](/de/smart/content/change/) – Stellt bisherige und neue Werte gegenüber.
- [Tooltip](/de/smart/feedback/tooltip/) – Die Zeitangabe zeigt bei Fokus und beim Überfahren einen Tooltip.
