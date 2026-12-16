---
title: "Formatierter Text"
description: "Erfasst Text mit Überschriften, Listen, Links und Zitaten. Das Ergebnis ist HTML aus einem kleinen erlaubten Satz von Elementen."
---

# Formatierter Text

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

Dieses Formularfeld bearbeitet Absätze, Überschriften der Ebenen 2 bis 4, Fett- und Kursivschrift, Links, Listen und Zitate. Die Werkzeugleiste bietet außerdem Rückgängig und Wiederholen. Der Wert enthält ausschließlich die erlaubten HTML-Tags. Für unformatierten Text verwenden Sie ein [mehrzeiliges Textfeld](/de/smart/forms/textarea/).

Eine Klassenvariante gibt es nicht. Die Textformatierung funktioniert nur im Smart Component.

## Beispiel

:::example {id="smart-components/rich-text/overview" label="Seitentext"}
:::

## Markup

Geben Sie die Beschriftung und den Namen für das Formular an:

```html
<sf-input-rich label="Seitentext" name="body"></sf-input-rich>
```

`label` ist die sichtbare Beschriftung. Ohne diese verwenden Sie `aria-label` für den zugänglichen Namen. `hint` steht unter dem Feld und `placeholder` ist bei leerem Feld sichtbar. `value` enthält HTML aus den erlaubten Tags.

### Hilfe an der Beschriftung

`help` • [Referenz](#attribute)

`help` zeigt nach der Beschriftung ein „?“ für eine optionale Erläuterung. Diese öffnet sich per Klick, ohne die Beschriftungszeile zu erhöhen. Das Symbol heißt entsprechend dem Feld „Mehr über: Produktbeschreibung“. `hint` ist der stets sichtbare Hilfetext unter dem Feld.

:::example {id="smart-components/rich-text/help" label="Hilfe an der Beschriftung"}
:::

## Varianten

### Ansicht

`appearance` wählt die Art des Feldes: `bordered` - mit einem Rahmen, `filled` - mit einer Füllung, wie bei [Mehrzeilenfeld](/de/smart/forms/textarea/).

:::example {id="smart-components/rich-text/appearance" label="Varianten"}
:::

### Größe

`size` wählt den Grad der Felder Form: `1/2`, `1` oder `2`. Gemeinsam mit dem Feld wächst und das Panel: seine Knoten und Zeichen - einen Grad weniger Feld, so dass die Größe von `2` sie größer als bei `1/2`.

:::example {id="smart-components/rich-text/sizes" label="Größen"}
:::

### Höhe

`rows` - wie viele Zeilen das Feld zeigt am kleinsten (nach Standard 6); mit dem Text wächst das Feld. `max-rows` - wie viele Zeilen die größte, weiter wird der Text ins Inneren dreht.

:::example {id="smart-components/rich-text/rows" label="Höhe"}
:::

### Textlänge

`maxlength`, `counter` • [Referenz](#attribute)

Wie beim [Mehrzeilenfeld](/de/smart/forms/textarea/#textlänge) erscheint der Zeichenzähler ab 80 % der Grenze. Bei Überschreitung verwenden Zähler und Rahmen die Fehlerfarbe und das Formular wird nicht abgesendet. Der Text bleibt erhalten. HTML-Markup zählt nicht mit. `counter` zeigt den Zähler immer.

:::example {id="smart-components/rich-text/counter" label="Ankündigung mit Zeichenzähler"}
:::

## Zustände

### Fehler

`required` verlangt einen leeren Text, `invalid` und `error-message` zeigen einen Fehler unter dem Feld.

:::example {id="smart-components/rich-text/state-error" label="Fehler"}
:::

### Schreibgeschützt

`readonly` lässt den Text zum Lesen und Auswählen verfügbar; die Schaltfläche ist nicht verfügbar, der Wert wird mit dem Formular verschickt.

:::example {id="smart-components/rich-text/state-readonly" label="Schreibgeschützt"}
:::

### Deaktiviert

`disabled` schaltet das Feld komplett aus und schickt es nicht mit dem Formular.

:::example {id="smart-components/rich-text/state-disabled" label="Deaktiviertes Feld"}
:::

## Verhalten

### Wert

Bedeutung - eine HTML-Serie aus den Tags `p`, `h2`, `h3`, `h4`, `strong`, `em`, `a`, `ul`, `ol`, `li`, `blockquote` und `br`.

- Der Verweis bleibt nur `href` und nur mit der Adresse `https:`, `mailto:`, `tel:` oder über die Website (`/ru/guide/`).
- Die anderen Tags werden entfernt, ihr Text bleibt; `script`, `style` und ähnliche werden zusammen mit dem Inhalt entfernt. `b` und `i` werden `strong` und `em`.
- Der Text außerhalb des Blocks ist in `p`. Ein leeres Feld gibt eine leere Linie und nicht `<p></p>`.
- Der Eingang wird ebenfalls gelöscht: Das Feld vertraut dem nicht, was vom Server kommt, und zeigt nur die erlaubte Kennzeichnung an.

Der Server überprüft dennoch den Wert beim Speichern: Die Browser-Reinigung schützt den Menschen hinter dem Bildschirm, nicht den Speicher.

:::example {id="smart-components/rich-text/cleaning" label="Wert bereinigen"}
:::

### Werkzeugleiste und Tastatur

Die Werkzeugleiste steht über dem Text in einer Zeile. Sie bietet Absatz, Überschriften der Ebenen 2 bis 4, Fett, Kursiv, Link, Aufzählung, nummerierte Liste, Zitat, Rückgängig und Wiederholen. Innerhalb einer Gruppe stehen die Schaltflächen eng zusammen. Eine dünne Linie trennt die Gruppen. Die Schaltflächen sind eine Größenstufe kleiner als das Feld.

Wenn man einen langen Text durchspilt, bleibt der Schirm am oberen Rand des sichtbaren Teils des Feldes und die Gestaltung ist immer in der Hand. Auf einer Seite mit einem festgelegten Hut gibt es eine Variable `--sf-rich-text-sticky-top`.

:::example {id="smart-components/rich-text/toolbar" label="Beim Scrollen fixierte Werkzeugleiste"}
:::

| Die Aktion | Auf dem Mac | In anderen Systemen |
|:---|:---|:---|
| Halbfett | ⌘ B | Ctrl B |
| Kursiv | ⌘ I | Ctrl I |
| Verknüpfung | ⌘ K | Ctrl K |
| Entfernen | ⌘ Z | Ctrl Z |
| Wiederholen | ⇧ ⌘ Z | Ctrl Shift Z oder Ctrl Y |

Link in einem kleinen Fenster: Adressfeld und knappen in einer Reihe von links - "Anwendung" zuerst, "Verwenden der Link" hinter. Enter verwendet die Adresse, Esc schließt das Fenster.

Auch eingefügte und abgelegte Inhalte werden bereinigt. Aus Word und Webseiten bleiben nur erlaubte Formate erhalten. Leerzeilen unterteilen einfachen Text in Absätze. Kopieren Sie einen Absatz dieser Seite nach [Beispiel](#beispiel): Links bleiben erhalten, Farben und Schriftarten werden entfernt.

### Schmale Werkzeugleiste

`overflow` • Standardwert: `more` • [Referenz](#attribute)

Bei wenig Platz hält `more` die Werkzeugleiste einzeilig. Ganze Gruppen wandern einschließlich ihres Trenners ins Menü „Mehr“ am Ende. Zuerst Rückgängig und Wiederholen, dann Listen und Zitat. Textebenen, Fett, Kursiv und Link bleiben sichtbar. `overflow="wrap"` verschiebt Gruppen in die nächste Zeile.

:::example {id="smart-components/rich-text/overflow" label="Schmales Feld: „Mehr“ und Zeilenumbruch"}
:::

### Formularwert und Ereignisse

Das Feld nimmt an der Form teil wie ein gewöhnliches Feld der Form: Die Bedeutung geht unter dem Namen aus `name`, `form.reset()` gibt den ursprünglichen Wert zurück.

- `input` kommt einmal auf jede Änderung - Einführung, Einfügen, Panelknapp, Löschung oder Wiederholung - bereits nach der Reinigung;
- `change` kommt, wenn der Fokus aus dem Feld ganz weg ist und die Bedeutung geändert ist; Überschreitungen zwischen dem Panel, dem Bezugsschild und dem Text gelten nicht als Abzug;
- Die von dem Code eingegebene Wert wird nicht von der Form abgesendet.

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## Anwendung

### Nachricht

Nachrichten - Titel im Textfeld und Text mit Formular in diesem Feld. Ändern Sie den Text und klicken Sie auf "Veröffentlichen": das Zeitschrift unter dem Beispiel zeigt, welche HTML mit Formular verlässt.

:::example {id="smart-components/rich-text/news" label="Nachricht" preview=sandbox log_console=true log_open=false}
:::

## Barrierefreiheit

- Geben Sie eine sichtbare Beschriftung in `label` ein; ohne diese benennen Sie das Feld durch `aria-label`.
- Das Panel - eine Haltung `Tab`: die Schildkröten, `Home` und `End` gehen nach den Knoten, die nächste `Tab` übersetzt in Text. `Tab` im Text führt aus dem Feld, nicht Tabulation.
- Die Anmeldungsknopfen melden ihren Zustand über `aria-pressed`; die nun nicht anwendbare (Heftung innerhalb der Liste) bleibt erreichbar und ist unter `aria-disabled` gekennzeichnet.
- Der Kontrast zwischen Text und Knoten ist nicht unter AA in einem leichten und dunklen Thema.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Die Größe des Feldes wie sf-input (1/3, 1/2, 1, 2, 3): Rahmen, Abschnitte und Text einer Größe; die Tasten des Werkzeugsplans für einen Grad weniger (bei 1/3 - 1/3). |
| `appearance` | Zeichenfolge | `bordered` | `bordered`, `filled` | Feldtyp: Block mit Rahmen oder mit Füllung sind die gleichen zwei Arten wie ein mehrfaches Feld. |
| `overflow` | Zeichenfolge | `more` | `more`, `wrap` | Wenn Werkzeuge nicht in eine Zeile passen (C155), hält `more` (Standard) die Leiste einzeilig. Ganze Gruppen samt Trenner wechseln zu „⋯ Mehr“, zuerst Rückgängig und Wiederholen, dann Listen und Zitat. Textebenen, Fett, Kursiv und Link bleiben sichtbar. `wrap` erlaubt einen Zeilenumbruch. |
| `label` | Zeichenfolge | leer | — | Sichtbare Beschriftung für den Bearbeitungsbereich. Ohne sie liefert aria-label des Elements den Namen. |
| `required` | Ja/Nein | nein | — | Das Formular wird nicht gesendet, solange der Wert leer ist (value-missing). |
| `placeholder` | Zeichenfolge | leer | — | Es wird angezeigt, wenn es keinen Text in dem Feld gibt; es klingt wie aria-placeholder. |
| `hint` | Zeichenfolge | leer | — | Die Zeile unter dem Feld; sie beschreibt das Bereich der Richte. |
| `help` | Zeichenfolge | leer | — | Erläuterung hinter „?“ (sf-help-mark, Darstellung C133) am Beschriftungstext (C153 (8)), eine Textstufe kleiner als der Wert. Die Höhe der Beschriftungszeile bleibt gleich. Der zugängliche Name nennt das Thema („Details: &lt;Beschriftung&gt;“). Ohne Angabe erscheint kein Symbol. |
| `name` | Zeichenfolge | leer | — | Ein Name, unter dem die Bedeutung mit der Form verschwindet. |
| `rows` | Zahl | `6` | — | Die geringste Zeilezahl im Textbereich; sie wächst mit dem Text zusammen. |
| `max-rows` | Zahl | — | — | Die größte Anzahl von Zeilen, nach denen der Text in die Innenrunde dreht. Nicht angegeben - ohne Grenzen; die Wert weniger Zeilen gilt als gleich Zeilen. |
| `maxlength` | Zahl | — | — | Wie viele Zeichen sollte der Text am meisten haben, ohne Kennzeichnung (Regel sf-input-textarea). Der Zähler wird von 80 Prozent der Grenze angezeigt; außerhalb des Zählers und des Rahmens werden die Farbe des Fehlers genommen, das Feld wird falsch (too-long), und die Form wird nicht gesendet. Der Text wird nie geschnitten. |
| `counter` | Ja/Nein | nein | — | Mit maxlength: Die Zähler werden immer angezeigt, nicht nur bei 80% der Grenze. |
| `disabled` | Ja/Nein | nein | — | Es wird nicht bearbeitet, nicht fokussiert und nicht mit dem Formular ausgeführt; das gleiche gilt für den abgeschalteten Fieldset. |
| `readonly` | Ja/Nein | nein | — | Der Text wird gelesen und ausgewiesen, aber nicht geändert; die Schaltfläche ist abgeschaltet, der Wert wird mit der Form verschickt. |
| `invalid` | Ja/Nein | nein | — | Seitelösung: Fehlerarten und aria-invalid, unter dem Feld - error-message. |
| `error-message` | Zeichenfolge | leer | — | Es wird statt des Hinweises angezeigt, während das Feld mit dem Fehler ist. |
| `value` | Zeichenfolge | leer | — | HTML aus dem Satz p, h2, h3, h4, strong, em, a[href], ul, ol, li, blockquote, br; href nur https:, mailto:, tel: oder Weg auf der Website. |
| `aria-label` | Zeichenfolge | leer | — | Der Name eines bereichs ohne sichtbare Beschriftung, das die einleitungsfläche bezeichnet. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Render-Vorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene CSS-Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine gleichnamige Element-Eigenschaft in camelCase. Beispiel: `icon-start` → `iconStart`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `runCommand(command: string)` | Ja/Nein | Fühlt das Panel-Befehlen über den aktuellen Ausweis aus: paragraph, heading-2, heading-3, heading-4, bold, italic, link (entdeckt ein Verweisfeld), bulleted-list, numbered-list, quote, undo, redo. Das Ergebnis wird gereinigt, in die Stornierungshistorie gelangen und mit dem Eingangsauftritt gemeldet. Gibt zurück, ob das Befehl ausgeführt wurde (false, solange das Feld abgeschaltet oder nur zum Lesen ist). |
| `undo()` | Ja/Nein | Zurück in einen gereinigten Zustand und meldet den Eingang; false, wenn nichts zu löschen ist. |
| `redo()` | Ja/Nein | Verläuft auf einen gereinigten Zustand vorwärts und meldet den Eingang; false, wenn nichts wiederholt werden soll. |

### Ereignisse

Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse des Basiselements beschreibt das [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `input` | `null` | Der Text wurde bei der Bearbeitung geändert: Einfügen, Einfügen, Ziehen, Schaltfläche, Löschen oder Wiederholen; ein Mal zum Wechsel. |
| `change` | `null` | Der Begriff ist angenommen: Der Mensch ist aus dem Feld gegangen, indem er den Text geändert hat. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-input-rich>`, Vertrag `smart.input-rich` Version `1.11.1` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Experimentell: Kann sich in künftigen Versionen ändern. Die Komponente ist dokumentiert und mit einem eigenen Testszenario geprüft. Die Erprobung in Produkten steht noch aus. |
| Vor dem Laden | Während der Code lädt, erscheint ein blockförmiger Platzhalter, wenn der Server `data-sf-skeleton="block"` ausgibt. Details: [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Der Screenreader liest das Element als Textfeld. Geben Sie eine Beschriftung oder `aria-label` an. `Tab` führt zur Werkzeugleiste (ein Tabstopp), danach zum Text und anschließend aus dem Feld heraus. `←`, `→`, `Home` und `End` wechseln die Schaltflächen. `Ctrl/Cmd+B` und `Ctrl/Cmd+I` schalten Fett und Kursiv um, `Ctrl/Cmd+K` öffnet das Linkfeld. `Ctrl/Cmd+Z` macht einen Schritt rückgängig, `Ctrl/Cmd+Shift+Z` und `Ctrl/Cmd+Y` wiederholen ihn. `Enter` übernimmt die Adresse im Linkfeld und `Esc` schließt das Feld. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-rich` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-rich` |

## Siehe auch

- [Mehrzeiliges Textfeld](/de/smart/forms/textarea/) erfasst einfachen Text ohne Formatierung.
