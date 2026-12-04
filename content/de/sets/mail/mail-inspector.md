---
title: "E-Mail-Eigenschaften"
description: "Zeigt Kopfleiste, Pfad, Registerkarten, Abschnitte und Felder eines ausgewählten E-Mail-Blocks aus Anwendungsdaten."
---

# E-Mail-Eigenschaften

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

Die Eigenschaften stehen in der rechten Spalte des E-Mail-Editors. Hier
konfigurieren Nutzer den ausgewählten Block über eine Kopfleiste mit
Aktionen, einen Pfad, Registerkarten, Abschnitte und die verschiedenen
Feldtypen des Editors. `<sf-mail-inspector>` rendert ein Formular aus
Daten. Die Anwendung liefert Feldwerte, Fehler, Hilfetexte und
Platzhalter in der gewünschten Sprache, verarbeitet die Aktionen
und übergibt das Formular erneut. Sie ist für die E-Mail, die
Speicherung und die Prüfung von Adressen zuständig.

**Komponente aus dem Paket `mail`.** Sie gehört zu [SIMAI Mail](/de/sets/mail/)
(`simai/ui-mail`, npm `@simai-studio/mail`) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Die Komponentenversionen stehen unter
[Paketausgabe](/de/sets/mail/#paketausgabe).

## Beispiel

:::example {id="smart-components/mail-inspector/overview" label="Alle Feldtypen für eine Schaltfläche"}
:::

## Markup

Im Markup stehen Tag und Attribute. Das Skript übergibt die lokalisierten
Daten in den Eigenschaften.

## Varianten

### E-Mail: Registerkarten und Felder im ersten Tab

:::example {id="smart-components/mail-inspector/letter" label="E-Mail: Registerkarten und Felder im ersten Tab"}
:::

### Listeneintrag: Pfad und übergeordnete Ebene

:::example {id="smart-components/mail-inspector/item" label="Listeneintrag: Pfad und übergeordnete Ebene"}
:::

## Verhalten

### Daten

```js
panel.setAttribute('heading', 'Schaltfläche');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // Der Block, zu dem das Formular gehört
panel.headActions = ['duplicate', 'delete']; // Für Kopf- und Fußbereich: ['replace']
panel.levels = [{text: 'Schaltfläche'}, {text: 'Erweitert'}];
panel.notice = {text: 'Empfangsgrund und Abmeldelink stehen in den E-Mail-Einstellungen.', action: 'E-Mail-Einstellungen öffnen'};
panel.sections = [
  {key: 'button:content', title: 'Inhalt', fields: [
    {kind: 'text', path: '/text', label: 'Text', value: 'Mehr erfahren', required: true},
    {kind: 'link', path: '/url', label: 'Link', value: 'htt', placeholder: 'https://', error: 'Die Adresse muss mit https:// beginnen'},
  ]},
  {key: 'button:look', title: 'Gestaltung', fields: [
    {kind: 'select', path: '/tone', label: 'Farbton', value: '', options: [{value: '', text: '— keiner —'}, {value: 'accent', text: 'Akzent'}]},
  ]},
];
```

`path` ist die Adresse eines Felds. Die Komponente gibt sie in Ereignissen
unverändert weiter. Die Anwendung übergibt das Formular als neues Array.
So erkennt die Komponente die Antwort.

### Felder

Alle Feldtypen verwenden `kind`, `path`, `label`, `value`, `error`,
`hint`, `placeholder`, `required` und `disabled`.

| `kind` | Darstellung | Typspezifische Felder |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`, wächst von zwei bis zwölf Zeilen | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input` für eine Adresse | wie bei `text` |
| `number` | `sf-input` mit Zifferntastatur | wie bei `text`. Für Preise eignet sich `inputmode: 'decimal'`. |
| `select` | `sf-dropdown` | `options: [{value, text}]`. `value: ''` bedeutet keine Auswahl. |
| `switch` | `sf-switch` | `value` ist ein boolescher Wert. |
| `group` | gemeinsam beschriftete Felder, etwa bei Preisen | `rows: [[Feld, Feld], [Feld]]`. Zwei Felder einer Zeile stehen nebeneinander. |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` oder `null`, `accept`, `emptyText`, `ariaLabel`, `choices: [{value, text}]`, `chooseLabel`, `choosePlaceholder` |
| `items` | Liste mit `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint` erscheint als Text unter dem Feld. So kann auch ein Screenreader
einen vom Markenprofil übernommenen Wert ansagen. Der geerbte Markenwert
für ein leeres Feld steht in `inheritedValue`.

### Texteingabe

`change` meldet den unverarbeiteten Text. Die Anwendung prüft ihn.
Wenn sie ihn ablehnt, gibt sie `error` am Feld zurück. Bis der Fehler
gelöscht wird, behält das Feld die Eingabe. Beim Neuzeichnen wird
der Wert eines fokussierten Feldes nicht überschrieben. Fokus und
Cursor bleiben an ihrer Position. Wird das Feld ohne Fehler verlassen,
erscheint der Wert der Anwendung. Falls die Anwendung den Entwurf über
die Lebensdauer des Formulars hinweg behalten soll, etwa beim
Blockwechsel, liefert sie ihn in `value` zusammen mit `error` zurück.

`form-key` ordnet das Formular dem bearbeiteten Objekt zu. Ändert sich
der Schlüssel, wird das Formular neu gezeichnet und der frühere
Eingabetext verworfen. So bleibt etwa `/title` an den richtigen Block
gebunden.

### Abschnitte

Ein einzelner Abschnitt zeigt die Felder ohne Überschrift. Bei mehreren
Abschnitten verwaltet die Komponente die Darstellung, meldet `toggle`
und hält die geschlossenen Abschnitte in `closedSections`. Gespeichert
wird pro Schlüssel. Ein Schlüssel wie `button:look` übernimmt den
Zustand daher für alle Schaltflächen. Die Anwendung kann die Liste
zurückgeben, um sie länger zu behalten.

### Registerkarten und Bereiche der Anwendung

`tabs: [{id, label, slot}]` beschreibt die Registerkarten, `tab` die
sichtbare Karte. Das Element setzt `tab` bei der Auswahl und meldet ein
Ereignis. Die Anwendung kann eine andere Karte festlegen. Ohne `slot`
zeigt eine Karte das Formular (`sections`). Mit `slot` zeigt sie
einen Bereich der Anwendung. „Marke“, „Bilder“ und „Versionen“ sind
solche Editorbereiche.

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

Ersetzen Sie den Bereich mit `panel.setSlot('brand', node)`.

### Pfad und Escape

`levels` beschreibt den Pfad von oben nach unten. Die letzte Ebene ist
die aktuelle. Ab zwei Ebenen erscheint ein sichtbarer Pfad. Bei einer
einzigen Ebene genügt die Überschrift. Escape fordert die übergeordnete
Ebene an. Bei nur einer Ebene ist `index` gleich `-1`, etwa für den
Wechsel vom Block zu den E-Mail-Einstellungen. Ohne Ebenen verarbeitet
die Komponente Escape nicht. Auswahllisten, Menüs, Dialoge und
Drag-and-drop verarbeiten Escape zuerst, solange sie geöffnet oder
aktiv sind.

### Bild

Die Anwendung speichert die Datei nach `attach` und gibt den gespeicherten
`value` zurück. Bei einer Ablehnung liefert sie den früheren Wert und
`error`. Dann zeigt das Feld wieder das vorherige Bild. Beim Versuch,
ein Pflichtbild zu entfernen, stellt die Komponente es wieder her,
erklärt den Grund und meldet kein Ereignis. Sie erklärt auch, wenn das
Format ungeeignet ist. Die Auswahl eines Eintrags aus `choices` löst
`change` mit dem gewählten Wert aus.

### Ereignisse

| Ereignis | Auslöser | `detail` |
|:---|:---|:---|
| `change` | Feldänderung. `typed` bedeutet Tastatureingabe. Das Ereignis entsteht auf der Komponente. Die internen `input`- und `change`-Ereignisse werden dabei nicht nach außen weitergereicht. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | Datei ausgewählt oder auf das Bildfeld gezogen | `{path, files}` |
| `sf-mail-inspector-detach` | „Entfernen“ bei einem optionalen Bild | `{path}` |
| `sf-mail-inspector-toggle` | Abschnitt geöffnet oder geschlossen | `{key, open}` |
| `sf-mail-inspector-level` | Betätigung im Pfad oder Escape | `{index}` |
| `sf-mail-inspector-tab` | Registerkarte ausgewählt | `{id}` |
| `sf-mail-inspector-notice-action` | Aktion im Hinweis betätigt | `{}` |
| `sf-mail-inspector-duplicate` | „Duplizieren“ in der Kopfleiste | `{}` |
| `sf-mail-inspector-delete` | „Löschen“ in der Kopfleiste | `{}` |
| `sf-mail-inspector-replace` | „Variante wechseln …“ in der Kopfleiste | `{}` |
| `sf-mail-inspector-item-toggle` | Eintrag aufgeklappt. Die Anwendung gibt `open` zurück. | `{path, index, open}` |
| `sf-mail-inspector-item-add` | „Eintrag hinzufügen“ | `{path}` |
| `sf-mail-inspector-item-move` | Ziehen, Alt+Pfeiltasten oder „⋯“ | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | „Duplizieren“ im Menü „⋯“ | `{path, index}` |
| `sf-mail-inspector-item-delete` | „Löschen“ im Menü „⋯“ | `{path, index}` |

### Aktionen

| Aktion | Wirkung | Antwort |
|:---|:---|:---|
| `duplicate`, `delete`, `replace` | wie die Aktion in der Kopfleiste | `applied`; `refused unknown` |
| `level-up` | wie Escape | `applied`; `refused top` |
| `go-to-level {index}` | wie eine Betätigung im Pfad | `applied`; `refused unknown` |
| `open-tab {id}` | fordert eine Registerkarte an | `applied`; `refused unknown` |
| `toggle-section {key}` | wie der Abschnittstitel | `applied`; `refused unknown` |
| `item-toggle {path, index}` | wie Auf- und Zuklappen eines Eintrags | `applied`; `refused unknown` |
| `item-add {path}` | wie „Eintrag hinzufügen“ | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}` oder `{path, index, by}` | fordert ein Verschieben an | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | fordert eine Kopie an | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | fordert das Löschen an | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | setzt den Fokus nach dem Rendern auf den Eintrag | `applied`; `refused unknown` |

## Barrierefreiheit

Enter und die Leertaste öffnen einen fokussierten Eintrag. Alt+Pfeiltasten
verschiebt ihn und meldet die Position in einer Statuszeile. Umschalt+F10
öffnet „⋯“. Sobald die Anwendung die aktualisierte Liste liefert, wandert
der Fokus nach einer Aktion auf den geänderten Eintrag. Der Name des
Menüs „Aktionen für Eintrag: &lt;Name&gt;“ unterscheidet die Einträge auch akustisch.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `heading` | Zeichenfolge | leer | — | Lokalisierter Titel des bearbeiteten Objekts. |
| `heading-icon` | Zeichenfolge | leer | — | Symbol vor dem Titel. |
| `form-key` | Zeichenfolge | leer | — | Kennung des Formulars, etwa die Block-ID. Bei einem Wechsel wird das Formular neu gezeichnet und die vorige Eingabe verworfen. |
| `tab` | Zeichenfolge | leer | — | ID der sichtbaren Registerkarte. Leer wählt die erste. |
| `levels` | Liste von Objekten | `[]` | — | Pfad von oben nach unten: `[{text}]`. Die letzte Ebene ist aktuell. Ab zwei Ebenen erscheint ein sichtbarer Pfad. Escape fordert auch bei nur einer Ebene die übergeordnete Ebene an. |
| `head-actions` | Liste | `[]` | — | Aktionen neben dem Titel in Anzeigereihenfolge: `duplicate`, `delete`, `replace`. |
| `notice` | Objekt | `{}` | — | Hinweiszeile unter dem Titel: `{text, action}`. `action` beschriftet eine Schaltfläche, die `notice-action` meldet. |
| `tabs` | Liste von Objekten | `[]` | — | Registerkarten: `{id, label, slot}`. Eine Registerkarte mit `slot` zeigt dessen Anwendungsbereich, eine ohne `slot` das Formular (`sections`). Bei leerer Liste erscheint das Formular ohne Registerkarten. |
| `sections` | Liste von Objekten | `[]` | — | Formularabschnitte: `{key, title, fields}`. Ein einzelner Abschnitt hat keine Schaltfläche zum Aufklappen. Felder haben `{kind, path, label, value, error, hint, placeholder, required, disabled, ...}`. Die Typen stehen in `x-registry.contracts.field`. |
| `closed-sections` | Liste | `[]` | — | Schlüssel der geschlossenen Abschnitte. Das Element aktualisiert die Liste. Die Anwendung kann sie für eine längere Aufbewahrung zurückgeben. Gemeinsame Abschnittsschlüssel gelten formularübergreifend. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der integrierten Rendervorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa `iconStart`
zu `icon-start`. Die Eigenschaft zu `template` heißt `templateName`.

### Methoden

| Methode | Rückgabe | Wirkung |
|:---|:---|:---|
| `duplicate()` | Objekt | Wie „Duplizieren“. Ohne diese Aktion in `head-actions` folgt `refused unknown`. |
| `delete()` | Objekt | Wie „Löschen“. Ohne diese Aktion in `head-actions` folgt `refused unknown`. |
| `replace()` | Objekt | Wie „Variante wechseln …“. Ohne diese Aktion in `head-actions` folgt `refused unknown`. |
| `levelUp()` | Objekt | Wie Escape. Ohne Ebenen folgt `refused top`. |
| `goToLevel(args: object)` | Objekt | Wie eine Betätigung im Pfad. `refused unknown` bei unbekannter Ebene. |
| `openTab(args: object)` | Objekt | Fordert wie eine Betätigung eine Registerkarte an und meldet `tab`. Die Anwendung gibt die Karte zurück. `refused unknown` bei unbekannter Karte. |
| `toggleSection(args: object)` | Objekt | Öffnet oder schließt einen Abschnitt wie dessen Titel. `refused unknown` bei unbekanntem Abschnitt. |
| `itemToggle(args: object)` | Objekt | Öffnet oder schließt einen Eintrag. `refused unknown` bei einem unbekannten Eintrag. |
| `itemAdd(args: object)` | Objekt | Wie „Eintrag hinzufügen“. Mögliche Ablehnungen: `refused unknown`, `full`. |
| `itemMove(args: object)` | Objekt | Fordert das Verschieben an eine Position oder um mehrere Schritte an. Mögliche Ablehnungen: `refused unknown`, `unchanged`. |
| `itemDuplicate(args: object)` | Objekt | Wie „Duplizieren“ im Menü „⋯“. Mögliche Ablehnungen: `refused unknown`, `full`. |
| `itemDelete(args: object)` | Objekt | Wie „Löschen“ im Menü „⋯“. Mögliche Ablehnungen: `refused unknown`, `least`. |
| `focusItem(args: object)` | Objekt | Fokussiert nach dem Rendern die Schaltfläche zum Aufklappen des Eintrags. Ohne `path` folgt `refused unknown`. |

### Ereignisse

Die Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben folgen dem [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen im
[Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | Das Feld hat einen neuen Wert: `{path, value, typed}`. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | Dateien für ein Feld zum Speichern ausgewählt: `{path, files}`. |
| `sf-mail-inspector-detach` | `{ path: string }` | Das Bild des Feldes soll entfernt werden: `{path}`. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | Ein Abschnitt ist jetzt offen oder geschlossen: `{key, open}`. |
| `sf-mail-inspector-level` | `{ index: number }` | Wechsel zu dieser Ebene im Pfad angefordert: `{index}`. |
| `sf-mail-inspector-tab` | `{ id: any }` | Diese Registerkarte wurde gewählt: `{id}`. |
| `sf-mail-inspector-notice-action` | leeres Objekt | Die Schaltfläche im Hinweis wurde betätigt. |
| `sf-mail-inspector-duplicate` | leeres Objekt | Kopie des bearbeiteten Objekts angefordert. |
| `sf-mail-inspector-delete` | leeres Objekt | Löschen des bearbeiteten Objekts angefordert. |
| `sf-mail-inspector-replace` | leeres Objekt | Andere Variante des bearbeiteten Objekts angefordert. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | Öffnen oder Schließen dieses Eintrags angefordert: `{path, index, open}`. |
| `sf-mail-inspector-item-add` | `{ path: string }` | Hinzufügen eines Eintrags zu dieser Liste angefordert: `{path}`. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | Verschieben innerhalb der Liste angefordert: `{path, from, to}`. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | Kopie des Eintrags angefordert: `{path, index}`. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | Löschen des Eintrags angefordert: `{path, index}`. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-mail-inspector>`, Vertrag `smart.mail-inspector`, Version `1.1.5` |
| Paket | `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Vorschau. Änderungen in späteren Ausgaben sind möglich. Die Komponente setzt eine Anwendung an der Host-Schnittstelle voraus. |
| Barrierefreiheit | Rolle `form`. Die Komponente vergibt ihren Namen. Tastatur: `Tab`, `Esc`, `Enter`, `Space`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Shift+F10`. |
| Quelle | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| Klassenregel | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
