---
title: "Website-Kopfzeile"
description: "Logo, Bereiche, Suche, Sprache, Theme und Warenkorb stehen in einer Zeile. Auf dem Smartphone öffnet die Menüschaltfläche die Bereichsnavigation."
---

# Website-Kopfzeile

Logo, Bereiche und Werkzeuge stehen in einer Zeile. Besucher erkennen ihren aktuellen Bereich, wechseln die Seite, suchen oder ändern Sprache und Theme. Auf dem Smartphone wandern die Bereiche ins Menü. Suche und Warenkorb bleiben in der Kopfzeile.

## Beispiel

Kopfzeile eines Pumpenshops. Der Pfeil neben „Katalog“ öffnet die Unterbereiche. Öffnen Sie die Suche über die Lupe oder mit ⌘K beziehungsweise Strg+K und suchen Sie nach „Pumpe“. Schalten Sie „Suche nicht verfügbar“ ein, um den Fehler im Suchdialog zu sehen. Die Kopfzeile bleibt bedienbar.

:::example {id="recipes/site-header/overview" label="Shop „Aquabur“" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Website, Shop, Dokumentation oder Portal | Dieses Rezept verwenden. |
| Eine Anwendung mit mehreren Bereichen, etwa ein Adminbereich oder persönlicher Bereich | Rezept „Rahmen für den Adminbereich“ mit seitlicher Bereichsnavigation |
| Mehr als sieben Bereiche auf der ersten Ebene | `overflow="more"` am Menü. Überzählige Bereiche wandern unter „Mehr“. Der Bereich der aktuellen Seite bleibt in der Zeile sichtbar. |
| Einsprachige Website | Die Sprachauswahl entfällt. |
| Website ohne Shop | Suche, Sprache und Theme genügen. |

## Zustände

:::example {id="recipes/site-header/states" label="Zustände der Kopfzeile" preview=sandbox}
:::

Ein Suchfehler gehört in den Suchdialog. Aktivieren Sie im ersten Beispiel „Suche nicht verfügbar“ und öffnen Sie die Suche.

## Auf dem Smartphone

Öffnen Sie das Beispiel in Smartphone-Breite. Bereiche und Sprachauswahl wandern ins Menü. Suche, Theme und Warenkorb bleiben sichtbar. Danach folgt bei einem Shop ☰. Auf Tablet und Desktop steht die Sprache zwischen Suche und Theme. Die Sprachauswahl ist eine Menüschaltfläche (`mode="menu"`). In der Kopfzeile steht sie im Slot `tools` mit den Klassen `hidden sm:inline-flex`, im Menü gibt es eine zweite Auswahl im Slot `actions` mit der Klasse `sm:hidden`. Die Website wählt die Seite der Menüschaltfläche. Standardmäßig steht sie links. Im Shop steht sie rechts hinter dem Warenkorb. Das Panel öffnet sich auf derselben Seite. Das Schließsymbol nimmt den Platz der Menüschaltfläche ein.

:::example {id="recipes/site-header/phone" label="Menüschaltfläche links und rechts" preview=sandbox}
:::

## Dichte

Websites verwenden normale Dichte. Eine schmale Katalog- oder Dokumentationskopfzeile kann ihren eigenen Container auf kompakte Dichte stellen.

:::example {id="recipes/site-header/density" label="Normale und kompakte Dichte" preview=sandbox}
:::

## Texte

- Benennen Sie Bereiche wie die zugehörigen Seiten, etwa „Katalog“, „Versand“ und „Kontakt“.
- Die Beschriftung der Suche nennt den Suchbereich: „Pumpe, Filter oder Artikel suchen“.
- Reine Symbolschaltflächen brauchen Namen wie „Suche“ und „Warenkorb“. Die Warenkorbzahl erklärt, dass sie die Artikel im Warenkorb zählt.
- Der Suchdialog meldet „Suche nicht verfügbar. Versuchen Sie es später erneut.“ Die Kopfzeile bleibt verfügbar.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Kopfzeile | [Website-Kopfzeile](/de/smart/composite/site-header/) | Slots `brand`, `nav` und `tools`, im Shop zusätzlich `menu-placement="inline-end"` |
| Logo | Link | `slot="brand"` führt zur Startseite. |
| Bereiche | [Menü](/de/smart/navigation/menu/) | `orientation="horizontal"` und `appearance="navigation"`. Der Pfeil öffnet das Panel der Unterbereiche. Der aktuelle Bereich ist `current`. |
| Werkzeuge | [Symbolschaltfläche](/de/smart/actions/icon-buttons/), [Sprache](/de/smart/navigation/language/) | Im Slot `tools` stehen Suche, Sprache, Theme und Warenkorb in dieser Reihenfolge. Die Menüschaltfläche steht zuletzt. Der Abstand beträgt `gap-1/3`. |
| Sprache auf dem Smartphone | [Sprache](/de/smart/navigation/language/) | In Slot `actions` mit Klasse `sm:hidden` wandert sie mit den Bereichen ins Menü ☰. In der Kopfzeile verwendet sie die Klassen `hidden sm:inline-flex`. |
| Theme | [Symbolschaltfläche](/de/smart/actions/icon-buttons/) | `theme-cycle` als einzelne Schaltfläche. Sie wechselt von der sichtbaren Darstellung zur jeweils anderen und dann zur Systemeinstellung. |
| Suche | [Suche](/de/smart/composite/search/) | Dialog `sf-search` mit Daten aus `provider`. Tastenkürzel ⌘K oder Strg+K. |

## Barrierefreiheit

Bedienung per Tastatur:

1. Mit Tab erreichen Sie Logo, Bereiche, Suche, Sprache, Theme und Warenkorb. Auf dem Smartphone liegt die Sprache im Menü ☰. Ein Bereich mit Unterbereichen hat einen Link und eine eigene Pfeilschaltfläche.
2. Eingabe oder Leertaste auf dem Pfeil öffnet das Panel. Esc schließt es und setzt den Fokus zurück auf den Pfeil.
3. ⌘K oder Strg+K öffnet die Suche von überall. Esc leert zuerst das Suchfeld. Ein weiteres Esc schließt den Dialog.
4. Auf dem Smartphone meldet die Menüschaltfläche, ob das Panel offen ist. Das Panel hält den Fokus. Das Schließsymbol schließt es und setzt den Fokus zurück auf die Menüschaltfläche.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Aktueller Bereich | „Katalog, aktuelle Seite“ | `current` am Menü |
| Warenkorb | „Warenkorb, 2 Artikel im Warenkorb“ | `aria-label` und `badge-label` |
| Theme | „Theme: hell. Drücken, um zu dunkel zu wechseln“ | `theme-cycle` |
| Sprache | „Website-Sprache: Deutsch“ | `label` an der Sprachauswahl |
| Suchdialog | Dialog „Shop-Suche“ | `label` der Suche |

## Umsetzung

:::example {id="recipes/site-header/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Eine Theme-Schaltfläche genügt.** Sie benötigt nur einen Platz und kündigt die nächste Einstellung an.
- **Der Warenkorb steht außen.** Zuerst kommt die Suche, dann folgen die Seiteneinstellungen. Die Hauptaktion des Shops steht dahinter. Auf dem Smartphone folgt danach die Menüschaltfläche.
- **Das Logo führt zur Startseite.** Ein eigener Haupteintrag für die Startseite ist in den Bereichen überflüssig.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Website-Kopfzeile“, Release ui-1ed6b6c9a040.
Regeln:
1. Kopfzeile — sf-header-site; Das Logo verlinkt die Startseite in slot="brand".
2. Bereiche — sf-menu orientation="horizontal" appearance="navigation", current kennzeichnet den aktuellen Bereich. Bei mehr als sieben Bereichen — overflow="more".
3. Werkzeuge in slot="tools", in dieser Reihenfolge: Suche · Sprache · Theme · Warenkorb. Ohne Shop: Suche · Sprache · Theme. Abstand gap-1/3.
4. Theme — sf-button-icon theme-cycle (eine Schaltfläche). Sprache mit — sf-language mode="menu"; auf einsprachigen Websites weglassen.
5. Auf dem Smartphone wandert die Sprachauswahl ins Menü ☰: in slot="tools" steht sie im Container mit class="hidden sm:inline-flex", die zweite Instanz sf-language — in slot="actions" mit class="sm:hidden". Auf Tablet und Desktop bleibt die Sprache in der Kopfzeile.
6. Menüschaltfläche auf dem Smartphone standardmäßig links. Im Shop mit menu-placement="inline-end" — rechts hinter dem Warenkorb.
7. Für reine Symbolschaltflächen aria-label; für die Warenkorbzahl badge-label.
8. Suche — sf-search mit provider; Suchfehler im Suchdialog anzeigen. Die Kopfzeile bleibt bedienbar. -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">Aquabur</a>
  <sf-menu label="Shop-Bereiche" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"Katalog","href":"/catalog/"},{"id":"delivery","label":"Versand","href":"/delivery/"},{"id":"contacts","label":"Kontakt","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="Suche"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="de en" mode="menu" label="Website-Sprache"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="Warenkorb" badge-count="2" badge-label="Artikel im Warenkorb"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="de en" mode="menu" label="Website-Sprache"></sf-language></div>
</sf-header-site>
<sf-search label="Shop-Suche" placeholder="Pumpe, Filter oder Artikel suchen"></sf-search>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| simai.io und SIMAI-Websites | Kopfzeile aller Seiten |
| Larena-Websites und -Shops | Kopfzeile des Website-Themes |
| Docara | Kopfzeile der Dokumentation (Menüschaltfläche links) |
| ui-effects | Kopfzeile des Effektkatalogs |

## Sprachschaltfläche

Die Sprachschaltfläche zeigt ein Symbol und „DE ▾“. Auf dem Smartphone wandert sie ins Menü ☰. Suche, Theme und Warenkorb bleiben in der schmalen Kopfzeile sichtbar.

## Siehe auch

- [Website-Kopfzeile](/de/smart/composite/site-header/) mit allen Einstellungen der Kopfzeile
- [Menü](/de/smart/navigation/menu/) für Bereiche und Unterbereiche
- [Suche](/de/smart/composite/search/) für Suchdialog und Daten
