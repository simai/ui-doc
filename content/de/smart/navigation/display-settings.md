---
title: "Anzeigeeinstellungen"
description: "Textgröße, Farbschema, Abstände, Bilder und Bewegung für die gesamte Website einstellen."
---

# Anzeigeeinstellungen

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Besucher können den Text vergrößern, das Farbschema wechseln, Abstände erweitern, Bilder in Graustufen anzeigen oder ausblenden und Animationen anhalten. Das hilft, wenn die Geräteeinstellungen allein nicht ausreichen. Das Panel speichert die Auswahl. Der Kern von SIMAI Framework wendet sie auf der gesamten Website an, auch auf Seiten ohne Panel. Schulen, Bibliotheken oder Behörden können damit eine Ansicht für Sehbehinderte anbieten. Welche Rolle die Einstellungen für die Barrierefreiheit spielen, erfahren Sie unter [Anzeigeeinstellungen](/de/guide/accessibility/display-settings/).

## Beispiel

Die Beispielseite einer Bibliothek enthält eine Kopfzeile, Nachrichten, Meldungen, Karten, eine Tabelle, ein Formular und Code. Öffnen Sie über der Kopfzeile die „Ansicht für Sehbehinderte“. Vergrößern Sie den Text mit A+, wählen Sie größere Abstände oder blenden Sie Bilder aus. Die Einstellung wirkt auf die ganze Seite. Mit `Escape` schließen Sie das Panel. Den Code finden Sie auf der Registerkarte JavaScript.

:::example {id="smart-components/display-settings/overview" label="Bibliotheksseite mit Panel über der Kopfzeile" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

Der Rahmen der Dokumentation übernimmt die Dokumentationsfarben und überlagert damit die Farbschemata des Beispiels. Auf Ihrer Website gilt das gewählte Schema für Text, Ränder, Schaltflächen, Markierungen und Links.

## Markup

```html
<sf-display-settings label="Ansicht für Sehbehinderte"></sf-display-settings>
```

- `label` legt die Beschriftung der Schaltfläche und den Namen des Panels fest. Die Standardbeschriftung lautet „Anzeigeeinstellungen“. Verwenden Sie bei Bedarf einen vertrauten Namen wie „Ansicht für Sehbehinderte“.
- Das Panel speichert die Einstellungen im Browser. Der Framework-Kern übernimmt sie automatisch auf jeder Seite.

## Varianten

### Schaltfläche oder offenes Panel

`layout` • Standardwert `disclosure` • [Attributreferenz](#attribute)

| Wert | Einsatz |
|:---|:---|
| `disclosure` | Schaltfläche in der Kopf- oder Fußzeile. Das Panel klappt darunter auf. |
| `panel` | Ständig sichtbares Panel ohne Schaltfläche, etwa auf einer Einstellungsseite oder in der Fußzeile. |

:::example {id="smart-components/display-settings/panel" label="Offenes Panel auf der Seite" preview=sandbox}
:::

### Schrift und Links

`show-font`, `show-links` • standardmäßig deaktiviert • [Attributreferenz](#attribute)

Sie können zwei weitere Gruppen aktivieren. Unter „Schrift“ stehen die Schriftart der Website, eine serifenlose Schrift und eine Serifenschrift zur Wahl. Unter „Links“ lassen sich Links unterstreichen. In einem aktiven Farbschema sind Links immer unterstrichen.

:::example {id="smart-components/display-settings/extra" label="Schrift- und Linkoptionen" preview=sandbox}
:::

## Verhalten

### Einstellungen im Panel

| Gruppe | Auswahl |
|:---|:---|
| Text | 100 %, 125 %, 150 %, 175 % oder 200 % der im Browser eingestellten Textgröße. Die Browsereinstellung bleibt die Bezugsgröße. |
| Farbe | Websitefarben, Schwarz auf Weiß, Weiß auf Schwarz, Gelb auf Schwarz, Blau auf Hellblau oder Braun auf Creme. |
| Abstände | Normale oder erweiterte Zeilen-, Absatz-, Zeichen- und Wortabstände nach WCAG 1.4.12. |
| Bilder | Farbig, in Graustufen oder ausgeblendet. Für ausgeblendete Bilder erscheint der jeweilige `alt`-Text. |
| Bewegung | Systemeinstellung übernehmen oder Animationen und Übergänge anhalten. |
| Standardansicht | Darstellung der Website wiederherstellen und gespeicherte Einstellungen löschen. |

Bei erzwungenen Systemfarben (`forced-colors`) ist die Gruppe „Farbe“ deaktiviert. Ein Hinweis erklärt, dass das Betriebssystem die Farben festlegt. Die Gruppe „Bewegung“ zeigt an, wenn das Gerät bereits reduzierte Bewegung anfordert.

### Einstellungen speichern

Die Einstellungen bleiben im `localStorage` des Browsers. Das Panel setzt keine Cookies und sendet keine Daten an den Server. Der Kern setzt die Attribute `data-sf-scheme`, `data-sf-text-scale`, `data-sf-text-spacing`, `data-sf-images`, `data-sf-motion`, `data-sf-font` und `data-sf-links` auf `<html>`. Die Website kann diese Attribute auch direkt setzen. Mit [`SF.displaySettings`](/de/guide/functions/person/display-settings/) lesen und ändern Sie Einstellungen per JavaScript.

### Änderungen erkennen und zurücksetzen

Sobald die Seite eine geänderte Einstellung anzeigt, löst die Komponente `sf-display-settings-change` mit `{settings, previous, setting}` aus. Das Feld `setting` gibt an, was sich geändert hat: `scheme`, `textScale`, `textSpacing`, `images`, `motion`, `font`, `links` oder `reset`. Die schreibgeschützte Eigenschaft `settings` enthält die aktuelle Auswahl. Mit `reset()` stellen Sie die Standardansicht wieder her.

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### Darstellung

Die öffentlichen Variablen steuern die Panelfläche (`--sf-display-settings-background`), den Rand (`--sf-display-settings-border-color`), die Gruppenbeschriftungen (`--sf-display-settings-label-color`), die Abstände zwischen Gruppen (`--sf-display-settings-gap`) und die Abstände innerhalb einer Gruppe (`--sf-display-settings-group-gap`).

## Barrierefreiheit

- Die native Schaltfläche zeigt ihren Zustand mit `aria-expanded` an. `Escape` schließt das Panel und gibt den Fokus an die Schaltfläche zurück.
- Das Panel ist eine Gruppe mit dem Namen aus `label`. Jede Einstellung hat eine benannte Gruppe. Ihre Optionen verwenden Umschaltflächen mit `aria-pressed`. A− und A+ besitzen aussagekräftige Namen wie „Text verkleinern“ und „Text vergrößern“.
- Die Einstellungen ergänzen die Bedienmöglichkeiten. Die Website selbst muss die WCAG erfüllen. Vermeiden Sie in der Beschriftung des Panels und im Begleittext Zusicherungen zur Konformität.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `label` | Zeichenfolge | — | — | Schaltflächentext und Panelname. Standard: „Anzeigeeinstellungen“. Wählen Sie bei Bedarf eine den Besuchern vertraute Beschriftung. |
| `layout` | Zeichenfolge | `disclosure` | `disclosure`, `panel` | `disclosure`: Schaltfläche mit aufklappbarem Panel und `aria-expanded`. Escape schließt das Panel und gibt den Fokus zurück. `panel`: ständig sichtbares Panel ohne Schaltfläche. |
| `open` | boolesch | nein | — | Gibt im Modus `disclosure` an, ob das Panel geöffnet ist. Die Schaltfläche schaltet den Zustand um. Escape schließt das Panel. |
| `show-font` | boolesch | nein | — | Aktiviert die Auswahl zwischen Website-Schrift, serifenloser Schrift und Serifenschrift (Systemvariablen `--sf-sans` und `--sf-serif`). |
| `show-links` | boolesch | nein | — | Bietet die Option zum Unterstreichen von Links an. In einem Farbschema sind Links immer unterstrichen. |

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
| `reset()` | Objekt | Stellt die Standardansicht wieder her, löscht die gespeicherte Auswahl und meldet die Änderung mit `setting` gleich `reset`. Gab es keine Änderung, liefert die Methode eine Ablehnung mit `{reason: unchanged}`. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | Die Einstellung oder die Standardansicht ist bereits übernommen und im Browser gespeichert. Die Seite kann das Ereignis lokal auswerten. Es werden keine Daten übertragen. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-display-settings>`, Vertrag `smart.display-settings`, Version `1.3.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platz vor dem Laden reservieren](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Gruppe angekündigt. Vergeben Sie einen Namen mit `label` oder `aria-label`. Mit Tab erreichen Sie den Auslöser und alle Schaltflächen im Panel. Eingabe oder Leertaste aktiviert eine Schaltfläche. Im Modus `disclosure` schließt Escape das Panel und bringt den Fokus zum Auslöser zurück. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/display-settings` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-display-settings` |

## Siehe auch

- [Anzeigeeinstellungen](/de/guide/accessibility/display-settings/) beschreibt, wofür das Panel gedacht ist.
- [`SF.displaySettings`](/de/guide/functions/person/display-settings/) liest und schreibt Einstellungen per JavaScript.
- [Einstellungen](/de/smart/navigation/settings/) bietet ein Menü für Design, Sprache und Textgröße.
- [Sprachauswahl](/de/smart/navigation/language/)
