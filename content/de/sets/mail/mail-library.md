---
title: "E-Mail-Blockbibliothek"
description: "Fügt gruppierte Blöcke mit Kategorien, Suche und Varianten für Kopf- und Fußbereich zur E-Mail hinzu."
---

# E-Mail-Blockbibliothek

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

Die Bibliothek gruppiert verfügbare E-Mail-Blöcke nach ihrem Zweck. Sie bietet Kategoriefilter, eine Suche nach Titel und Beschreibung sowie Varianten für Kopf- und Fußzeile. Jede Zeile meldet die Auswahl. Die Anwendung entscheidet, wo der Block eingefügt wird, und aktualisiert die E-Mail. Platzieren Sie die Bibliothek in der linken Spalte des Editors.

**Komponente aus dem Paket `mail`.** Sie gehört zu [SIMAI Mail](/de/sets/mail/)
(`simai/ui-mail`, npm `@simai-studio/mail`) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Die Komponentenversionen stehen unter
[Paketausgabe](/de/sets/mail/#paketausgabe).

## Beispiel

:::example {id="smart-components/mail-library/overview" label="Gruppierte Blöcke und aktuelle Variante des Kopfbereichs"}
:::

## Markup

Im Markup steht der Tag. Das Skript übergibt die lokalisierten Blöcke
über Eigenschaften.

- `groups` enthält die Gruppen `{id, title}` in der Anzeigereihenfolge. Fehlt die Gruppe eines Blocks, wird der Block ausgeblendet.
- `items` enthält die Blöcke als `{type, title, purpose, icon, group, sample}`. Jeder Block hat eine Zeile. `sample` ist optional.
- `places` enthält die Bereiche, die in jeder E-Mail vorkommen: `{family, title, current, items}`.

## Varianten

### Kategorie

`category` ist `all` oder die `id` einer Gruppe. Die Schaltflächen über
der Liste ändern die Kategorie. Sie stehen in einer Reihe und werden bei
Platzmangel scrollbar. Bei einer ausgewählten Kategorie blendet die
Bibliothek Kopf- und Fußbereich aus und konzentriert sich auf die
Inhaltsblöcke. Bei einer unbekannten `id` zeigt sie alle Gruppen an. So
bleibt die Bibliothek bei einem veralteten Filter nutzbar.

:::example {id="smart-components/mail-library/category" label="Kategorie „Produkte“ ausgewählt"}
:::

### Nur eine Gruppe

Die Kategorieauswahl wird angezeigt, sobald es mehr als eine Gruppe gibt.

:::example {id="smart-components/mail-library/one-group" label="Eine Gruppe ohne Kategorieauswahl"}
:::

## Zustände

### Keine Ergebnisse

`query` ist der Suchtext. Das interne Eingabefeld aktualisiert ihn beim
Tippen. Die Suche berücksichtigt Titel, Zweck und Typ. Gruppen ohne Treffer
werden ausgeblendet. Bleibt kein Treffer, erscheint „Keine Ergebnisse“.

:::example {id="smart-components/mail-library/nothing-found" label="Suche ohne Treffer"}
:::

## Verhalten

### Daten und Ereignisse

- `sf-mail-library-add` — `{type}`. Der Block einer Zeile wurde zum Einfügen ausgewählt.
- `sf-mail-library-replace` — `{family, type}`. Eine andere Variante für Kopf- oder Fußbereich wurde gewählt. Die Anwendung ersetzt sie in einem rückgängig zu machenden Schritt und gibt den neuen Wert `current` über `places` zurück.

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: 'Grundelemente'}, {id: 'commerce', title: 'Produkte'}];
library.items = [
  {type: 'heading', title: 'Überschrift', purpose: 'Kernaussage der E-Mail', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Preis', purpose: 'Aktueller und früherer Preis', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### Kopf- und Fußbereich

Die aktuelle Variante aus `current` ist mit einem Häkchen markiert. Ein
erneutes Aktivieren löst kein Ereignis aus. Die Bereiche sind in der
Kategorie „Alle“ sichtbar.

### Aktionen

Die Anwendung kann die gleichen Aktionen auslösen wie ein Nutzer:
`search {query}`, `filter {category}`, `add {type}` und
`replace {family, type}`. Unbekannte Blöcke oder Varianten werden mit
`refused unknown` abgelehnt, die aktuelle Variante mit `refused current`.

## Barrierefreiheit

- Mit `Tab` erreichen Sie das Suchfeld, die Kategorien und dann die Zeilen. Jede Zeile ist eine Schaltfläche. `Enter` und `Space` fügen den Block ein oder wechseln die Variante.
- Die ausgewählte Kategorie und die aktuelle Variante tragen `aria-pressed="true"`.
- Jede Gruppe hat `role="group"` und einen Namen. Der Name der Schaltfläche enthält Titel, Zweck und Aktion. So lässt sie sich per Sprachbefehl mit dem Blocknamen ansprechen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `query` | Zeichenfolge | leer | — | Suchtext, den das interne Eingabefeld beim Tippen aktualisiert. Durchsucht Titel, Zweck und Typ. |
| `category` | Zeichenfolge | `all` | — | `all` oder die `id` einer Gruppe wie bei einer Auswahl am Kategorieumschalter. Eine unbekannte `id` zeigt alle Gruppen. |
| `items` | Liste von Objekten | `[]` | — | Je ein Block pro Zeile: `{type, title, purpose, icon, group, sample?}` mit lokalisierten Texten. Fehlt die Gruppe in `groups`, wird der Block ausgeblendet. |
| `groups` | Liste von Objekten | `[]` | — | Gruppen in Anzeigereihenfolge: `{id, title}`. Bei mehreren Gruppen erscheinen „Alle“ und eine Auswahl für jede Gruppe über der Liste. |
| `places` | Liste von Objekten | `[]` | — | Bereiche jeder E-Mail („Kopfbereich“, „Fußbereich“) und ihre Varianten: `{family, title, current, items: [{type, title, purpose, icon}]}`. Die aktuelle Variante ist markiert und lässt sich nicht erneut auswählen. Sichtbar nur unter „Alle“. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | `default` | Name der integrierten Rendervorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa `iconStart`
zu `icon-start`. Die Eigenschaft zu `template` heißt `templateName`.

### Methoden

| Methode | Rückgabe | Wirkung |
|:---|:---|:---|
| `search(args: object)` | Objekt | Setzt wie das Suchfeld `query` und filtert sofort. |
| `filter(args: object)` | Objekt | Zeigt wie der Kategorieumschalter eine bestimmte Gruppe oder alle Gruppen an. |
| `add(args: object)` | Objekt | Fordert wie die Blockzeile das Einfügen mit `add {type}` an. Bei unbekanntem Block folgt `refused unknown`. |
| `replace(args: object)` | Objekt | Wählt wie die Variantenzeile mit `replace {family, type}` eine Variante. Für die aktuelle Variante folgt `refused current`. |

### Ereignisse

Die Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben folgen dem [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen im
[Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | Ein Block wurde zum Einfügen ausgewählt: `{type}`. Die Anwendung bestimmt den Einfügeort und ändert die E-Mail. |
| `sf-mail-library-replace` | `{ family: any, type: any }` | Eine andere Bereichsvariante wurde ausgewählt: `{family, type}`. Die Anwendung ersetzt den Block. Die aktuelle Variante löst kein Ereignis aus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-mail-library>`, Vertrag `smart.mail-library` der Version `1.0.8` |
| Paket | `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | Vorschau. Änderungen in späteren Ausgaben sind möglich. Die Komponente setzt eine Anwendung an der Host-Schnittstelle voraus. |
| Barrierefreiheit | Wird als Gruppe vorgelesen. Die Komponente vergibt ihren Namen. Tastatur: `Tab`, `Enter`, `Space`. |
| Quelle | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| Klassenregel | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
