---
title: "Änderungsanzeige"
description: "Stellt frühere und neue Feldwerte im Satz, in einer Liste oder in zwei aufklappbaren Blöcken gegenüber."
---

# Änderungsanzeige

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

Die Änderungsanzeige stellt den bisherigen und den neuen Wert eines Feldes gegenüber, etwa „Verpackt → An den Versand übergeben“. Der alte Wert erscheint in einer dezenten Farbe, der neue in der normalen Textfarbe und halbfett. Auf Abzeichen und Durchstreichungen verzichtet die Komponente. Zwei Abzeichen würden die Zeile unruhig machen, und Durchstreichen würde einen Fehler oder eine Löschung nahelegen. Ein fehlender Wert erscheint als „leer“. Verwenden Sie die Anzeige in einer Zeitleiste, in der Spalte „Änderung“ eines Protokolls, in Benachrichtigungen oder im Versionsverlauf.

## Beispiel

:::example {id="smart-components/change/overview" label="Im Satz und als Liste" preview=sandbox}
:::

## Markup

Für ein einzelnes Feld geben Sie die Werte in `before` und `after` und den Feldnamen in `label` an:

```html
<p>Anna Keller hat den Status geändert
  <sf-change label="Status" before="Verpackt" after="An den Versand übergeben"></sf-change></p>
```

Für mehrere Felder derselben Aktualisierung übergeben Sie eine Liste mit `{label, before, after}` in `changes`. Im Attribut steht sie als JSON, im Skript als Eigenschaft. Zahlen erscheinen als Text, `null` und leere Zeichenfolgen als „leer“.

```html
<sf-change layout="list"
  changes='[{"label":"Gewicht","before":"4,2 kg","after":"4,6 kg"},
            {"label":"Lager","before":"Berlin-Nord","after":"Berlin-Süd"}]'></sf-change>
```

Wenn nichts anzuzeigen ist, rendert das Element keinen Inhalt und erhält das Attribut `data-empty`.

## Varianten

### Im Satz

`layout` • Standardwert `inline` • [Referenz](#attribute)

`inline` setzt das Wertepaar in einen Satz. Der Pfeil bleibt beim ersten Wort des neuen Werts und steht dadurch nie allein am Zeilenende. Kurze Werte wie „4,6 kg“, Telefonnummern oder Namen bleiben in einer Zeile. Längere Werte brechen wie normaler Text um. Mit `show-label` steht der Feldname vor dem Paar, etwa „Verantwortlich: …“. Das passt in Tabellenzellen oder Benachrichtigungen. Lassen Sie das Attribut weg, wenn der Satz das Feld bereits nennt.

:::example {id="smart-components/change/inline" label="Im Satz und mit Feldname" preview=sandbox}
:::

### Als Liste

`layout` • Standardwert `inline` • [Referenz](#attribute)

`list` zeigt mehrere Felder derselben Aktualisierung. Die Breite der ersten Spalte richtet sich nach der längsten Beschriftung. Daneben stehen die Wertepaare. Unterhalb von 24rem steht jede Beschriftung über ihrem Wertepaar.

:::example {id="smart-components/change/list" label="Vier Felder einer Aktualisierung" preview=sandbox}
:::

### Langer Text

`reveal` • Standardwert `auto` • [Referenz](#attribute)

Bei mehr als 80 Zeichen erscheint der Wert nicht im Satz. „Änderungen anzeigen“ blendet an Ort und Stelle die Blöcke „Vorher“ und „Nachher“ ein. „Änderungen ausblenden“ schließt sie wieder. Mit `reveal="none"` bleibt das Wertepaar immer im Satz.

:::example {id="smart-components/change/long" label="Aufklappbare Blöcke und inline" preview=sandbox}
:::

## Verwendung

### Änderung bestätigen

Die [Änderungsbestätigung](/de/smart/actions/confirm-change/) stellt die bisherigen und vorgesehenen Werte mit derselben Komponente gegenüber. Eine ausstehende Änderung sieht deshalb genauso aus wie eine bereits vollzogene Änderung in der Zeitleiste.

:::example {id="smart-components/change-confirm/overview" label="Änderung mit ausstehender Antwort" preview=sandbox}
:::

## Barrierefreiheit

- Der Pfeil ist dekorativ (`aria-hidden`). Zwischen den Werten steht ein ausgeblendetes Wort. Ein Screenreader liest beispielsweise „Verpackt zu An den Versand übergeben“.
- Die Liste verwendet eine Beschreibungsliste (`dl`). Der Feldname ist der Begriff, das Wertepaar die Beschreibung.
- Die Schaltfläche meldet mit `aria-expanded`, ob die Blöcke geöffnet sind, und verweist mit `aria-controls` auf sie. Die Blöcke heißen „Vorher“ und „Nachher“.
- Ein fehlender Wert wird als „leer“ vorgelesen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `before` | Zeichenfolge | leer | — | Bisheriger Wert als Text. Fehlt er, wird „leer“ vorgelesen. Nur als Attribut (C279), denn `element.before` ist die native Browsermethode von `ChildNode`. Im Skript und in serverseitigem `data-sf-settings` übergeben Sie `changes`, auch bei nur einer Änderung. Gibt die Serverkonfiguration `before` direkt an, überspringt sie es mit einer Konsolenwarnung. |
| `after` | Zeichenfolge | leer | — | Neuer Wert als Text. Fehlt er, wird „leer“ vorgelesen. Nur als Attribut (C279), denn `element.after` ist die native Browsermethode von `ChildNode`. Im Skript und in serverseitigem `data-sf-settings` übergeben Sie `changes`, auch bei nur einer Änderung. Gibt die Serverkonfiguration `after` direkt an, überspringt sie es mit einer Konsolenwarnung. |
| `label` | Zeichenfolge | leer | — | Feldname, etwa „Status“. Er steht nur mit `show-label` vor dem Wertepaar. In `layout="list"` trägt jede Änderung ihren eigenen Feldnamen als Begriff. |
| `show-label` | Ja/Nein | nein | — | Stellt etwa „Status: “ vor das Wertepaar, zum Beispiel in Tabellenzellen oder Benachrichtigungen. Ist das Feld im Satz bereits benannt, ist das Attribut überflüssig. |
| `layout` | Zeichenfolge | `inline` | `inline`, `list` | `inline` setzt „Verpackt → An den Versand übergeben“ in einen Satz und hält den Pfeil am neuen Wert. `list` liefert eine Beschreibungsliste mit einer Spalte für Feldnamen. Bei weniger als 24rem stehen die Namen über den Wertepaaren. |
| `reveal` | Zeichenfolge | `auto` | `auto`, `none` | `auto` ersetzt in `layout="inline"` bei mehr als 80 Zeichen die Werte durch „Änderungen anzeigen“, womit sich „Vorher“ und „Nachher“ öffnen lassen. `none` lässt das Wertepaar im Satz. |
| `changes` | Liste | `[]` | — | Änderungen derselben Aktualisierung als Liste mit `{label, before, after}` für `layout="list"`. Übergabe als Eigenschaft, in einem serverseitigen JSON-Block oder als JSON im Attribut `changes`. Zahlen erscheinen als Text, `null` und leere Zeichenfolgen als „leer“. Bei `layout="inline"` ohne `before` und `after` liefert die erste Änderung das Wertepaar. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.
`before` und `after` gibt es nur als Attribute. Im Skript verwenden Sie die Eigenschaft `changes`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Komponente löst keine eigenen Ereignisse aus. Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-change>`, Vertrag `smart.change`, Version `1.2.5` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft, in Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Details unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Keine eigene Screenreader-Rolle. Empfohlen ist ein Feldname oder ein `aria-label`. Sind lange Werte eingeklappt, erreicht `Tab` die Schaltfläche „Änderungen anzeigen“. `Enter` oder die Leertaste zeigt die Werte an oder blendet sie aus. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/change` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-change` |

## Siehe auch

- [Zeitangabe](/de/smart/content/time/) – Zeitpunkt der Änderung.
- [Zeitleiste](/de/smart/content/list-timeline/) – Ereignisse auf einer Zeitachse mit Datum.
- [Änderungsbestätigung](/de/smart/actions/confirm-change/) – Änderung, die noch angenommen werden muss.
