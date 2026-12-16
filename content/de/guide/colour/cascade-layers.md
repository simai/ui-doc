---
title: "Kaskadenebenen"
description: "Kaskadenebenen legen fest, ob die Stile des Frameworks oder die des Projekts Vorrang haben."
---

# Kaskadenebenen

Kaskadenebenen legen fest, welche Stile des Frameworks und des Projekts Vorrang haben. Stehen zwei normale Regeln in verschiedenen Ebenen, entscheidet die Reihenfolge der Ebenen. Die Länge des Selektors spielt dabei keine Rolle.

## Aufbau der Ebenen

Die Stile und Tokens des Frameworks werden in **namenlichen cascadingen Schichten** (`@layer`) deklariert; außerhalb der Schichten bleiben nur `@font-face` und die grundlegenden Maßskaleneinheiten ([Wo die Tokens definiert sind](/de/guide/colour/design-tokens/#wo-die-tokens-definiert-sind)). Die Reihenfolge der Schichten wird einmal festgelegt, mit der ersten Regel `core.css`:

```css
@layer sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states;
```

Das Hauptregel für geschachtelte Schichten: **Ein später deklariertes Layer ist stärker als ein zuvor deklariertes – unabhängig von der Selektivität des Selektors.** Die Selektivität entscheidet nur innerhalb eines einzelnen Schichts.

Ohne Schichten hing der Konflikt zwischen der Utility und dem Komponenten klar von der Länge des Selektors und der Dateireihenfolge ab. Mit Schichten ist der Priorität explizit festgelegt, einmalig und für alle.

## Zuständigkeit der einzelnen Ebenen

| Schicht | Was ist darin enthalten? |
| :--- | :--- |
| `sf.reset` | Vorbelegt zur Normalisierung von Browser-Stilen; leer |
| `sf.tokens` | Sichtbereichsvariablen für die Anzeige |
| `sf.base` | Primitive und Rollen (Farbe, Größe, Durchsichtigkeit, Schatten), grundlegende Element-Stile (`body`, `input`, `mark`), Ikone |
| `sf.paint` | Füllung, Rand und Farbe von Bauteilen |
| `sf.utilities` | Alle Hilfsklasse |
| `sf.components` | Geometrie und Aufbau der Komponenten: Abmessungen, Abstände, Anordnung der Teile |
| `sf.overrides` | Bauteil, das einen anderen Bauteil innerhalb selbst neu konfiguriert |
| `sf.states` | Zustandsabhängige Werte – sie besiegen die Neukonfiguration |

Achten Sie darauf: Farb-Tokens werden in `sf.base` deklariert, nicht in `sf.tokens`.

Der Basisstil `body` in `sf.base` färbt die Seite: Hintergrund `--sf-surface-page`, Textfarbe `--sf-on-surface`. Deshalb benötigt die Seite keinen eigenen Hintergrund; ein eigener Hintergrund und Textfarbe sind nur für den Abschnitt mit einer anderen Thematik erforderlich ([Abschnitt mit einer anderen Thematik](/de/guide/colour/themes/#ein-anderes-farbschema-für-einen-teilbereich)).

## Drei Auswirkungen der Ebenenreihenfolge

**Die Farbe des Elements passt der Utility nicht, die Geometrie jedoch.** Der Füllung, der Rand und die Farbe des Elements liegen in `sf.paint`, bis `sf.utilities`: `sf-card bg-success-container` übermalen die Karte, `sf-button border-primary` ändert den Rand der Schaltfläche. Die Geometrie des Elements liegt in `sf.components`, nach `sf.utilities`, weshalb `p-4` den inneren Abstand der Schaltfläche nicht ändert. Um die Farbe oder die Geometrie aller Elemente gleichzeitig zu ändern, ändern Sie die allgemeinen Tokens – die Rolle der Farbe, die Farbpalette, die Ränder (siehe [Design ändern](/de/guide/colour/themes/#das-design-ändern)).

Es gibt zwei Ausnahmen. Erstens sind die Modifikatoren, die ein Komponenten selbst unter dem Namen einer Utility deklariert. Zum Beispiel sind für die Schaltfläche `.sf-button.radius-square`, `.sf-button.radius-rounded` und `.sf-button.radius-default` in den Stilregeln der Schaltfläche, im Schichtlevel `sf.components`, definiert und funktionieren ([Schaltflächen](/de/components/actions/buttons/)). Diese Klassen sind auf der Komponentenseite aufgelistet; die übrigen Utility-Klassen werden vom Komponentenregel nicht überschrieben.

Das zweite Ausnahmefall betrifft Deklarationen mit `!important`: Hier wird die Schichtreihenfolge umgedreht. Im Framework existieren nur eine kleine Anzahl von Hilfsfunktionen, die zur Umfärbung der Schatten im Zustand dienen. Im eigenen Code ist `!important` in der Hilfsfunktion nicht erforderlich.

**CSS ohne Schicht ist stärker als jede Schicht.** Eine Regel des Projekts, geschrieben ohne `@layer`, besiegt den gesamten Framework, einschließlich `sf.states`. Das ist bequem, doch eine Framework-Regel, die außerhalb einer Schicht liegt, wird unverzichtbar. Deshalb prüft der Vertrag, dass die Farbe der Ikone innerhalb von `sf.base` deklariert ist.

Die Reihenfolge wird einmal festgelegt. Ein erneutes `@layer sf.components { … }` unten im Datei führt nichts zur Neuanordnung – es fügt einfach die Regeln in den Schichtschritt ein, der bereits seine Position eingenommen hat.

## Stile gezielt überschreiben

Die eigenen Werte der allgemeinen Token werden in dem **eigenen kaskadierenden Schicht** gespeichert, die in der CSS-Datei des Projekts nach `core.css` deklariert ist. Diese Schicht steht nach allen Schichten des Frameworks und ist daher bei jeder Spezifizität stärker als die Deklarationen in `sf.base`. Ein Beispiel ändert die Rundung aller Steuerelemente und Bereiche:

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
  }
}
```

Regeln:

- Überschreiben Sie allgemeine Tokens (Rollen, Primitive, Skalenschritte), nicht die Regeln und Variablen einzelner Komponenten (siehe [Design ändern](/de/guide/colour/themes/#das-design-ändern)).
- Die Schicht des Projekts wird in CSS angegeben, das nach `core.css` eingebunden ist: Die zuerst genannte Schicht wird der Reihenfolge vorangehend sein, gegenüber den Schichten des Frameworks und wird ihnen unterliegen.
- Die Neubestimmung einer Rolle oder eines Primitivs im CSS-Projekt ohne Schicht ist ebenso stark wie die Deklaration des Frameworks in `sf.base`, daher ist es notwendig, die Projektthematik nicht durch spezifische Merkmale zu verstärken – es genügt, den Wert zu deklarieren (vgl. [eigene Projektthematik](/de/guide/colour/themes/#ein-eigenes-farbschema-für-das-projekt)).
- Die Schichten `sf.*` gehören dem Framework; schreiben Sie dort keine Projektregeln.

Die Komponenten eines Pakets (z. B. des Pakets `pro`) eines einzelnen Schichts werden nicht erzeugt: Ihre Stile liegen in den gleichen Framework-Schichten – `sf.components`, und bei Bedarf `sf.overrides` und `sf.states`. Daher unterscheidet sich die Reihenfolge der Schichten bei den Paketkomponenten nicht von der der Framework-Komponente, und der Projekt-Schicht ist stärker als beide.

## Die wirksame Regel ermitteln

Welcher Schicht gewann an einem bestimmten Ort statisch nicht berechenbar: Im veröffentlichten CSS gibt es verschachtelte `@supports`, `@layer` und `:where()`. Nur der Browser weiß, welcher Schicht gewonnen hat: Sehen Sie die berechneten Styles des Elements in den Entwicklertools. Für die Ausrichtung gibt es eine vorbereitete Prüfung auf der Seite ([Komponente richtet sich nicht selbst ](/de/guide/utilities/layout/#wer-legt-das-layout-einer-komponente-fest)).

## Siehe auch

- [Definition der Tokens](/de/guide/colour/design-tokens/#wo-die-tokens-definiert-sind) deklariert? – Welche Token befinden sich in welchem Layer?
- [Eigenes Farbschema für das Projekt](/de/guide/colour/themes/#ein-eigenes-farbschema-für-das-projekt) – Rollen und Primitive im CSS-Projekt;
- [Das Design ändern](/de/guide/colour/themes/#das-design-ändern): Einstellungen für das Aussehen einer Komponente;
- [Farben](/de/guide/utilities/values/#farben) – farbliche Hilfsfunktionen;
- [Prüfungen ](/de/guide/colour/themes/#prüfungen) — Vertrag `core-layer-order`.
