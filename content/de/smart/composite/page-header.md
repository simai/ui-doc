---
title: "Seitenkopf"
description: "Seitentitel, Navigationspfad, Zurück-Schaltfläche, Favoriten, Aktionen und Registerkarten in einer Anwendung anzeigen."
---

# Seitenkopf

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

Der Seitenkopf zeigt, welche Seite einer Anwendung gerade geöffnet ist. Hier stehen Navigationspfad, Titel, Favoritenstern, Aktionen und Registerkarten. Anwendungen mit Seitenmenü wie eine Administrationsoberfläche, SIMAI Pro oder ein E-Mail-Programm benötigen keine separate obere Leiste. Jede Seite beginnt im Arbeitsbereich neben dem [Administrationsmenü](/de/sets/admin/admin-menu/) mit ihrem eigenen Kopf. Das Menü kennzeichnet den Bereich, der Kopf die konkrete Seite und ihre Aktionen. Für Websites gibt es die [Website-Kopfzeile](/de/smart/composite/site-header/).

## Beispiel

:::example {id="smart-components/page-header/overview" label="Seitenkopf einer Datensatzliste"}
:::

## Markup

Geben Sie den Titel an. Pfad und Aktionen fügen Sie über Slots ein:

```html
<sf-header-page heading="Lösungskatalog">
  <sf-breadcrumbs slot="path" aria-label="Brotkrumennavigation" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="Erstellen"></sf-button>
</sf-header-page>
```

`heading` enthält den Seitentitel. Die Komponente rendert ihn als `h1` in Überschriftenstufe 4 (20/24, auf Smartphones 16/18). Ein langer Titel bleibt einzeilig und endet mit Auslassungspunkten.

Mit `count` zeigen Sie die Anzahl der Datensätze auf Seiten ohne Tabellenfuß an, etwa in einem Ordner oder in den Einstellungen. Auf Listenseiten enthält der Tabellenfuß bereits den Bereich und die Gesamtzahl, etwa „1–50 von 448“. Ein leerer Wert blendet den Zähler aus.

Die Slots haben folgende Aufgaben:

- `path` enthält oberhalb der Titelzeile den Navigationspfad, normalerweise die [Brotkrumennavigation](/de/smart/navigation/breadcrumbs/).
- `actions` enthält die Seitenaktionen am Zeilenende mit 8 px Abstand. Der Kopf platziert die primäre Aktion (eine gefüllte Schaltfläche pro Seite) zuletzt. Umrandete und dezente Aktionen stehen davor in Seitenreihenfolge. Der Kopf verschiebt die vorhandenen Knoten. So folgen Lesereihenfolge und Tabulatorfokus der sichtbaren Reihenfolge.
- `start` enthält ein Bedienelement vor dem Titel, etwa die Zurück-Schaltfläche einer aus einer Liste geöffneten Seite (eine dezente `sf-button-icon` mit `arrow_back`) oder ☰ auf einem Smartphone.
- `tabs` enthält die Seitenansichten als `sf-tabs` mit `type="underline"`. Ihre Linie bildet die Unterkante des Seitenkopfs. Setzen Sie die Registerkarten ohne Zwischenraum in den Slot.

Die Seite bestimmt die Darstellung der Schaltflächen in `actions`. Der Kopf ordnet sie an und liefert die Beschriftungen des Sterns und des Hinweises „Alle Websites“ in der Seitensprache.

## Varianten

### Aktionen bei Platzmangel

`overflow`, `priority` • Standard: `more` • [Attributreferenz](#attribute)

Bei Platzmangel verschiebt der Kopf Aktionen vom Zeilenende in das Menü „Mehr“ (⋯). Die dezente Symbolschaltfläche des Menüs entspricht der Größe der anderen Aktionen. Mit `priority` steuern Sie die Reihenfolge: `1` ist die höchste Priorität. Zuerst wechseln Aktionen ohne Priorität ins Menü, danach diejenigen mit den höchsten Zahlen. `priority="pin"` hält eine Aktion sichtbar. Die Primäraktion und aktivierte Umschalter bleiben immer sichtbar. Die Aktionen stehen neben dem Titel, bis die dauerhaft sichtbaren Elemente eine eigene Zeile benötigen. Unter 32 rem bleiben nur primäre, aktivierte oder angeheftete Aktionen sichtbar. Mit `overflow="wrap"` dürfen die Aktionen stattdessen in weitere Zeilen umbrechen.

:::example {id="smart-components/page-header/overflow" label="Breiter und schmaler Seitenkopf"}
:::

### Zurück-Schaltfläche und Registerkarten

`start`, `tabs`

Seiten, die aus einer Liste geöffnet werden, erhalten am Zeilenanfang eine Zurück-Schaltfläche. Setzen Sie die Registerkarten für die Ansichten in den Slot `tabs`. Ihre Linie bildet den unteren Rand des Kopfs.

:::example {id="smart-components/page-header/back-tabs" label="Bestelldetails mit Zurück-Schaltfläche und Registerkarten"}
:::

### Kopfzeile einer Unterhaltung

`start`, `media`, `description`, `heading-level`

Platzieren Sie die Zurück-Schaltfläche in `start`, den Avatar der anderen Person vor ihrem Namen in `media`, den Namen in `heading` und die Gesprächsaktionen in `actions`. `description` eignet sich für Angaben wie „Online“ oder „Gestern zuletzt gesehen“. Ohne explizite `size` erhält der Avatar mit Beschreibung die Größe `1`, bei einem Titel allein `1/2`. Für eine Unterhaltung innerhalb einer Seite mit eigener `h1` setzen Sie `heading-level="2"`. Die Darstellung bleibt gleich. Im Slot `heading` kann auch ein Bedienelement stehen, etwa die Assistentenauswahl eines KI-Chats.

:::example {id="smart-components/page-header/conversation" label="Kopfzeile einer Unterhaltung"}
:::

### Gemeinsame Seite aller Websites

Mit `level="install"` erscheint neben dem Titel der Hinweis „Alle Websites“. Verwenden Sie ihn für installationsweite Seiten, etwa für Benutzer, Pakete oder Aktualisierungen. Beim Standardwert `site` bleibt der Hinweis ausgeblendet.

:::example {id="smart-components/page-header/install" label="Installationsweite Seite"}
:::

## Zustände

### Favoriten

Das Attribut `star` steuert die Favoritenschaltfläche. Ohne Attribut ist der Stern unsichtbar. `off` oder `false` zeigt den nicht ausgewählten Stern, `on` oder `true` den ausgewählten. Bieten Sie diese Funktion nur auf Seiten an, die sich als Favoriten speichern lassen.

Der Stern ist ein Umschalter (`sf-button-icon appearance="toggle"`). Im ausgeschalteten Zustand bleibt er ohne Füllung. Eingeschaltet erhält er eine dezente Primärfarbe und einen 1 px breiten Innenrahmen. Das Symbol bleibt eine Kontur. Name und Tooltip lauten „Zu Favoriten hinzufügen“. Den Zustand übermittelt `aria-pressed`.

:::example {id="smart-components/page-header/state-star" label="Favoritenstern aus und ein"}
:::

## Verhalten

### Kopf am oberen Rand anheften

`sticky` • standardmäßig aus • [Attributreferenz](#attribute)

Mit `sticky` bleibt der Kopf am oberen Rand seines scrollbaren Arbeitsbereichs. Ober- und unterhalb der Titelzeile bleibt jeweils eine halbe Abstandsstufe. Scrollt Inhalt darunter hindurch, erhält der Kopf eine erhöhte Fläche mit Schatten. Der Navigationspfad klappt ein, die Titelzeile bleibt sichtbar.

### Farbiger Seitenkopf

`expressive` • [Attributreferenz](#attribute)

`expressive` fügt eine leichte Primärfarbtönung hinzu, die nach unten ausläuft. Unter 30 rem Breite bleibt der Kopf schlicht. Mit `data-sf-style="expressive"` am Wurzelelement oder einem Container aktivieren Sie diese Darstellung für alle enthaltenen Seitenköpfe. `data-sf-style="strict"` schaltet sie aus.

### Platzierung und Aktionsgrößen

Stimmen Sie die Größe der Schaltflächen in `actions` auf die übrigen Bedienelemente ab. Verwenden Sie neben Feldern mit `sf-input--size-1` Schaltflächen der Größe 1 (`size="1"` am Smart-Element oder `sf-button--size-1` an einer klassenbasierten Schaltfläche). Reine Symbolschaltflächen brauchen einen zugänglichen Namen, bei `<sf-button-copy>` über `label`, bei einer klassenbasierten Schaltfläche über `aria-label`.

Der Seitenkopf bringt keinen Außenabstand mit. Setzen Sie ihn in denselben Container mit Innenabstand wie den übrigen Inhalt. Sonst liegen Pfad, Titel und Aktionen direkt am Fensterrand.

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="Lösungseinstellungen">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="Link kopieren" label="Seitenlink kopieren" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### Favoriten

`star`, Ereignis `sf-header-page-toggle` • [Attributreferenz](#attribute)

Beim Betätigen des Sterns sendet die Komponente das abbrechbare Ereignis `sf-header-page-toggle`. `event.detail.on` enthält den gewünschten Zustand. Standardmäßig schaltet die Komponente anschließend `star` um. Speichert ein Server die Favoriten, brechen Sie das Ereignis ab, warten auf seine Antwort und setzen daraus `star`. So zeigt der Stern den gespeicherten Zustand.

:::example {id="smart-components/page-header/favourite" label="Favoriten auf dem Server speichern" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

Erscheint die Seite auch in den Favoriten des Administrationsmenüs, rufen Sie nach der Serverantwort `refresh()` auf `<sf-admin-menu>` auf, um die Favoriten neu zu laden.

## Barrierefreiheit

- Der Seitenkopf liefert die `h1` der Seite. Vermeiden Sie eine zweite `h1`.
- Der Stern ist ein Umschalter in der regulären Tabulatorreihenfolge mit `aria-pressed`. Seine Beschriftung benennt die Favoritenaktion („Zu Favoriten hinzufügen“ bzw. „Aus Favoriten entfernen“). Eingabe und Leertaste schalten ihn um.
- Der Fokus folgt der Markup-Reihenfolge: Pfad, Stern, Aktionen. Geben Sie reinen Symbolschaltflächen ein `aria-label`.
- Vergeben Sie einen zugänglichen Namen für den Pfad, etwa `aria-label="Brotkrumennavigation"`.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `heading` | Zeichenfolge | leer | — | Seitentitel einer Anwendung in Überschriftenstufe 4 (20/24). Dies ist eine Ausnahme zur Stufe 6 für die h1 nach C21 (C161 (2)). Eine Website behält ihre eigene h1. |
| `heading-level` | Ganzzahl | `1` | 1 bis 6 | Überschriftenebene. Standard ist `h1` für den Seitentitel. Für einen eingebetteten Kopf, etwa bei einer Unterhaltung auf einer Seite mit eigener `h1`, verwenden Sie `2`. Nur das HTML-Element wechselt. Die Darstellung bleibt auf Stufe 4. |
| `description` | Zeichenfolge | leer | — | Zusatztext unter dem Titel in Textstufe `1/3` (12/16). Titel und Beschreibung zusammen entsprechen Stufe `1`. In einer Unterhaltung kann er etwa den Online-Status anzeigen. Leer entfällt die Zeile. |
| `count` | Zeichenfolge | leer | — | Anzahl der Datensätze im Format der Anwendung, etwa 448 oder „ca. 1.200“, auf Seiten ohne Tabellenfuß. In Listen zeigt der Tabellenfuß die Gesamtzahl (C161 (6)). Leer entfällt der Zähler. |
| `level` | Zeichenfolge | `site` | `site`, `install` | `install` kennzeichnet eine Seite für alle Websites. |
| `expressive` | boolesch | nein | — | Hintergrund mit Rundung, Innenabstand und nach unten auslaufender Primärfarbe im Ton 50 mit Deckkraft 16 (24 im dunklen Modus). Unter 30 rem bleibt der Kopf schlicht. Standardmäßig aus. An einem Vorfahren schaltet `data-sf-style="expressive"` die Darstellung ein und `data-sf-style="strict"` aus. |
| `overflow` | Zeichenfolge | `more` | `more`, `wrap` | Bei Platzmangel (C155 (7), C161 (4)) hält `more` eine Zeile und verschiebt hintere Aktionen nach `priority` ins Menü ⋯. Priorität 1 ist die höchste. Angeheftete Aktionen, die gefüllte Primäraktion und aktivierte Umschalter bleiben sichtbar. `wrap` erlaubt weitere Zeilen. |
| `sticky` | boolesch | nein | — | Heftet den Kopf an den oberen Rand des nächstgelegenen scrollbaren Arbeitsbereichs oder des Fensters. Ober- und unterhalb bleibt eine halbe Abstandsstufe. Am Anfang bleibt der Kopf flach. Beim Scrollen erhält er eine erhöhte Fläche (C20) und blendet den Pfad aus (Host-Zustand `data-scrolled`). Standardmäßig aus (C161 (7)). |
| `star` | boolesch | nein | — | Ohne Attribut bleibt der Stern ausgeblendet. `false` und `off` zeigen ihn ausgeschaltet, `true` und `on` eingeschaltet. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-header-page-toggle` | `{ on: boolean }` | Der Stern fordert das Hinzufügen zu den Favoriten (`on`) oder das Entfernen (`off`) an. Eine Anwendung, die den Wunsch selbst verarbeitet, bricht das Ereignis ab und setzt anschließend `star`. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-header-page>`, Vertrag `smart.header-page`, Version `1.12.0` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Für das eigene Szenario dokumentiert und geprüft, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Der Server gibt mit `data-sf-skeleton="block"` einen blockförmigen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter) aus. |
| Barrierefreiheit | Die Komponente setzt ihren Namen selbst und hat keine eigene Rolle für Screenreader. Tab führt zum Stern und zu den Aktionen. Eingabe oder Leertaste schaltet den Stern um. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/header-page` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-header-page` |

## Siehe auch

- [Administrationsmenü](/de/sets/admin/admin-menu/) für die Navigation neben dem Kopf.
- [Brotkrumennavigation](/de/smart/navigation/breadcrumbs/) für den Slot `path`.
- Rezepte auf Englisch: [Administrationsoberfläche](/de/recipes/navigate/admin-frame/), [Datensatzdetails](/de/recipes/edit/record-card/), [Dashboard mit Kacheln](/de/recipes/notify/dashboard/), [Leerer Bereich und erste Aktion](/de/recipes/progress/empty-state/), [Datensatzliste](/de/recipes/find/resource-list/), [Einstellungsformular](/de/recipes/edit/settings-form/).
