---
title: "Beschreibungsliste"
description: "Stellt Fakten als Beschriftung und Wert dar, etwa Website-Übersichten, Serverinformationen und Aufgabenparameter."
---

# Beschreibungsliste

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

Die Beschreibungsliste stellt Fakten als Paare aus Beschriftung und Wert dar, etwa die Übersicht einer Website, Serverdaten, einen Datensatzkopf, Aufgabenparameter oder Lizenzangaben. Der Wert kann ein Link, ein Pfad in Festbreitenschrift mit Kopierschaltfläche oder eine Angabe mit Statussymbol und Erklärung sein. Die Liste zeigt Daten an, die der Seite bereits vorliegen. Sie lädt und speichert keine Werte.

Zum Bearbeiten direkt in der Ansicht verwenden Sie [Datensatzeigenschaften](/de/sets/view/properties/).

## Beispiel

:::example {id="smart-components/list-description/overview" label="Angaben zur Website" preview=sandbox log_console=true log_open=false}
:::

## Markup

Übergeben Sie die Zeilen als JSON-Block vom Server oder über die Eigenschaft `items`:

```html
<sf-list-description label="Angaben zur Website">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "Adresse", "value": "posuda.ru", "href": "https://posuda.ru/"},
      {"label": "Stammverzeichnis", "value": "/var/www/posuda/public", "mono": true, "copy": true},
      {"label": "Zertifikat", "value": "Gültig bis 12. Dezember", "status": "success",
       "hint": "Let's Encrypt, automatische Verlängerung"}
    ]}
  </script>
</sf-list-description>
```

Felder einer Zeile:

| Feld | | Bedeutung |
|:---|:---|:---|
| `label` | erforderlich | Beschriftung. Ohne sie erscheint die Zeile nicht. |
| `value` | | Wert als Text, ohne Markup. Zahlen bleiben unverändert, Listen werden mit Komma getrennt. |
| `id` | | Name der Zeile, den das Linkereignis liefert. |
| `mono` | | Festbreitenschrift für Pfade, Hashes oder Schlüssel. |
| `copy` | | Kopierschaltfläche hinter dem Wert. |
| `href` | | Macht den Wert zu einem Link. |
| `status` | | `success`, `warning`, `error` oder `info` setzt ein Statussymbol vor den Wert. Mit `neutral` oder leerem Wert erscheint kein Symbol. |
| `hint` | | Erklärung unter dem Wert. |

Die Beschriftungen stehen in einer eigenen Spalte, so breit wie die längste Beschriftung und höchstens `--sf-list-description-label-width` (40 %). Die Werte stehen daneben auf derselben Zeile. Wenn keine Überschrift vorhanden ist, benennt das Attribut `label` die Liste für Screenreader. Ohne Zeilen rendert die Komponente nichts.

## Varianten

### Anordnung

`layout` • Standardwert `auto` • [Referenz](#attribute)

`columns` verwendet immer zwei Spalten. Bei `stacked` steht die Beschriftung über dem Wert. `auto` nutzt Spalten, unterhalb von 24rem, etwa auf dem Smartphone oder in einer schmalen Seitenleiste, jedoch die Anordnung übereinander.

:::example {id="smart-components/list-description/layout" label="Anordnung" preview=sandbox}
:::

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`1/2` ist für Seitenleisten, `1` ist die normale und `2` die große Stufe. Davon hängen Beschriftung, Wert, Erklärung und Zeilenhöhe ab. Eine einzeilige Zeile ist so hoch wie ein gleich großes Feld.

:::example {id="smart-components/list-description/sizes" label="Größen 1/2, 1 und 2" preview=sandbox}
:::

### Trennlinien

`dividers` • standardmäßig deaktiviert • [Referenz](#attribute)

Eine feine Linie trennt die Zeilen bei längeren Listen oder Listen in einer Einstellungstabelle.

:::example {id="smart-components/list-description/dividers" label="Mit und ohne Trennlinien" preview=sandbox}
:::

### Lange Werte

`overflow` • Standardwert `wrap` • [Referenz](#attribute)

`wrap` bricht lange Werte um, auch Pfade und Hashes, ohne die Seite zu verbreitern. `truncate` hält den Wert in einer Zeile und kürzt ihn mit Auslassungspunkten. Der vollständige Text erscheint im Tooltip und wird an Ort und Stelle aufgeklappt, solange der Wert nach einem Klick oder nach `Tab` den Fokus hat.

:::example {id="smart-components/list-description/overflow" label="Umbruch und Auslassungspunkte" preview=sandbox}
:::

## Zustände

### Leerer Wert

`empty-text` • Standardwert „—“ • [Referenz](#attribute)

Bei einem leeren Wert zeigt die Zeile `empty-text` an. Sie hat weder einen Link noch eine Kopierschaltfläche.

:::example {id="smart-components/list-description/empty" label="Leere Werte" preview=sandbox}
:::

## Verhalten

### Link und Kopierschaltfläche

Ein Klick auf einen verlinkten Wert löst zuerst `sf-list-description-navigate` mit `{id, href}` aus. Ein eigener Router kann das Ereignis abbrechen und die Navigation übernehmen. Andernfalls wechselt der Browser zu `href`. Ein Klick mit Modifikatortaste oder mittlerer Maustaste öffnet das Ziel an anderer Stelle, ohne dieses Ereignis auszulösen. Im ersten Beispiel wird das Ereignis abgebrochen und im Protokoll angezeigt.

Die [Kopierschaltfläche](/de/smart/actions/copy-button/) ist eine Stufe kleiner als die Liste und mittig zur ersten Zeile des Werts ausgerichtet. Sie vergrößert die Zeilenhöhe nicht.

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## Barrierefreiheit

- Das Markup ist eine Beschreibungsliste `dl` mit `dt` für die Beschriftung und `dd` für den Wert. Screenreader nennen die Anzahl der Paare und ordnen Werte ihren Beschriftungen zu.
- Mit `label` wird die Liste als Gruppe mit diesem Namen gelesen.
- Der Status wird vor dem Wert vorgelesen. Das Symbol ist dekorativ.
- Die Schaltfläche zum Kopieren heißt „Kopieren: Beschriftung“.
- Die Liste selbst nimmt keinen Fokus an. Mit `Tab` erreichen Sie Links, Kopierschaltflächen und gekürzte Werte. Eingabe öffnet einen Link oder löst das Kopieren aus.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `label` | Zeichenfolge | leer | — | Name der Liste für Screenreader, wenn keine benennende Überschrift vorhanden ist. |
| `size` | Zeichenfolge | `1` | `1/2`, `1`, `2` | Bestimmt Größe von Beschriftung, Wert, Erklärung und Zeilenhöhe. `1/2` eignet sich für eine Seitenleiste. |
| `layout` | Zeichenfolge | `auto` | `auto`, `columns`, `stacked`, `grid` | `columns` ordnet Beschriftungen in einer Spalte bis maximal `--sf-list-description-label-width` und Werte daneben an. `stacked` stellt jede Beschriftung über ihren Wert. `auto` nutzt Spalten, bei 20rem und weniger sowie auf Smartphones unterhalb von `md` stehen die Werte darunter. In einer Seitenleiste ab 24rem stehen sie nebeneinander (C180 (3)). `grid` ist ein Raster für Datensatzübersichten. Die Beschriftungen stehen über den Werten. Pro Spalte sind mindestens 11rem erforderlich, maximal `columns` Spalten sind möglich. Der Wert hat eine Zeile mit Auslassungspunkten und steht vollständig in `title`. |
| `columns` | Zeichenfolge | `4` | `1`, `2`, `3`, `4` | Obergrenze der Spaltenzahl bei `layout="grid"`. Eine Spalte braucht mindestens 11rem. |
| `dividers` | Ja/Nein | nein | — | Feine Trennlinie zwischen den Zeilen. |
| `overflow` | Zeichenfolge | `wrap` | `wrap`, `truncate` | `wrap` bricht Werte beliebig um, auch Pfade und Hashes. `truncate` begrenzt den Wert auf eine Zeile mit Auslassungspunkten. Beim Überfahren oder Fokussieren sehen Sie den vollständigen Wert. |
| `empty-text` | Zeichenfolge | — | — | Text für einen leeren Wert, wenn der Eintrag keinen eigenen Text in `empty` angibt. Ohne Vorgabe erscheint „Nicht angegeben“ (englisch „Not set“). |
| `heading-level` | ganze Zahl | `3` | 2 bis 6 | Ebene der Abschnittsüberschriften in der Seitenstruktur. |
| `items` | Liste | `[]` | — | Einträge in Anzeigereihenfolge als `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}` und Abschnitte als `{type: "section", label, id?, action?}`. Übergabe als Eigenschaft oder als vom Server ausgegebener JSON-Block. `value` ist Text mit gleich breiten Ziffern oder, per Eigenschaft, ein DOM-Knoten oder Lit-Template aus dem Anzeigebereich des Felds. Kopierbar ist dessen Text. `slot` benennt einen Slot für eigene Wertdarstellung. Der Text in `value` bleibt zum Kopieren und für Kürzungshinweise erhalten. Eine eigene Darstellung hat kein `href`. Ist der Slot leer, erscheint der Werttext. Fehlen Text und Symbol, erscheint `empty` oder `empty-text` ohne Link, Kopierschaltfläche oder Status. `mono` nutzt Festbreitenschrift, `numeric` gleich breite Ziffern, `copy` eine stets sichtbare Kopierschaltfläche und `href` einen Link. `status` setzt ein Symbol vor den Wert (`success`, `warning`, `error`, `info`). Bei `neutral` und `none` erscheint kein Statussymbol. Mit `none` und einem eigenen Symbol ist dieses die einzige Markierung. `badge` rendert `sf-badge` in der Wertzeile (`{text, status \| scheme, icon?}`), `hint` eine Erklärung unter dem Wert und `help` ein `sf-help-mark` hinter der Beschriftung. `action` ergänzt einen Aktionslink nach dem Wert, etwa „Angeben“ bei einem leeren Wert (`{label, event?, href?}`). Er fordert `apply` an, mit `href` dagegen `navigate`. Der Abschnittstitel verwendet `heading-level`, seine Aktion steht am Ende der Kopfzeile. Alle Abschnitte teilen sich dieselbe Beschriftungsspalte. Ein Eintrag ohne Beschriftung wird übersprungen. |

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
| `sf-list-description-navigate` | `{ id: string, href: string }` | Ein Klick auf einen Wertlink oder eine Aktion mit `href` liefert `{id, href}`. Die Seite kann die Navigation abbrechen und selbst ausführen. Andernfalls folgt der Browser `href`. Ein Klick mit Modifikatortaste oder mittlerer Maustaste öffnet das Ziel an anderer Stelle, ohne das Ereignis auszulösen. |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | Eine Aktion am Eintrag oder Abschnitt ohne `href` wurde aktiviert. `action` ist der Ereignisname der Aktion (`edit` als Standard), `ids` und `id` identifizieren Eintrag oder Abschnitt, `kind` lautet `item` oder `section`. Die Seite führt die Aktion aus und gibt anschließend eine aktualisierte Liste vor. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-list-description>`, Vertrag `smart.list-description`, Version `1.4.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Gruppe gelesen. Empfohlen ist eine Beschriftung oder `aria-label`. `Tab` erreicht in Lesereihenfolge Abschnittsaktionen, Hilfemarkierungen, Wertlinks, Kopierschaltflächen, Aktionen einzelner Einträge und bei `overflow="truncate"` gekürzte Werte. Eingabe öffnet einen Link, kopiert oder führt die Aktion aus. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-description` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-description` |

## Siehe auch

- [Liste](/de/smart/content/list/) – Interaktive Zeilen mit Auswahl, Aktionen und Umbenennen.
- [Aufmerksamkeit erforderlich](/de/smart/feedback/list-attention/) – Probleme, die menschliches Eingreifen erfordern.
- Rezepte: [„Datensatzkarte“](/de/recipes/edit/record-card/), [„Bestellung aufgeben“](/de/recipes/edit/checkout/).
