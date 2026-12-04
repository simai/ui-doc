---
title: "Einstellungen und Größe"
description: "Eine Einstellung steuert einen bestimmten Aspekt einer Komponente, etwa Darstellung, Status, Inhalt, Größe oder Farbgebung."
---

# Einstellungen und Größe

Die Komponenten verwenden gemeinsame Einstellungen für Darstellung, Status, Inhalt und Farbgebung. Auch ihre Größen folgen einer einheitlichen Skala.

## Gemeinsame Einstellungen der Komponenten

Konfiguration – benannte Achse, entlang derer ein Komponentenwert verändert wird: Ansicht, Status, Inhalt, Größe, Farbschema. Dieser Abschnitt listet die kanonischen Konfigurationen und deren Werte auf.

### Eine Einstellung pro Entscheidung

Ein Komponenten kann mehrere unabhängige Einstellungen haben, und jeder hat seinen eigenen Namen. Diese Namen gelten für normale und smarte Komponenten: In der normalen Markierung werden sie durch Modifikatoren dargestellt, bei Smart-Komponenten durch Attribute des Tags.

| Name | Frage | Wie sieht es im Klassensystem aus? |
| :--- | :--- | :--- |
| `appearance` | Wie ein Element dargestellt wird | `sf-button--outline`, `sf-input--filled` |
| `status` | Was meldet der Element? | `sf-alert--error`, `sf-badge--success` |
| `kind` | Was das Element enthält oder welcher Art es ist | Werte wie `icon`, `avatar`, `checkbox`, `file` |
| `size` | Stufe der Gesamthälfte der Treppe in Abmessungen | `sf-button--size-1`, `sf-input--size-2` |
| `scheme` | Welches Farbsemantikfamilie wurde verwendet? | `sf-button--primary`, `sf-button--on-surface` |

Werte:

- `appearance` — beispielsweise `default`, `tonal`, `outline`, `ghost` bei der Taste; `bordered`, `filled` beim Feld.
- `status` — zu Nachrichten aus einem Wörterbuch: `neutral`, `info`, `success`, `warning`, `error`. Für die Schaltfläche, die Symbolschaltfläche und den Menüpunkt ist der Status ein — `danger`, zerstörendes Handeln.
- `scheme` — `primary`, `secondary`, `on-surface`, `on-surface-variant`.
- `size` — Stufen einer Treppe ([Größe: eine Treppe für alle Komponenten](#eine-gemeinsame-größenskala-für-alle-komponenten)).

Die Einstellungen werden zusammengefasst: der Tag kann ein Flag (`kind`) sein, Erfolg melden (`status`) und als durchscheinend dargestellt werden (`appearance`).

### Farbschema und Status

`scheme` wählt die **Farbpalette**, nicht den Sinn. Jeder Typ existiert in jeder Schema: `outline primary` und `outline on-surface` sind eine identische Tasteform in verschiedenen Farben.

`status` sagt, **was** der Element. Bei der Schaltfläche färbt der Status nur die zerstörerische Aktion – `status="danger"`; anderen Status hat die Schaltfläche nicht. Im Modifikator hat die Schaltfläche einen Platz für eine Farbe, daher gewinnt der Status, wenn er festgelegt ist, die Schema:

```html
<!-- «»Löschen«: Ansicht outline, zusammenstürzende Wirkung -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">Löschen</span>
</button>
```

### Offizielle Namen und Kompatibilität

Verwenden Sie im Markup die offiziellen Namen für Einstellungen und Werte aus [Eine Einstellung pro Entscheidung](#eine-einstellung-pro-entscheidung). Wie das Framework frühere Namen behandelt und auslaufen lässt, beschreibt der [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/).

Der alte Name der Einstellung oder des Wertes bleibt aktiv, solange die Kompatibilität gültig ist. Wenn auf einem Element sowohl der alte als auch der kanonische Name angegeben sind, gewinnt der kanonische Name. Alte Namen sind auf der Seite [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/) sowie in den Tabellen des Komponentenverzeichnisses verfügbar.

**Wie eine Einstellung zu lesen ist.** Lesen Sie den Namen als Frage. Die Darstellung ändern – suchen Sie `appearance`; eine Fehlermeldung anzeigen – `status`; anderes Inhalt – `kind`. Falls dem Komponenten derzeit nur `type` vorliegt, überprüfen Sie deren Werte: Daraus ergibt sich, auf welche Frage die Komponente tatsächlich antwortet.

### Abgrenzung zu anderen Komponentenmerkmalen

- `mode` — als Element **verhält sich** (Fenster lädt sofort oder auf Anfrage; Liste wählt oder fügt Markierungen hinzu). Dies ist kein Ansicht.
- Der native `type` bei `<input>` und `<button>` gehört dem HTML, nicht dem Framework.
- Die Höhe (`height`) und das Rundungselement (`radius`) sind zusätzliche Einstellungen für einzelne Komponenten und gelten nicht als allgemeine Einstellungen für alle. Die Höhe verändert den vertikalen Abstand und somit die Höhe des Kontrolls, ohne die Stufe der Größe zu beeinflussen (siehe [Höhe: `height`](/de/guide/size-and-type/size-ladder/#höhe-height)). Bei Smart-Buttons ist es der Attribut `height`, bei klassenbasierten Komponenten die Klassen `sf-button--height-low`, `sf-button--height-high`, `sf-button--height-highest`; eine normale Klasse benötigt keine spezielle Höhe.

**Siehe auch:** [Lebenszyklus von Änderungen](/de/guide/connection/change-lifecycle/) zu Kompatibilität und Updates, [Höhe mit `height`](/de/guide/size-and-type/size-ladder/#höhe-height), [gemeinsame Größenskala](#eine-gemeinsame-größenskala-für-alle-komponenten) und [Smart-Pendant einer Komponente](/de/guide/components/smart-twin/).

## Eine gemeinsame Größenskala für alle Komponenten

Alle Komponenten ziehen ihre Größen aus einer Treppe der Stufen (die Treppe selbst siehe [Eine Treppe mit Größen](/de/guide/size-and-type/size-ladder/)). Somit werden Komponenten mit derselben Größe in einer Linie ohne Anpassung angeordnet. Die Komponente verwendet nur die benötigten Stufen, benennt sie jedoch mit denselben Namen. Eine Stufe festlegt für alle Komponenten sofort: die Höhe der Zeile, die Höhe des Kontrollfelds, die Größe der Ikone und den Abstand von der Abbildung bis zur Beschriftung.

Von hier folgt die wichtigste Regel: **Das Feld und die Schaltfläche eines `size` haben die gleiche Höhe.** Ein Feld mit der Größe `1` und eine Schaltfläche mit der Größe `1` stehen in einer Linie ohne Anpassung.

**Die Felder der Form haben drei Größen: `1/2`, `1` und `2`**. Knöpfe und andere Komponenten verwenden mehr Stufen – welche genauen Stufen, siehe der Seite der Komponente.

Die Geometrie des Elements folgt dem Standard der Geometrie (siehe [Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung)): Teile haben die Höhe der jeweiligen Stufe (wenn ein Teil nicht Platz findet, ist der Abstand falsch, nicht die Größe des Teils); die Grenze wird in die Höhe aufgenommen, daher ist eine mit Rahmen gekennzeichnete Schaltfläche nicht höher als eine ohne Rahmen; verbundene Teile – Feld und sein ausgeschaltetes Feld, Beschriftung und Kontrolle – beginnen den Inhalt auf derselben Linie (Formeln – [Teile des Elements – ebenfalls auf der Stufe](/de/guide/size-and-type/size-ladder/#größenstufen-für-die-bestandteile-einer-komponente) und [Abstand innerhalb des Kontrolls und gemeinsame Achsen](/de/guide/size-and-type/spacing/#innenabstand-von-bedienelementen-und-gemeinsame-ausrichtung)). Diese Regeln sind keine Deklarationen: Jeder wird durch die Browser-Abstand bestimmt, der das Ergebnis auf Desktop- und Mobilbreite mit Null Toleranz misst.

**Siehe auch:** [Eine Leitermaß](/de/guide/size-and-type/size-ladder/) – Leitermaß; [Geometrie: Standard und Prüfung](/de/guide/size-and-type/geometry/#geometrie-standard-und-prüfung) – Geometrie-Standard; [Ansicht und Feldmaße](/de/guide/components/form-fields/#darstellung-und-größe-der-felder) – Feldmaße.
