---
title: "Listeneintrag"
description: "Stellt eine Dropdown-Option oder eine allgemeine Listenzeile mit Beschriftung, zweiter Zeile, Auswahl und Umsortieren dar."
---

# Listeneintrag

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Ein Listeneintrag beschreibt eine Option einer [Dropdown-Liste](/de/smart/navigation/dropdown/) durch Wert, Beschriftung und Darstellung als Text, Symbol, Kontrollkästchen, Avatar oder Farbmarkierung. Die Dropdown-Liste verwaltet Fokus, Auswahl und Formularwert. Dieselbe Komponente kann als allgemeiner [Listeneintrag](#listenzeile) in Verwaltungsoberflächen, Chats und Editoren dienen, mit zweiter Zeile, Auswahl, Tastatursteuerung und Umsortieren in `sf-sortable`.

## Beispiel

:::example {id="smart-components/list-item/overview" label="Optionen mit Symbolen und Farben" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## Markup

Setzen Sie `<sf-list-item>` als direktes Kind von `<sf-dropdown>`. Die Option benötigt `text` als Beschriftung und `value` als maschinenlesbaren Wert:

```html
<sf-dropdown name="owner" label="Zuständige Person" placeholder="Zuständige Person auswählen">
  <sf-list-item value="anna" kind="avatar" text="Anna Berger" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="ivan" kind="avatar" text="Ivan Petrov" avatar-image-url="/team/ivan.jpg"></sf-list-item>
</sf-dropdown>
```

Das Dropdown liest die Attribute vor dem ersten Rendern und baut daraus seine Optionsliste. `value` wird im Formular und im `change`-Ereignis des Dropdowns übermittelt. Ohne `value` gilt `text`. `text` ist die sichtbare Beschriftung und der zugängliche Name. `group` fasst aufeinanderfolgende Optionen unter einer Überschrift zusammen.

Außerhalb eines Dropdowns erscheint eine Option ohne `interactive` und `sortable-item` als statische Zeile ohne Rolle, Fokus oder Klickreaktion. Für Schaltflächen, Links oder einzelne Kontrollkästchen verwenden Sie die jeweiligen Elemente.

## Varianten

### Darstellung

`kind`, `text`, `icon` • [Referenz](#attribute)

`kind` bestimmt die Darstellung:

- `text` zeigt nur die Beschriftung und ist Standard.
- `icon` setzt das Symbol aus `icon` vor die Beschriftung.
- `checkbox` zeigt ein Kontrollkästchen entsprechend dem Auswahlzustand.
- `avatar` zeigt das Bild aus `avatar-image-url` mit `avatar-title` als Name, standardmäßig `text`.
- `color` zeigt eine Farbmarkierung. `color-class` legt ihre Hintergrundfarbe fest, etwa `bg-error`.

`kind` gilt innerhalb und außerhalb eines Dropdowns.

:::example {id="smart-components/list-item/kinds" label="Fünf Arten von Zeilen"}
:::

### Größe

`size` • Standardwert `1` • [Referenz](#attribute)

`size` wählt `1/3`, `1/2`, `1`, `2` oder `3`. Ohne Angabe übernimmt die Option die Größe des Dropdowns. Einzeilige Einträge sind so hoch wie ein Steuerelement auf derselben Stufe.

:::example {id="smart-components/list-item/sizes" label="Größen von 1/3 bis 3"}
:::

### Zweite Textzeile

`supporting`, `text`, `icon` • [Referenz](#attribute)

`supporting` oder ein Kind mit `slot="supporting"` fügt eine kleinere Textzeile unter dem Titel hinzu. Auf `1/3` und `1/2` verwendet sie `1/3`, auf `1` die Stufe `1/2`, auf `2` die Stufe `1` und auf `3` die Stufe `2`. Die Höhe wächst um diese Zeile. Das gilt für `text`, `icon` und `checkbox`.

:::example {id="smart-components/list-item/supporting" label="Zweite Zeile"}
:::

## Zustände

### Ausgewählt

`selected` • [Referenz](#attribute)

`selected` wählt eine Option beim Laden aus. Ein ausgewählter allgemeiner Listeneintrag erhält `aria-current="true"`.

:::example {id="smart-components/list-item/state-selected" label="Ausgewählte Zeile"}
:::

### Deaktiviert

`disabled` • [Referenz](#attribute)

`disabled` verhindert die Auswahl. Die Pfeiltasten überspringen die deaktivierte Zeile.

:::example {id="smart-components/list-item/state-disabled" label="Deaktivierte Zeile"}
:::

## Verhalten

### Listenzeile

Außerhalb eines Dropdowns ist `<sf-list-item>` eine allgemeine Zeile für Nachrichten, Dialoge, Editorblöcke oder Datensätze. Die Bereiche `leading`, `text` und `trailing` entsprechen denen einer Dropdown-Option. Die folgenden Funktionen sind innerhalb des Dropdowns deaktiviert und ändern seine Optionen nicht.

| Attribut | Wirkung |
|:---|:---|
| `interactive` | Gibt der Zeile eine Reaktion auf Überfahren, Tastaturfokus und `selected`. Der Zeiger wird zur Hand. Klick oder Eingabe löst `sf-list-item-open` mit `{id, trigger}` aus, wobei `id` aus `value` stammt. Klicks auf ein Steuerelement in der Zeile, etwa eine Aktion in `trailing`, bleiben bei diesem Steuerelement. |
| `sortable-item="<id>"` | Kennzeichnet die Zeile als Element des umgebenden `sf-sortable`. Sie erhält einen Ziehgriff vor dem Inhalt und `data-sf-sortable-item` an ihrem Block. |
| `pinned` | Fixierte Zeile ohne Ziehgriff, die nicht Teil von `sf-sortable` ist. Der Platz des Griffs bleibt frei, damit die Texte bündig stehen. |

:::example {id="smart-components/list-item/rows" label="Interaktive Zeilen" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### Tastatur

**Ein Tabstopp pro Liste.** Bewegliche und interaktive Zeilen teilen sich einen Tabstopp im nächsten `sf-sortable`, `[role="listbox"]`, `[role="list"]` oder `[data-sf-list]`, sonst im Elternelement. `Tab` erreicht die zuletzt fokussierte Zeile, sonst die ausgewählte oder erste. Pfeiltasten nach oben und unten, Pos1 und Ende wechseln zwischen Zeilen und überspringen deaktivierte. Ein Steuerelement in `trailing` hat einen eigenen Tabstopp. Für nur einen Stopp geben Sie ihm `tabindex="-1"` und bieten dieselbe Aktion auf einem anderen Weg an, etwa im Kontextmenü der Zeile.

### Reihenfolge ändern

Leertaste oder Eingabe nimmt die Zeile auf, Pfeiltasten verschieben sie, Leertaste oder Eingabe legt sie ab. Deshalb öffnet Eingabe eine verschiebbare Zeile nicht. Dazu dient ein Klick. Der Ziehgriff ist beim Überfahren und bei Fokus sichtbar, auf Touchscreens immer. Sein reservierter Platz verhindert Verschiebungen beim Einblenden. Wenn die Anwendung nach `sf-sortable-move` neu rendert, sortiert sie die `sf-list-item`-Elemente selbst um.

## Barrierefreiheit

- Dropdown-Optionen erhalten `role="option"`, `aria-selected` und `aria-disabled`. Ihr Name stammt aus `text`. Mit `aria-label` präzisieren Sie eine abgekürzte oder mehrdeutige Beschriftung.
- Das Dropdown steuert die Tastatur. Die Pfeiltasten bewegen die Auswahl, Pos1 und Ende springen zum ersten und letzten Eintrag, Eingabe und Leertaste wählen und Escape schließt die Liste.
- Symbol, Avatar, Farbmarkierung und Kontrollkästchen sind dekorativ und haben keinen eigenen Tabstopp. Setzen Sie keine Links, Schaltflächen oder Felder in eine Dropdown-Option. Die Option bietet nur eine Aktion an: die Auswahl.
- Die Farbmarkierung darf nicht der einzige Unterschied zwischen den Optionen sein. Geben Sie jeder einen Namen.
- Bei allgemeinen Listen weist die Liste selbst die Rolle zu. Die ausgewählte Zeile erhält `aria-current="true"`, die deaktivierte `aria-disabled="true"`. Ein innerer Rahmen zeigt den Tastaturfokus.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `value` | Zeichenfolge | leer | — | Zeilen-ID. Das übergeordnete `sf-dropdown` liest sie als maschinenlesbaren Wert. Die Öffnungsanfrage meldet sie als `id`. |
| `kind` | Zeichenfolge | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | Inhalt der Zeile: Text, Symbol, Kontrollkästchen, Avatar oder Farbmarkierung. |
| `size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Stufe für Text, Bild und Höhe. Eine einzeilige Zeile entspricht dem Steuerelement derselben Stufe, zwei Zeilen der nächsten. |
| `text` | Zeichenfolge | leer | — | Titel der Zeile. |
| `icon` | Zeichenfolge | `person` | — | Symbol aus Material Symbols am Zeilenanfang. |
| `disabled` | Ja/Nein | nein | — | Zeigt die Zeile deaktiviert an und unterdrückt ihre Aktion. |
| `color-class` | Zeichenfolge | `bg-tertiary` | — | Hintergrund-Utility für den Farbmarker, etwa `bg-success`. |
| `avatar-image-url` | Zeichenfolge | leer | — | Bild für einen Eintrag mit Avatar. Ohne Bild erscheint ein Platzhalter. |
| `avatar-title` | Zeichenfolge | leer | — | Name des Avatars. Ohne Angabe gilt `text`. |
| `supporting` | Zeichenfolge | leer | — | Zweite Textzeile unter dem Titel. |
| `interactive` | Ja/Nein | nein | — | Zeile mit Tabstopp innerhalb ihrer Liste, die sich per Klick oder Eingabe öffnen lässt. |
| `sortable-item` | Zeichenfolge | leer | — | ID der Zeile im umgebenden `sf-sortable`. Zeigt einen Ziehgriff. |
| `pinned` | Ja/Nein | nein | — | Nicht verschiebbare Zeile in einer sortierbaren Liste. Der Ziehgriff fehlt, sein Platz bleibt frei. |
| `divided` | Ja/Nein | nein | — | Eingerückte Trennlinie unter der Zeile, vom Text bis zum Ende. Die letzte Zeile hat keine Linie (C148 (4)). Ohne Wert fehlen Trennlinien. |
| `lines` | Zeichenfolge | `1` | `1`, `2` | Titelzeilen bis zu den Auslassungspunkten, etwa bei Dokumentnamen, die sich erst am Ende unterscheiden (C148 (5)). Die zweite Textzeile bleibt einzeilig. Der vollständige Titel steht im Tooltip. |
| `checked` | Ja/Nein | nein | — | Markiert das Kontrollkästchen einer Listenzeile oder einer Mehrfachauswahl. `selected` markiert es ebenfalls. |
| `selected` | Ja/Nein | nein | — | Hebt die ausgewählte Zeile hervor. Eine Dropdown-Option meldet `aria-selected`, eine allgemeine Zeile mit wechselndem Fokus `aria-current`. Ihr Kontrollkästchen ist markiert. |
| `aria-label` | Zeichenfolge | leer | — | Zugänglicher Name anstelle des Textes bei Optionen und Zeilen mit wechselndem Fokus. Eine Option zeigt ihn auch als Tooltip. Ohne Wert gilt der Text. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.
Die Eigenschaft zu `value` heißt `itemValue`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | Eine interaktive Zeile wurde per Klick oder Eingabe aktiviert. `id` stammt aus `value`. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-list-item>`, Vertrag `smart.list-item`, Version `1.7.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: In Produkten im Einsatz und in späteren Ausgaben änderbar. |
| Vor dem Laden | Zeilenförmiger Platzhalter beim Laden des Codes, den der Server als `data-sf-skeleton="line"` ausgibt. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Keine eigene Screenreader-Rolle. Benötigt Beschriftung oder `aria-label`. Tastatur: `↓`, `↑`, Pos1, Ende, `→`, `←`, Eingabe, Leertaste und Escape. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-item` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-item` |

## Siehe auch

- [Dropdown-Liste](/de/smart/navigation/dropdown/) – Das Dropdown verwaltet seine Optionen.
- [Dropdown-Liste mit CSS-Klassen](/de/components/navigation/dropdown/) – Klassen für Listeneinträge.
