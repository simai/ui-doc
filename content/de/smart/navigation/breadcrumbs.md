---
title: "Brotkrumennavigation"
description: "Den Pfad von der Startseite zur aktuellen Seite anzeigen und lange Pfade einklappen."
---

# Brotkrumennavigation

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

Die Brotkrumennavigation zeigt, wo die aktuelle Seite in der Hierarchie der Website liegt. Sie verlinkt die übergeordneten Seiten und endet mit dem Namen der aktuellen Seite. Lange Pfade werden automatisch eingeklappt. Übergeben Sie den Pfad als Zeichenfolge oder als strukturierte Daten. Die Navigation eignet sich ab der dritten Ebene, wenn Besucher zu einem übergeordneten Bereich zurückkehren möchten.

Für statisches Markup ohne JavaScript verwenden Sie die [klassenbasierte Brotkrumennavigation](/de/components/navigation/breadcrumbs/).

## Beispiel

:::example {id="smart-components/breadcrumbs/overview" label="Pfad zu einem Produkt" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## Markup

Geben Sie den Pfad mit `items` an.

```html
<sf-breadcrumbs aria-label="Produktpfad" items="Katalog::href=/catalog|Leuchten"></sf-breadcrumbs>
```

In der Kurzschreibweise trennt `|` die Einträge. Nach `::` folgen kommagetrennte Felder, etwa in `Katalog::href=/catalog|Leuchten`. Möglich sind `href`, `icon`, `target`, `rel`, `aria-label` und das Flag `disabled`. Alternativ übergeben Sie ein JSON-Array mit denselben Feldern und dem Text in `label` oder verwenden Kindelemente vom Typ `<sf-breadcrumbs-item>` mit den entsprechenden Attributen.

Der letzte Eintrag steht für die aktuelle Seite. Er erscheint als Text mit `aria-current="page"`. Andere Einträge mit `href` sind Links. Einträge ohne URL werden zu Schaltflächen. Die Anwendung kann auf ihre Aktivierung reagieren.

## Varianten

### Symbol

`separator-icon`, `home-label`, `home-icon` • [Attributreferenz](#attribute)

Mit `icon` fügen Sie einem Eintrag ein Symbol hinzu. Mit `separator-icon` ersetzen Sie das Trennsymbol `chevron_right`. Für den ersten Eintrag ohne eigene Beschriftung legen Sie mit `home-label` und `home-icon` Text und Symbol fest.

:::example {id="smart-components/breadcrumbs/icons" label="Symbol"}
:::

### Lange Pfade

`max-items` • Standardwert `0` • [Attributreferenz](#attribute)

Passt der Pfad nicht in eine Zeile, fasst die Komponente mittlere Einträge unter einem Auslassungszeichen (…) zusammen. Der erste und der letzte Eintrag bleiben sichtbar. Wird die Schaltfläche (…) aktiviert, enthält `item.hiddenItems` die verborgenen Einträge. Mit `max-items` ab 3 begrenzen Sie zusätzlich deren sichtbare Anzahl. Der Standardwert `0` setzt keine feste Obergrenze.

:::example {id="smart-components/breadcrumbs/long-path" label="Langer Pfad"}
:::

### Aktuelle Seite

`current` • Standardwert `last` • [Attributreferenz](#attribute)

Mit `current="last"` erscheint der letzte Eintrag als Text für die aktuelle Seite. Steht der Seitentitel bereits als Überschrift unterhalb des Pfads, können Sie mit `current="none"` nur die übergeordneten Seiten anzeigen. Jeder Eintrag mit einer URL bleibt dann ein Link. In der Kopfzeile `sf-header-page` ist dies die Voreinstellung.

:::example {id="smart-components/breadcrumbs/current" label="Aktuelle Seite und übergeordnete Links vor einer Überschrift"}
:::

### Benachbarte Bereiche

`siblings` • [Attributreferenz](#attribute)

Mit `siblings` erhält ein Eintrag eine Pfeilschaltfläche für ein Menü mit Bereichen derselben Ebene. So können Besucher direkt von Bratpfannen zu Stielkasserollen wechseln. Übergeben Sie das Feld `siblings` des Eintrags als Liste von Objekten der Form `{label, href}`. Ohne benachbarte Bereiche erscheint kein Pfeil.

:::example {id="smart-components/breadcrumbs/siblings" label="Menü mit benachbarten Bereichen"}
:::

## Zustände

### Deaktivierter Eintrag

Setzen Sie für den betreffenden Eintrag das Flag `disabled`.

:::example {id="smart-components/breadcrumbs/state-disabled" label="Deaktivierter Eintrag"}
:::

## Verhalten

### Eintrag aktivieren

Bei Aktivierung wird das aufsteigende, abbrechbare Ereignis `sf-breadcrumbs-press` ausgelöst. In `event.detail` stehen `item` (mit `label`, `href`, `value`, `ellipsis` und weiteren Feldern), `index` (Position unter den sichtbaren Einträgen) und `items` (alle sichtbaren Einträge). Der mit `onItemClick(handler)` registrierte Handler erhält `(item, detail, event)`.

Mit `event.preventDefault()` verhindern Sie nur das Aufklappen des Auslassungszeichens. Der Browser folgt einem Link mit `href` weiterhin.

Geben Sie in einer Single-Page-Anwendung einen `value` ohne `href` an. Der Eintrag erscheint als Schaltfläche und die Anwendung übernimmt die Navigation.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

Im Beispiel hat jeder Eintrag einen `value` und kein `href`. Ein kleiner Router zeigt den gewählten Bereich ohne Neuladen an.

:::example {id="smart-components/breadcrumbs/router" label="Navigation ohne Neuladen" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## Barrierefreiheit

- Das Wurzelelement ist ein benannter `nav`-Bereich. Der deutsche Standardname lautet „Brotkrumennavigation“. Gibt es mehrere solcher Pfade auf der Seite, vergeben Sie jeweils ein eigenes `aria-label`.
- Die Schaltfläche (…) trägt standardmäßig den lokalisierten Namen „Ausgeblendete Ebenen zeigen“. Mit `expand-label` ändern Sie ihn.
- Links und die Schaltfläche (…) sind über `Tab` erreichbar. Die aktuelle Seite ist mit `aria-current="page"` gekennzeichnet und gehört nicht zur Tab-Reihenfolge.
- Trennzeichen und Symbole sind für assistive Technik ausgeblendet. Verwenden Sie bei Einträgen ohne sichtbaren Text das Feld `aria-label`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `current` | Zeichenfolge | `last` | `last`, `none` | Legt die aktuelle Seite fest. Bei `last` gilt der ausdrücklich als aktuell markierte Eintrag, sonst der letzte, sofern er nicht `current: false` angibt. Bei `none` bleiben alle übergeordneten Einträge mit URL verlinkt. Im Pfad-Slot von `sf-header-page` gilt standardmäßig `none`. |
| `siblings` | boolesch | false | — | Zeigt die benachbarten Bereiche aus `items[].siblings` über eine Pfeilschaltfläche im Menü an. |
| `separator-icon` | Zeichenfolge | `chevron_right` | — | — |
| `home-icon` | Zeichenfolge | `home` | — | — |
| `home-label` | Zeichenfolge | leer | — | — |
| `item-class` | Zeichenfolge | leer | — | — |
| `link-class` | Zeichenfolge | leer | — | — |
| `current-class` | Zeichenfolge | leer | — | — |
| `separator-class` | Zeichenfolge | leer | — | — |
| `container-class` | Zeichenfolge | leer | — | — |
| `expand-label` | Zeichenfolge | — | — | Ohne Angabe gilt die Beschriftung der Seitensprache, auf Deutsch „Ausgeblendete Ebenen zeigen“. |
| `expand-on-ellipsis` | boolesch | true | — | Öffnet beim Aktivieren von (…) das Menü der verborgenen Einträge. Bei `false` verarbeitet die Seite `sf-breadcrumbs-press` selbst. |
| `max-items` | Ganzzahl | `0` | ab 0 | Begrenzt ab 3 die Zahl sichtbarer Einträge: Anfang, (…) und Ende. Bei 0 klappt der Pfad nur bei Platzmangel ein. |
| `aria-label` | Zeichenfolge | leer | — | Ohne Angabe gilt die Beschriftung der Seitensprache, auf Deutsch „Brotkrumennavigation“. |
| `items` | Array | `[]` | — | — |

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
| `getCapturedItems()` | Array of objects | Liest die erfassten Kindelemente `sf-breadcrumbs-item` als Objekte mit den Feldern `label`, `href`, `icon`, `current`, `active`, `disabled`, `ellipsis`, `target`, `rel`, `itemClass`, `containerClass`, `ariaLabel`, `value` und `hiddenItems`. |
| `getDisplayItems(items?: array)` | Array of objects | Liefert die Einträge der sichtbaren Darstellung. Solange (…) geschlossen ist, ersetzt ein Auslassungseintrag alle wegen `max-items` oder Platzmangel verborgenen Einträge. Die Einträge erhalten neue Indizes. Höchstens einer ist aktuell. |
| `setState(nextState?: object)` | Objekt | Schreibt die Schlüssel als Hostattribute (camelCase wird zu kebab-case). Arrays werden als JSON geschrieben, `true` als leeres Attribut. `false`, `null` und `undefined` entfernen das Attribut. Gibt das Element zurück. |
| `onItemClick(handler: function, options?: object\|boolean)` | Objekt | Registriert einen Handler für `sf-breadcrumbs-press`. Er erhält `(item, detail, event)`. Gibt das Element zurück. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-breadcrumbs>`, Vertrag `smart.breadcrumbs`, Version `1.2.11` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="line"` einen zeilenförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Navigationsbereich. Vergeben Sie eine Beschriftung oder ein `aria-label`. Tab bewegt den Fokus. Eingabe aktiviert Links. Eingabe und Leertaste aktivieren die Schaltfläche (…). |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/breadcrumbs` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-breadcrumbs` |

## Siehe auch

- [Schritte](/de/smart/navigation/steps/) zeigt die Etappen eines Ablaufs.
- [Baum](/de/smart/navigation/tree/) zeigt die gesamte Hierarchie.
- [Klassenbasierte Brotkrumennavigation](/de/components/navigation/breadcrumbs/) stellt denselben Pfad mit statischem Markup dar.
- Rezepte: [Administrationsoberfläche](/de/recipes/navigate/admin-frame/), [Datensatzkarte](/de/recipes/edit/record-card/), [Datensatzliste](/de/recipes/find/resource-list/)
