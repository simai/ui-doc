---
title: "Website-Kopfzeile"
description: "Marke, Navigation, Links und Werkzeuge in einer Zeile anordnen. Bei schmaler Ansicht wechseln Navigation und Links in die Seitenleiste."
---

# Website-Kopfzeile

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

Die Kopfzeile erstreckt sich über die gesamte Containerbreite. Sie zeigt Marke, Navigation, Links und Werkzeuge in einer Zeile. Bei schmalen Ansichten öffnet die Menütaste eine Seitenleiste mit Navigation und Links. SIMAI nutzt diese Kopfzeile im Effektkatalog, auf Dokumentationsseiten und im Portal.

Die Kopfzeile bestimmt die Anordnung. Logo, Navigation, Suche sowie die Auswahl von Sprache, Farbschema und Farbe fügt die Website über SIMAI Framework-Komponenten in Slots ein.

## Beispiel

:::example {id="smart-components/site-header/overview" label="Website-Kopfzeile" preview=sandbox}
:::

## Markup

Die Marke gehört in `brand`, die Navigation in den Standard-Slot, Links in `actions` und Werkzeuge in `tools`. Die Kopfzeile verschiebt die vorhandenen Elemente an ihren Platz. Die Navigation kommt auf der Seite nur einmal vor und behält Ereignishandler und Zustand.

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="Bereiche">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="Farbschema"></sf-segmented>
</sf-header-site>
```

| Slot | Breite Ansicht | Schmale Ansicht |
|:---|:---|:---|
| `brand` | Am Anfang der Zeile | Bleibt in der Kopfzeile |
| Standard (`nav`) | Füllt den Platz hinter der Marke. Mit `navigation-align="center"` steht die Navigation mittig. | Steht senkrecht in der Seitenleiste |
| `actions` | Am Ende vor den Werkzeugen | Unter der Navigation in der Seitenleiste |
| `tools` | Am Zeilenende | Suche, Profil und andere Werkzeuge bleiben in der Zeile. Sprache (`sf-language`) und Farbschema (`theme-switch`) wandern in die Einstellungen unterhalb der Navigation. |
| `sheet` | Ausgeblendet | Am Ende der Seitenleiste |

- Verwenden Sie ein `<nav aria-label>` oder ein [Menü](/de/smart/navigation/menu/) mit `orientation="horizontal" collapse="none"`. Beim Einklappen ändert die Kopfzeile die `orientation` des Menüs, sodass die Einträge untereinander stehen.
- Dauerhaft verfügbare Werkzeuge wie Suche, Profil, Sprache, Farbschema (`<sf-segmented theme-switch>`) und Farbe gehören in `tools`. In der eingeklappten Zeile bleiben Menütaste, Marke, Suche und Profil sichtbar. In der Seitenleiste haben Sprache und Farbschema unter „Einstellungen“ jeweils eine eigene Zeile mit Auswahl. Beim Wechsel der Darstellung werden dieselben Elemente verschoben. Weniger wichtige Links in `actions` wechseln bei schmaler Ansicht in die Seitenleiste.
- Der Slot `sheet` enthält Inhalte nur für die Seitenleiste, etwa einen Dokumentationsbaum. Die Website kann ihn beim Ereignis `sf-header-site-opened` befüllen.

## Varianten

### Umbruchpunkt

`collapse` bestimmt, unter welcher Breite der Kopfzeile das Menü einklappt: `sm` (32 rem), `md` (44 rem), `lg` (60 rem, Standard) oder `xl` (72 rem). Mit `always` erscheint die Seitenleiste bei jeder Breite, mit `none` bleibt die Zeile ausgeklappt. Entscheidend ist die eigene Breite der Kopfzeile. Auch im breiten Fenster kann eine schmale Spalte, Karte oder Beispielansicht die Navigation einklappen. Die Menütaste lässt so Platz für die Sprachauswahl und weitere Werkzeuge. Bei voller Breite gelten dieselben Umbruchpunkte. Eine CSS-Containerabfrage steuert bereits die erste Darstellung ohne JavaScript.

Mit `auto` misst die Kopfzeile den Platz und passt die Zeile schrittweise an. Zuerst schrumpfen unterstützte Werkzeuge zu Symbolen (`sf-button` mit `shrink="icon"`). Danach wechseln einzelne Navigationseinträge ins Menü „Mehr“. Erst wenn auch ein einziger Eintrag neben „Mehr“ keinen Platz hat, erscheinen Menütaste und Seitenleiste. Bis das Skript geladen ist, behandelt CSS `auto` wie `md`.

:::example {id="smart-components/site-header/collapse" label="Umbruchpunkt" preview=sandbox}
:::

### Position der Menütaste

`menu-placement` • Standard: `inline-start` • [Attributreferenz](#attribute)

Menütaste und Seitenleiste befinden sich auf derselben Seite. Mit `inline-start` steht die Taste vor der Marke und die Leiste öffnet sich vom Zeilenanfang. Mit `inline-end` folgt die Taste auf die Werkzeuge und die Leiste öffnet sich vom Zeilenende. Bei Schreibrichtung von rechts nach links spiegeln sich beide Positionen.

:::example {id="smart-components/site-header/menu-placement" label="Menütaste am Anfang oder Ende" preview=sandbox}
:::

### Eigene Menütaste

`data-header-site`, `aria-controls` • [Methoden](#methoden)

Auch ein Bedienelement außerhalb der Kopfzeile kann die Seitenleiste öffnen, etwa „Katalog“ in der darunterliegenden Zeile. Setzen Sie an der Schaltfläche `data-header-site="toggle"` und in `aria-controls` die ID der Kopfzeile. Beim Betätigen schaltet die Leiste um und aktualisiert `aria-expanded` der Schaltfläche. Mit `data-header-site="open"` oder `"close"` ist die Aktion auf Öffnen oder Schließen beschränkt.

Solange die eigene Menütaste außerhalb der Seitenleiste sichtbar ist, blendet die Kopfzeile die eingebaute Menütaste aus. Damit gibt es nur einen Auslöser.

:::example {id="smart-components/site-header/own-toggle" label="Seitenleiste mit eigener Taste öffnen" preview=sandbox}
:::

### Größe und Anheften

`size` setzt die Größenstufe der Bedienelemente auf `1` (Standard) oder `1/2`. Die Zeilenhöhe ergibt sich aus einem Bedienelement dieser Stufe, dem Innenabstand `--sf-space-1` oben und unten und einem 1 px breiten Rahmen. Geben Sie eingesetzten Schaltflächen dieselbe `size`. Mit `sticky` bleibt die Zeile beim Scrollen am oberen Fensterrand.

:::example {id="smart-components/site-header/compact" label="Größe und Anheften" preview=sandbox}
:::

### Zentrierte Navigation

`navigation-align` positioniert die Navigation in der breiten Ansicht. `start` (Standard) stellt sie gleich hinter die Marke. Mit `center` liegt sie wie bei Docara mittig zwischen Marke und Werkzeugen. Sie bleibt exakt zentriert, solange beide Seiten Platz haben. Bei Bedarf weicht sie gerade so weit aus, dass nichts überlappt. Ist der Slot `actions` befüllt, liegt die Navigation mittig zwischen Marke und Links. CSS berechnet die Position bereits bei der ersten Darstellung ohne zusätzliche Messung. Für den Navigationsstil von Docara verwenden Sie ein [Menü](/de/smart/navigation/menu/#navigation-in-der-kopfzeile) mit `appearance="navigation"`.

:::example {id="smart-components/site-header/center" label="Navigation in der Zeilenmitte" preview=sandbox}
:::

## Verhalten

### Seitenleiste und Ereignisse

Standardmäßig öffnet sich die Seitenleiste vom Zeilenanfang vor einem abgedunkelten Hintergrund. Sie nutzt denselben Ebenenstapel von SIMAI Framework wie die [Schublade](/de/smart/overlays/drawer/) und der [modale Dialog](/de/smart/overlays/modal/). Nur die oberste Ebene verarbeitet Escape und Tab. Solange die Seitenleiste offen ist, lässt sich die darunterliegende Seite nicht scrollen.

Mit `open()`, `close({reason})` und `toggle()` steuern Sie die Seitenleiste per Code. Wenn Sie `sf-header-site-open` abbrechen, bleibt sie geschlossen. `sf-header-site-close` enthält den Grund: `close`, `escape`, `outside`, `cancelled` oder `api`.

Im Beispiel baut die Seite den Dokumentationsbaum beim ersten Öffnen der Seitenleiste im Slot `sheet` auf.

:::example {id="smart-components/site-header/sheet" label="Seitenleiste beim Öffnen befüllen" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

Ein Klick auf den abgedunkelten Hintergrund, die Schließen-Schaltfläche oder ein Link in der Seitenleiste schließt sie. Das geschieht auch, wenn die Breite den Wert von `collapse` überschreitet.

### Seitenabstände und Platzierung

Die seitlichen Abstände entsprechen `.container`. Setzen Sie `--sf-container-gutter` einmal für die gesamte Seite. Die Kopfzeile stellt `--sf-site-header-background-color`, `--sf-site-header-color`, `--sf-site-header-border-color`, `--sf-site-header-block-size`, `--sf-site-header-gap`, `--sf-site-header-tools-gap`, `--sf-site-header-brand-size`, `--sf-site-header-sheet-inline-size` und `--sf-site-header-z-index` bereit. Der Abstand zwischen Werkzeugen gilt auch zwischen Farbmuster und Zurücksetzen-Schaltfläche.

## Anwendung

### Suche, Sprache, Farbschema und Benutzermenü

Setzen Sie die Werkzeuge der Website in `tools`. Suche und Profil bleiben auch eingeklappt in der Zeile. Sprache und Farbschema erscheinen dann in den Einstellungen unter der Navigation. Im Beispiel sehen Sie von links nach rechts das Symbol für die [Suche](/de/smart/composite/search/), das Sprachmenü, die [Farbschemaauswahl](/de/components/tools/theme/) und einen [Avatar mit Benutzermenü](/de/smart/content/avatar/#benutzermenü). Alle haben wie die Kopfzeile die Größe `1/2`. Verkleinern Sie die Beispielansicht, um die Seitenleiste zu öffnen.

:::example {id="smart-components/site-header/tools" label="Werkzeuge der Website-Kopfzeile" preview=sandbox}
:::

## Barrierefreiheit

- Die Komponente rendert ein `<header>`. Außerhalb von `main`, `article`, `aside`, `nav` und `section` dient es als Banner-Landmark der Seite.
- Die Website liefert das Navigationselement `<nav>` mit `aria-label`. Die Kopfzeile ergänzt keine zweite Navigationshülle.
- Die Menütaste hat `aria-haspopup="dialog"`, `aria-controls` und `aria-expanded`. Die geöffnete Seitenleiste ist ein Dialog mit ihrem Titel (`label`) als Namen.
- Tab führt nacheinander zu Marke, Navigation, Links und Werkzeugen. Bei geöffneter Leiste bleibt der Fokus darin. Eingabe oder Leertaste auf der Menütaste öffnet die Leiste und fokussiert den Link der aktuellen Seite, ersatzweise den ersten Link. Escape schließt und bringt den Fokus zur Menütaste zurück.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `collapse` | Zeichenfolge | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | Unterhalb der gewählten Containerbreite (`sm` 32 rem, `md` 44 rem, `lg` 60 rem, `xl` 72 rem) wandern Navigation und Aktionen in die Seitenleiste und die Menütaste erscheint. `always` verwendet die Seitenleiste bei jeder Breite, `none` hält die Zeile ausgeklappt. Eine Containerabfrage steuert die erste Darstellung ohne JavaScript. Bei `auto` schrumpfen zuerst die Werkzeuge (etwa `sf-button` mit `shrink="icon"`). Danach verschiebt `sf-menu` mit `overflow="more"` Einträge ins Menü „Mehr“. Sobald kein Eintrag neben „Mehr“ Platz hat, erscheint die Seitenleiste. Die Anpassung erfolgt bei jeder Größenänderung in einem Durchgang vor der Darstellung. Vor dem Laden des Codes entspricht `auto` dem Wert `md`. Anschließend zeigt `data-fitted` an, dass die Messung vor dem Zeichnen erfolgt ist. |
| `fit` | boolesch | nein | — | Ab einem festen Umbruchpunkt (`sm`, `md`, `lg`, `xl`) passt sich die Zeile wie bei `auto` an (C371, C372). Zuerst schrumpfen Werkzeuge (`sf-button shrink="icon"`, `sf-language shrink="code"`), dann verlagert das Menü Einträge nach „Mehr“. Passt kein Eintrag mehr daneben, erscheinen Menütaste und Seitenleiste. Unter dem Umbruchpunkt klappt CSS die Zeile immer ein, auch vor dem Laden der Skripte. Oberhalb zeigt `data-fitted` eine Messung vor der Darstellung an. `auto`, `always` und `none` ignorieren `fit`. |
| `menu-placement` | Zeichenfolge | `inline-start` | `inline-start`, `inline-end` | Positioniert Menütaste und Seitenleiste zusammen am Zeilenanfang oder -ende. Am Anfang kommt die Menütaste zuerst, am Ende folgt sie den Werkzeugen. In Rechts-nach-links-Layouts spiegeln sich die Positionen. |
| `sticky` | boolesch | nein | — | Heftet die Zeile am oberen Fensterrand an. Anfangs bleibt sie flach. Sobald Inhalte darunter scrollen (`data-scrolled`), erhält sie den Schatten einer erhöhten Fläche. |
| `size` | Zeichenfolge | `1` | `1/2`, `1` | Bestimmt Zeilenhöhe und Größe von Menü- und Schließen-Schaltfläche. Eingesetzte Schaltflächen sollten dieselbe Größe erhalten. |
| `navigation-align` | Zeichenfolge | `start` | `start`, `center` | Positioniert die Navigation hinter der Marke oder mittig in der breiten Zeile. Bei Platzmangel nutzt sie den verbleibenden Raum ohne Überlappung. Eingeklappt wandert sie immer in die Seitenleiste. |
| `label` | Zeichenfolge | — | — | Titel und zugänglicher Name der Seitenleiste. Standard ist „Menü“ in der Seitensprache. |
| `menu-label` | Zeichenfolge | — | — | Name der Menütaste. Standard ist „Menü öffnen“ in der Seitensprache. |
| `close-label` | Zeichenfolge | — | — | Name der Schließen-Schaltfläche. Standard ist „Menü schließen“ in der Seitensprache. |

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
| `open()` | Objekt | Öffnet die Seitenleiste. Der Aufruf wird abgelehnt, wenn die Zeile ausgeklappt ist oder die Anwendung `sf-header-site-open` abbricht. |
| `close(args: object)` | Objekt | Schließt die Seitenleiste. Der Aufruf wird abgelehnt, wenn sie schon geschlossen ist oder die Anwendung `sf-header-site-close` abbricht. |
| `toggle()` | Objekt | Öffnet die geschlossene oder schließt die geöffnete Seitenleiste. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-header-site-open` | Leeres Objekt | Vor dem Öffnen. Wird das Ereignis abgebrochen, bleibt die Leiste geschlossen. |
| `sf-header-site-opened` | Leeres Objekt | Nach dem Öffnen. Hier können Sie nachgeladene Inhalte in `sheet` einsetzen. |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Vor dem Schließen. Nennt Schließen-Schaltfläche, Escape, Klick auf den Hintergrund, Abbruch oder API-Aufruf als Grund. Bei Linkauswahl oder Überschreiten des Umbruchpunkts lautet der Grund `api`. |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Nach dem Schließen, mit Angabe des Grundes. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-header-site>`, Vertrag `smart.header-site`, Version `1.17.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Für das eigene Szenario dokumentiert und geprüft, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Wird als Website-Kopfzeile angekündigt und setzt ihren Namen selbst. Tab führt durch Logo, Navigation, Links und Werkzeuge. Eingabe oder Leertaste auf der Menütaste öffnet die Seitenleiste, Escape schließt sie und bringt den Fokus zurück. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-site` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-site` |

## Siehe auch

- [Menü](/de/smart/navigation/menu/) stellt die Bereiche einer Website als Zeile oder Spalte dar.
- Die [Schublade](/de/smart/overlays/drawer/) verwendet denselben Ebenenstapel.
- Der [Seitenkopf](/de/smart/composite/page-header/) steht über dem Inhalt einer Anwendungsseite.
- Rezept: [Website-Kopfzeile](/de/recipes/navigate/site-header/).
