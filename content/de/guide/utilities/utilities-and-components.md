---
title: "Hilfsklassen und Komponenten"
description: "Nutztools und Komponenten ergänzen sich gegenseitig."
---

# Hilfsklassen und Komponenten

Diese Seite legt die Grenze zwischen Tools und Komponenten fest und fasst alle Regeln eines Bereichs in eine Liste zusammen, um die Markierungen zu überprüfen.

## Aufgaben von Hilfsklassen und Komponenten

Hilfsklassen und Komponenten ergänzen sich. Dieses Kapitel zeigt, was eine Hilfsklasse an einer Komponente ändern kann und wann Sie eine eigene Komponente oder eigenes CSS brauchen.

### Vorrang bei Abmessungen und Farben

Die Kaskadenebenen des Frameworks haben die Reihenfolge `sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states`. Die Geometrie einer Komponente liegt in `sf.components`, also nach `sf.utilities`. Sie hat damit unabhängig von der Selektorspezifität Vorrang vor Hilfsklassen. Füllung, Rahmen und Farbe liegen in `sf.paint`, vor den Hilfsklassen. Siehe [Kaskadenebenen](/de/guide/colour/cascade-layers/).

**Farbklassen können eine Komponente umfärben. Größenklassen ändern ihre eigenen Abmessungen nicht.** `sf-card bg-success-container` ergibt eine grüne Karte. Legt `sf-button` einen Innenabstand fest, überschreibt die Klasse `p-4` auf der Schaltfläche diesen Wert nicht. Verwenden Sie die Komponenteneinstellungen (`size`, `appearance`, `scheme`) oder die gemeinsamen Tokens. Siehe [Das Design ändern](/de/guide/colour/themes/#das-design-ändern). Eine zusätzliche Klasse oder höhere Selektorspezifität ist dafür nicht erforderlich.

Die Klasse `sr-only` versteckt visuell die Signatur und innerhalb von `sf-button`: Die Deklaration `position: absolute !important` hat Vorrang vor dem normalen `position: relative` im Regel `.sf-button > *`. Die Signatur bleibt als Name der Schaltfläche verfügbar. Falls der Schaltfläche keine textbasierte Beschriftung vorliegt, weisen Sie den Namen dem Attribut `aria-label` zu.

Hilfsklassen können auch auf einer Komponente Eigenschaften steuern, die sie selbst offenlässt: Außenabstände, Breite im Layout, Position im Raster und Sichtbarkeit bei verschiedenen Bildschirmbreiten.

```html
<button type="submit" class="sf-button sf-button--default sf-button--primary sf-button--size-1 m-top-2 w-full md:w-fit">
  <span class="sf-button-text-container">Senden</span>
</button>
```

### Wann eignet sich eine Hilfsklasse, wann eine Komponente?

Wählen Sie **Tools**, wenn:

- Die Elemente (Layout, Abstände, Ausrichtung) müssen angeordnet werden.
- Die Organisation der Treffen erfolgt ein- bis zweimal und weist keine stabile Struktur auf;
- Es ist notwendig, den bereits existierenden Block an der entsprechenden Stelle auf der Seite anzupassen.

Wählen Sie den **Komponente**, wenn:

- Die gleiche Struktur mit dem gleichen Satz von Klassen wiederholt sich im Projekt: Jeder Wiederholung ist eine Kopie, die überall bearbeitet werden muss.
- Dem Element gehören Alternativen (`size`, `appearance`, `status`) an, die konsistent geändert werden müssen;
- Sie benötigen Zustände, für die es keine Hilfsklassen gibt, etwa einen Hover-Effekt nur auf breiten Bildschirmen, eine Reaktion auf den Zustand des Elternelements oder eine Animation beim Öffnen.
- Verhalten ist erforderlich – dann handelt es sich um einen Smart-Component (vgl. [Smart-Components](/de/guide/smart-components/)).

Wenn dieselben zehn Hilfsklassen an drei Stellen wiederkehren, lohnt sich eine gemeinsame Komponente.

### Eigenes CSS im Projekt

Für Werte ohne passende Hilfsklasse schreiben Sie eine Regel im Projekt-CSS. Verwenden Sie weiterhin die Tokens des Frameworks. Wählen Sie zuerst eine semantische Rolle, dann einen Grundwert der Skala (`--sf-c2`) und erst danach bei Bedarf einen Projekttoken, der auf einen Systemtoken verweist. Vermeiden Sie frei gewählte Pixelwerte. Siehe [Reihenfolge bei der Auswahl](/de/guide/size-and-type/scales/#auswahlreihenfolge).

Die Regeln eines Projekts schreiben Sie in dem eigenen Layer des Projekts (siehe [Wie richtig überschreiben](/de/guide/colour/cascade-layers/#stile-gezielt-überschreiben)). Die Komponenten des Frameworks ändern Sie mit allgemeinen Token, nicht mit Regeln über ihre Klassen (siehe [Wie Design ändern](/de/guide/colour/themes/#das-design-ändern)).

**Siehe auch:** [Kaskadenebenen](/de/guide/colour/cascade-layers/), [gemeinsame Einstellungen für Komponenten](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten), [Projektkomponente oder Hilfsklassen](/de/guide/components/examples-and-project/#projektkomponente-oder-hilfsklassen) und [Smart-Komponenten](/de/guide/smart-components/).

## Regeln im Überblick

Die Regeln dieser Einheit als ein Liste – zur Prüfung der Markierung.

1. Jede Hilfsklasse steuert eine Eigenschaft. Kombinieren Sie mehrere Klassen, um das gewünschte Erscheinungsbild zu erhalten.
2. Komponentennamen tragen das Präfix `sf-`. Hilfsklassen kommen ohne dieses Präfix aus.
3. Der Name wird von links nach rechts gelesen: Bedingung, Beschränkung, Eigenschaft, Parameter, Wert. Minus vor der gesamten Klasse.
4. Für Abstände und Lücken verwenden Sie die Skala `0`, `1/4`, `1/3`, `1/2`, `1`…`8`; absolute `a0`…`i9` – ausschließlich für feste Größen.
5. Farbe – ausschließlich über Rollen. Farbpalette – für Dekoration.
6. Seiten – logisch: `inline-start` und `inline-end`, `start` und `end`.
7. Zunächst der grundlegende Ansichtsdesign ohne Bedingungen, dann Anpassungen für breitere Bildschirme. Bedingungen für die Breite gelten für die Struktur, nicht für die Anpassung der Größen.
8. Für den Fokus – `focus-visible:`, nicht `focus:`.
9. Der Block, der an verschiedenen Stellen vorkommt, sollte an den Kontainerbedingungen `cq-*` angepasst werden, nicht an den Fensterverbedingungen.
10. Der Komponente wird selbst keine Ausrichtung gewährt: Flex, Spalte und Ausrichtung werden in der Struktur definiert.
11. Eine Farbklasse kann die Farbe einer Komponente ändern. Für deren Geometrie sind die Komponenteneinstellungen und die Tokens des Farbschemas zuständig.
12. Benennen Sie nicht nach Analogie – prüfen Sie die Namen im Referenzverzeichnis.

## Siehe auch

- Die Werte der Hilfsklassen stammen aus den Kapiteln [Tokens, Farben und Farbschemata](/de/guide/colour/) und [Größen, Abstände, Typografie und Form](/de/guide/size-and-type/). Siehe [Design-Tokens](/de/guide/colour/design-tokens/), [aufeinander abgestimmte Stufen](/de/guide/size-and-type/scales/#aufeinander-abgestimmte-stufen) und [Abstandsskala](/de/guide/size-and-type/spacing/#abstandsskala). Hilfsklassen machen vorhandene Werte direkt im Markup zugänglich.
- Lader, Lieferung und festgelegter Ressourcenplan – [Wie funktioniert der Loader](/de/guide/connection/loader/).
- Klassen und Konfigurationen von Komponenten, Komponentenmodifikatoren – [Anatomie: Wurzel, Teile, Modifikatoren, Zustände](/de/guide/components/what-is/#aufbau-aus-wurzelelement-teilen-modifikatoren-und-zuständen) und [Einstellungen: allgemeine Sprache der Komponenten](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten).
- Die Zusammenstellung von ganzen Seiten aus Bereichen und Blöcken – [Muster und Komposition](/de/guide/layouts/); Werkzeuge zur Layout-Verarbeitung – der Baustoff der Konstruktion.
- Prüfungen der Tastaturanordnung und der Qualitätsregeln – [Qualitätsprinzipien für das gesamte Framework](/de/guide/standards/quality-principles/) und [Wie das Framework sich selbst prüft](/de/guide/standards/framework-checks/).
