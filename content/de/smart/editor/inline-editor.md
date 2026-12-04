---
title: "Inline-Editor"
description: "Überschriften und Absätze direkt auf der Seite bearbeiten und Änderungen als Inhaltsmodell speichern."
---

# Inline-Editor

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

Mit dem Inline-Editor bearbeiten Sie Überschriften und Absätze (`content.heading` und `content.paragraph`) direkt auf der Seite. Das Inhaltsmodell unterstützt Fettdruck, Kursivschrift, Code, Links und eingebettete Komponenten (`badge`, `kbd`, `icon`, `button`). Listen sind im Modell nicht vorgesehen. Der Editor gibt Änderungen als Inhaltsmodell zurück.

## Beispiel

:::example {id="smart-components/inline-editor/overview" label="Lieferbedingungen bearbeiten"}
:::

## Markup

Das Element selbst bleibt unsichtbar. Sobald die Seite `<sf-editor-inline>` enthält, lädt der SIMAI Framework Loader den Editor bei Bedarf.

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">Die Lieferung im Stadtgebiet ist <strong>kostenlos</strong>.</p>
```

Der Editor hat keine Pflichtattribute. Das Zielelement übergeben Sie an `SF.Composition.startInlineEdit(element, options)` oder die Elementmethode `edit({element, options})`. Warten Sie vorher auf `customElements.whenDefined('sf-editor-inline')`, sonst schlägt der Aufruf mit `inline_editor_not_loaded` fehl. Läuft auf dem Zielelement bereits eine Bearbeitung, meldet der Editor `inline_edit_active`.

## Verhalten

### Bearbeitungsoptionen

- `content` enthält das aktuelle Inhaltsmodell. Ohne diese Option liest der Editor den Text aus dem Element.
- `nodeId` ist die `id` des Document-Knotens, die der Editor mit Ereignissen übermittelt.
- `label` gibt dem Eingabefeld einen zugänglichen Namen, etwa „Absatz“.
- `marks` beschränkt die Formatierung auf eine Teilmenge von `strong`, `em`, `code` und `strike`.
- `links: false` deaktiviert Links.
- `messages` überschreibt die Beschriftungen der Formatierungsleiste.
- `toolbar` bestimmt, wann die Leiste erscheint. Bei `'selection'` (Standard) steht sie über dem markierten Text, solange die Auswahl besteht. Bei `'session'` bleibt sie während der Bearbeitung über dem Element. Unterhalb von `md` bleibt die Symbolleiste in beiden Modi über der Bildschirmtastatur sichtbar.
- `enter` legt die Funktion der Eingabetaste fest. Mit `'save'` (Standard) speichert sie die Bearbeitung. Mit `'new-block'` speichert sie den Text vor dem Cursor und liefert den Rest im Feld `next` des Ereignisses `sf-editor-inline-change`. Ein Blockeditor kann daraus den nächsten Block anlegen. In beiden Modi fügt `Umschalt+Eingabe` einen Zeilenumbruch ein. Beim Fokusverlust wird gespeichert.

Die Symbolschaltflächen der Größe `1/2` stehen mit Abstand 4 in Gruppen. Ein Trennstrich trennt die Textformatierung von den Linkwerkzeugen. Bei Platzmangel finden sich die übrigen Befehle unter „⋯ Mehr“.

Der Aufruf liefert `{element, commit, cancel, value}`. Mit `commit()` speichern Sie, mit `cancel()` brechen Sie ab. `value()` liefert das aktuelle Modell.

Die Überschrift im Beispiel erlaubt ausschließlich Kursivschrift (`marks: ['em']`) und sperrt Links (`links: false`). `Strg+B` und das Einfügen eines Links bleiben wirkungslos. Das Protokoll zeigt die Bearbeitungsereignisse.

:::example {id="smart-components/inline-editor/options" label="Überschrift mit Kursivschrift" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### Ereignisse

Die Ereignisse entstehen am bearbeiteten Element und steigen bis zu `document` auf:

- `sf-editor-inline-input` liefert nach jeder Änderung `{id, content}`.
- `sf-editor-inline-change` liefert bei Eingabe oder Fokusverlust `{id, content}`. Mit `enter: 'new-block'` liefert die Eingabetaste `{id, content, next}`.
- `sf-editor-inline-cancel` liefert bei Escape `{id}` und stellt das ursprüngliche HTML des Elements wieder her.

Speichern Sie das Ergebnis von `commit` mit der Versionsverwaltung Ihrer Anwendung. Validieren Sie das Document und rendern Sie die Seite erneut.

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: 'Absatz',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

Das Protokoll im Beispiel oben zeigt diese Ereignisse.

### Eingebettete Komponenten

Eine eingebettete Komponente belegt genau eine Cursorposition. Ihr Inhalt lässt sich weder bearbeiten noch formatieren oder in einen Link aufnehmen. Eine Pfeiltaste überspringt die Komponente, Rücktaste und Entf entfernen sie vollständig. Eine Auswahl darf die Komponente einschließen. Beim Kopieren und Einfügen im Editor bleibt sie erhalten. Eingefügte Elemente vom Typ `<kbd>`, `<sf-badge>`, `<sf-icon>` oder `<sf-button>` mit deklarierten Attributen werden ebenfalls zu Komponenten. Unbekannte Einträge bleiben im Modell erhalten und erscheinen während der Bearbeitung als Platzhalter. Die zulässigen Typen und Einstellungen finden Sie unter [Eingebettete Komponenten](/de/guide/layouts/content-and-data/structured-text/#eingebettete-komponenten).

Entfernen Sie die Tastendarstellung `Ctrl+S` mit der Rücktaste oder kopieren Sie das Abzeichen ans Absatzende. Dort lässt es sich wieder als Komponente verwenden.

:::example {id="smart-components/inline-editor/components" label="Taste und Abzeichen im Absatz" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### Sicherheit

- Der Editor akzeptiert relative Links, Sprungmarken und die Protokolle `http`, `https`, `mailto` und `tel`. Andere Adressen weist er zurück.
- Beim Einfügen aus Word oder von Webseiten behält er nur Formatierungen bei, die das Inhaltsmodell und die Option `marks` zulassen.
- Ereignisse enthalten das geprüfte Inhaltsmodell. Ungeprüftes HTML gelangt dadurch nicht in das Document.

## Barrierefreiheit

- Während der Bearbeitung erhält das Element die Rolle `textbox`, einen sichtbaren Rahmen und den zugänglichen Namen aus `label`. Geben Sie den Namen in der Seitensprache an.
- `Strg+B`, `Strg+I` und `Strg+E` schalten Fettdruck, Kursivschrift und Code um. `Strg+K` öffnet das Feld für die Linkadresse. Verwenden Sie auf dem Mac die Befehlstaste.
- `Strg+Z` macht den letzten Schritt rückgängig. `Strg+Umschalt+Z` und `Strg+Y` stellen ihn wieder her.
- Die Formatierungsschaltflächen haben `aria-pressed` und einen Hinweis mit dem Tastenkürzel.
- Die Formatierungsleiste belegt einen Tabstopp. Mit Tab gelangen Sie zur zuletzt fokussierten Schaltfläche. Links- und Rechtspfeil wechseln in Zeilenrichtung zur nächsten Schaltfläche und springen am Ende wieder zum Anfang. Pos1 und Ende wählen die erste und letzte Schaltfläche. Escape führt zurück in den Text. Im Linkdialog lassen sich Eingabefeld und Schaltflächen wie gewohnt bedienen.
- Die Eingabetaste speichert. Mit `enter: 'new-block'` liefert sie den restlichen Text in `next`. Escape bricht ab, Fokusverlust speichert. Die laufende Eingabe mit einem Eingabemethoden-Editor (IME) bleibt erhalten.
- Die Formatierungsleiste verwendet die Beschriftungen der Seitensprache. Der Editor enthält russische und englische Texte.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `edit(args: object)` | Objekt | Startet die Bearbeitung eines Elements der Arbeitsfläche (`SF.Composition.startInlineEdit`). Optionen: `content`, `nodeId`, `label`, `marks`, `links`, `messages`, `toolbar` und `enter`. Bei `toolbar: 'selection'` (Standard) erscheint die Leiste nur über ausgewähltem Text, bei `'session'` während der gesamten Bearbeitung über dem Element. Auf dem Smartphone bleibt die Symbolleiste über der Bildschirmtastatur. Bei `enter: 'save'` (Standard) speichert Eingabe die Bearbeitung. Bei `'new-block'` speichert die Taste den Text bis zum Cursor und liefert den Rest in `next` für einen neuen Block. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Die gemeinsamen Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | Der Text hat sich während der Bearbeitung geändert. Das Ereignis entsteht am bearbeiteten Element. |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | Die Eingabetaste oder ein Fokusverlust speichert den Inhalt. Das Ereignis entsteht am bearbeiteten Element. Bei `enter: 'new-block'` enthält `content` den Text vor dem Cursor und `next` den Rest für den nächsten Block der Anwendung. |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | Escape hat die Bearbeitung abgebrochen. Das Element stellt sein ursprüngliches HTML wieder her und löst das Ereignis aus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-editor-inline>`, Vertrag `smart.editor-inline`, Version `1.13.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Keine eigene Screenreader-Rolle. Die Komponente setzt ihren Namen selbst. Tastatur: `Strg/Cmd+B`, `Strg/Cmd+I`, `Strg/Cmd+E`, `Strg/Cmd+K`, `Strg/Cmd+Z`, `Strg/Cmd+Umschalt+Z`, `Strg/Cmd+Y`, Eingabe, Umschalt+Eingabe und Escape. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/editor-inline` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-editor-inline` |

## Siehe auch

- [Editor-Overlay](/de/smart/editor/composition-overlay/) wählt den Knoten für die Textbearbeitung aus.
- [Text direkt auf der Seite bearbeiten](/de/guide/layouts/editor/inline-text/) erklärt, wie ein Seiteneditor die Bearbeitung startet und das Ergebnis speichert.
