---
title: "E-Mail-Struktur"
description: "Zeigt E-Mail-Einstellungen, Blockzeilen in Dokumentreihenfolge und eine Aktion zum Einfügen. Die Anwendung ändert die E-Mail."
---

# E-Mail-Struktur

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

Der Strukturbereich zeigt die E-Mail-Einstellungen, eine Zeile pro Block in der Reihenfolge der E-Mail und eine Schaltfläche zum Hinzufügen von Blöcken. Er meldet die angeforderten Aktionen. Die Anwendung aktualisiert die E-Mail und liefert die Zeilen zurück. Platzieren Sie den Strukturbereich in der linken Spalte des Editors gleich neben der Bibliothek.

**Komponente aus dem Paket `mail`.** Sie gehört zu [SIMAI Mail](/de/sets/mail/)
(`simai/ui-mail`, npm `@simai-studio/mail`) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Die Komponentenversionen stehen unter
[Paketausgabe](/de/sets/mail/#paketausgabe).

## Beispiel

:::example {id="smart-components/mail-structure/overview" label="Überschrift ausgewählt"}
:::

## Markup

Im Markup stehen der Tag und seine Attribute. Das Skript übergibt die
lokalisierten Daten in den Eigenschaften.

## Varianten

### E-Mail-Einstellungen ausgewählt

:::example {id="smart-components/mail-structure/settings" label="E-Mail-Einstellungen ausgewählt"}
:::

## Zustände

### E-Mail ohne Inhaltsblöcke

:::example {id="smart-components/mail-structure/empty" label="E-Mail ohne Inhaltsblöcke"}
:::

## Verhalten

### Daten

```js
structure.rows = [
  {id: 'b1', title: 'Kopfbereich · Logo', icon: 'image', family: 'header'},
  {id: 'b2', title: 'Überschrift', summary: 'Herbst-Newsletter', icon: 'title'},
  {id: 'b5', title: 'Fußbereich · Einfach', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: 'Grundelemente'}, {value: 'text', label: 'Text', icon: 'notes'}];
```

Ein leerer Wert für `selected` wählt die E-Mail-Einstellungen.
Ohne `inserterItems` gibt es zwischen den Zeilen keine Einfügepunkte.

### Kopf- und Fußbereich

Eine Zeile mit `family` ist fest verankert. Eine Stecknadel ersetzt
den Ziehgriff. Die Zeile lässt sich weder verschieben noch kopieren
oder löschen. Die Aktion antwortet mit `refused pinned` und meldet
dies in der Statuszeile. Einfügen und Verschieben sind nur zwischen
Kopf- und Fußbereich möglich. Zielt eine Aktion davor oder dahinter,
enthält `index` im Ereignis die nächstgelegene zulässige Position.
Fehlen Inhaltsblöcke, steht „Ersten Block hinzufügen“ vor dem
Fußbereich und die separate Zeile „Block hinzufügen“ entfällt.

### Ereignisse

| Ereignis | Auslöser | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | Auswahl einer Zeile oder der E-Mail-Einstellungen. Leere `id` bedeutet Einstellungen, `keyboard` steht für Tastaturauswahl. | `{id, keyboard}` |
| `sf-mail-structure-move` | Ziehen, Alt+Pfeiltasten oder „⋯“ | `{id, index}` |
| `sf-mail-structure-insert` | Einfügepunkt zwischen Zeilen | `{type, index}` |
| `sf-mail-structure-add` | „Block hinzufügen“. Die Anwendung bestimmt den Einfügeort. | `{}` |
| `sf-mail-structure-duplicate` | „Duplizieren“ im Menü „⋯“ | `{id}` |
| `sf-mail-structure-delete` | „Löschen“ im Menü „⋯“ oder Entf | `{ids: [id], id}` |
| `sf-mail-structure-replace` | „Variante wechseln …“ im Menü „⋯“ für Kopf- oder Fußbereich | `{family}` |

### Aktionen

| Aktion | Wirkung | Antwort |
|:---|:---|:---|
| `select {id}` | wählt die Zeile aus | `applied`; `refused unknown` |
| `move {id, index}` oder `{id, by}` | fordert eine Verschiebung an | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | fordert einen neuen Block an | `applied`; `refused unknown` |
| `add` | entspricht „Block hinzufügen“ | `applied` |
| `duplicate {id}` | fordert eine Kopie an | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | fordert das Löschen an | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | fordert eine andere Variante für einen verankerten Bereich an | `applied`; `refused unknown`, `not-pinned` |

## Barrierefreiheit

Die Einstellungen stehen vor der Blockliste. In der Liste hat die
ausgewählte Zeile einen Tabstopp. Pfeiltasten, Pos1 und Ende bewegen
den Fokus. Enter und die Leertaste wählen aus. Alt+Pfeiltasten verschiebt,
Entf löscht und Umschalt+F10 öffnet „⋯“. Der barrierefreie Name des
Menüs lautet „Aktionen für Block: &lt;Titel&gt;“ und unterscheidet die
Zeilen. Die gewählte Zeile ist mit `aria-current` gekennzeichnet.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `selected` | Zeichenfolge | leer | — | Gewählter Block. Ein leerer Wert wählt die E-Mail-Einstellungen. |
| `rows` | Liste von Objekten | `[]` | — | Je eine Zeile pro Block in E-Mail-Reihenfolge: `{id, title, summary, icon, family}`. Mit `family` sind Kopf- und Fußbereich (`header`, `footer`) fest verankert. Einfügen ist zwischen ihnen möglich. |
| `inserter-items` | Liste von Objekten | `[]` | — | Blocktypen für Einfügepunkte zwischen Zeilen, im Format von `sf-sortable`: `{value, label, icon, caption, keywords}` und `{type: 'heading', label}`. Ein leeres Array blendet die Einfügepunkte aus. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der integrierten Rendervorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa `iconStart`
zu `icon-start`. Die Eigenschaft zu `template` heißt `templateName`.

### Methoden

| Methode | Rückgabe | Wirkung |
|:---|:---|:---|
| `select(id: any)` | Objekt | Wählt den Block wie seine Zeile. Ohne `id` werden die E-Mail-Einstellungen ausgewählt. Ein unbekannter Block ergibt `refused unknown`. |
| `move(id: any, index: number, by: number)` | Objekt | Verschiebt den Block zu `index` oder um `by` Schritte zwischen den verankerten Bereichen. `refused pinned` gilt für verankerte Bereiche, `unchanged` bei unveränderter Position. |
| `insert(type: any, index: number)` | Objekt | Fordert wie ein Einfügepunkt einen Block an. Ein nicht angebotener Typ ergibt `refused unknown`. |
| `add()` | Objekt | Fordert wie „Block hinzufügen“ einen Block an. |
| `duplicate(id: any)` | Objekt | Fordert eine Kopie an. Ein verankerter Bereich ergibt `refused pinned`. |
| `delete(id: any)` | Objekt | Fordert per `delete` das Löschen an. Ein verankerter Bereich ergibt `refused pinned`. |
| `replace(id: any)` | Objekt | Fordert eine andere Variante eines verankerten Bereichs an. Bei einem normalen Block folgt `refused not-pinned`. |

### Ereignisse

Die Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben folgen dem [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen im
[Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | Der Block wurde gewählt: `{id, keyboard}`. Leere `id` bedeutet E-Mail-Einstellungen. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | Verschieben des Blocks zu dieser Position: `{id, index}`. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | Einfügen eines Blocks dieses Typs an der angegebenen Position: `{type, index}`. |
| `sf-mail-structure-add` | leeres Objekt | Ein Block wurde angefordert. Die Anwendung bestimmt den Einfügeort. |
| `sf-mail-structure-duplicate` | `{ id: any }` | Kopie des Blocks angefordert: `{id}`. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | Löschen des Blocks angefordert: `{ids: [id], id}`. |
| `sf-mail-structure-replace` | `{ family: any }` | Andere Variante des Bereichs angefordert: `{family}`. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-mail-structure>`, Vertrag `smart.mail-structure`, Version `1.1.2` |
| Paket | `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Vorschau. Änderungen in späteren Ausgaben sind möglich. Die Komponente setzt eine Anwendung an der Host-Schnittstelle voraus. |
| Barrierefreiheit | Wird als Liste vorgelesen. Die Komponente vergibt ihren Namen. Tastatur: `Tab`, `Enter`, `Space`, `↑`, `↓`, `Home`, `End`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Delete`, `Shift+F10`. |
| Quelle | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| Klassenregel | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
