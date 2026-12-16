---
title: "Link"
description: "Verlinken Sie Seiten, Abschnitte oder Dateien mit einer in der gesamten Oberfläche einheitlichen Darstellung."
profile: reference
---

# Link

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Ein Link führt zu einer anderen Seite, einem Seitenabschnitt oder einer Datei. Für Aktionen auf der aktuellen Seite, etwa Speichern, Absenden oder einen Dialog öffnen, verwenden Sie eine [Schaltfläche](/de/components/actions/buttons/).

## Beispiel

:::example {id="components/link/overview" label="Link im Fließtext"}
:::

## HTML-Struktur

Verwenden Sie einen nativen Link `<a>` mit der Klasse `sf-link`, einer gültigen Adresse in `href` und einer Beschriftung in `sf-link-content`.

- Der `sf-link`-Block ist ein Inline-Flex-Container. Sie können ihn in einem Absatz verwenden, und lange Etiketten wickeln darin.
- Geben Sie das Etikett in `sf-link-content` ein.
- Icon – `<i class="sf-icon sf-link-icon" aria-hidden="true">` vor oder nach dem Text; ihre Größe entspricht der Höhe der Linkzeile.
- Der Browser übernimmt die Navigation ohne Link-Skript.

## Varianten

### Symbol

Ein Symbol zeigt die Richtung oder Art der Navigation. Legen Sie einen Pfeil vor dem Etikett und einen Pfeil nach vorne nach ihm. Das Symbol sitzt 4 px aus dem Text und entspricht seiner Linienhöhe: 24 px neben 16/24 Text und 20 px neben 14/20 Text. Immer ein Text-Beschriftung.

:::example {id="components/link/icon" label="Symbol vor und nach der Beschriftung"}
:::

### Im Text und in der Navigation

Links im Fließtext bleiben unterstrichen. Im Grundzustand verwendet die Linie die Linkfarbe mit 48 % Deckkraft, beim Überfahren und Drücken die volle Farbe. In Navigation, Menüs und Tabellen (`<nav>`, `<menu>`, `role="navigation"`, `role="menu"`, `<table>` und verwandte Rollen) bildet der Link die Bezeichnung des Eintrags. Dort erscheint die Linie erst beim Überfahren mit der Maus oder bei Tastaturfokus.

:::example {id="components/link/places" label="Link im Text und in der Navigation"}
:::

### Neuer Tab

Für einen Link zu `target="_blank"` fügt das Framework ein `arrow_outward` Symbol nach dem letzten Wort hinzu. Das Icon entspricht der Schriftgröße (16 px für 16 px Text), sitzt 4 px entfernt und bleibt mit diesem Wort, wenn die Zeile wickelt. Bildschirmleser verkünden       (öffnet in einem neuen Tab) . Das Framework liefert sowohl die Ankündigung als auch das Symbol und entfernt den Indikator, wenn der Link ein neues Tab öffnet.

Der Framework überwacht auch später hinzugefügte oder geänderte Links. Rufen Sie `SF.newTabLink.refresh(root)` auf, um Indikatoren unter `root` sofort zu aktualisieren. Verwenden Sie `SF.newTabLink.opensNewTab(link)`, um zu überprüfen, ob der Framework einen Link als das Öffnen einer neuen Registerkarte behandelt.

:::example {id="components/link/new-tab" label="Link in einem neuen Tab"}
:::

### Auf farbigem Hintergrund

An der belegteten Stelle (`bg-primary` und andere Ausfüllungen) nimmt der Link die Textfarbe dieser Stelle auf und bleibt unterstrichen: Der Link wird durch eine Linie, nicht durch die Farbe, von den Wörtern abgegrenzt.

:::example {id="components/link/on-color" label="Link auf farbigem Hintergrund"}
:::

## Zustände

Beim Überfahren verwendet der Link `--sf-link-hover`, beim Drücken `--sf-link-active`. Die Unterstreichung bleibt dabei sichtbar und erhält die volle Farbe. Standardmäßig sehen besuchte Links wie unbesuchte aus. Mit `data-sf-visited="on"` an einem Seitenbereich oder an `<html>` aktivieren Sie die separate Farbe `--sf-link-visited`. Die Zustandsdarstellung übernimmt die Komponente.

### Deaktiviert

Wenn das Ziel vorübergehend nicht verfügbar ist, entfernen Sie `href` und fügen Sie `aria-disabled="true"` hinzu. Der Link verliert seine Betonung und nimmt die deaktivierte Textfarbe an. Ohne `href` kann das `<a>` Element keinen Fokus erhalten oder navigieren, und Bildschirmleser geben es als nicht verfügbar an. Allein die Klasse `disabled` ändert nur das Erscheinungsbild. Erklären Sie in der Nähe, warum das Ziel nicht verfügbar ist.

:::example {id="components/link/disabled" label="Deaktiviert"}
:::

### Fokus

Wenn der Benutzer zu einem Link Tabs, `:focus-visible` fügt einen 2 px Fokusring in der Fokusfarbe, mit einem 2 px Offset und einem 4 px Eckradius. Das Beispiel verwendet die `focus-visible` Klasse, die die Komponente Stile wie die Pseudo-Klasse.

:::example {id="components/link/state-focus" label="Link mit Tastaturfokus"}
:::

## Barrierefreiheit

- Beschriftung nennt das Ziel des Übergangs: „Tarifbeschreibung“, nicht „Hier“ oder „Weitere Informationen“. Der Screenreader liest häufig die Links aufgeführt, ohne den umgebenden Text.
- Deko-Icons mit `aria-hidden="true"` ausblenden.
- Der Framework markiert Links, die eine neue Registerkarte mit einem Symbol und einer versteckten Bildschirmleser Ankündigung öffnen. Verwenden Sie die [Datei-Download-Komponente](/de/components/actions/download-file/), um einen Download zu identifizieren.
- Enter aktiviert den Link. Die Komponente liefert den Fokusring.
- Halten Sie Links in Abschnitten unterstrichen, so dass Benutzer sie unterscheiden können, ohne auf Farbe zu setzen.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-link` |
| Bestandteile | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| Modifikatoren | `sf-link--navigation` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-link`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-link :where(.sf-link__icon, .sf-link-icon)`: `1em` | `height`, `block-size`, `width`, `inline-size` |

## Siehe auch

- [Knopf](/de/components/actions/buttons/)
