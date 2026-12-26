---
title: "Transparenz"
description: "Eine halbtransparente Farbe lässt den Hintergrund durchscheinen. So lässt sich eine Oberfläche überlagern, ohne ihre Farbe vorher zu kennen."
---

# Transparenz

Halbtransparente Farben lassen den darunterliegenden Hintergrund durchscheinen. Eine gemeinsame Skala sorgt dafür, dass Interaktionszustände, Hinweisflächen und Rahmen auf unterschiedlichen Oberflächen erkennbar bleiben.

## Wozu halbtransparente Farben dienen

Häufiger Farbton – kein „hellerer Farbton“. Statusleiste, Cursorzeile, Feldgrenze, Beschriftung eines deaktivierten Elements – alles ein einheitlicher Farbton, der in unterschiedriger Intensität durch eine Oberfläche gefiltert wird.

Haupteigenschaft: **Die halbdurchsichtige Rolle ist auf jedem Hintergrund korrekt, während die nichtdurchsichtige Rolle nur auf dem Hintergrund korrekt ist, für den sie ausgelegt wurde.** Ein gefülltes Feld auf einem weißen, einem grauen Hintergrund und auf einer aufgerückten Leiste unterscheidet sich von der Hintergrundfarbe nicht; ein fester grauer Hintergrund verschmilzt auf einem Hintergrund und wird auf einem anderen zu auffällig.

Daher sind Zustände, Schaltflächen und Grenzen im Framework halbtransparent, während der Haupttext nicht transparent ist.

## Eine gemeinsame Skala

Stufe der Transparenz – der Prozentsatz der Untransparenz, und er wird im Namen angegeben: `--sf-primary-50--alfa-12` – Ton 50 bei 12 %.

Skala ist einheitlich für das gesamte Framework. Es besteht aus **elf Stufen: 4, 8, 12, 16, 20, 24, 28, 32, 48, 64, 80.** Stufen außerhalb der Skala werden keinen Vertrag abgeschlossen `alpha-scale`, ebenso wie bei einem Primitiv, dessen Name und die tatsächliche Unsichtbarkeit nicht übereinstimmen.

Bis 32 wächst die Skala in Schritten von vier, danach erfolgen drei lange Schritte. Unter 32 ist wichtig, **wie viele Töne durchschimmern** – dort ist der Unterschied von vier Prozent deutlich. Oben bei 32 ist wichtig, **wie lesbar die Linie ist**, und die Lesbarkeit bei einem Schritt von vier Prozent ändert sich nicht.

## Drei Familien

Jede Stufe gehört zu einem der drei Familien. Die Familie bestimmt, welche Aufgabe die Transparenz erfüllt – und das ist ausreichend, um eine Stufe für eine neue Rolle auszuwählen.

**Statusschicht – 4, 8, 12.** Reaktion der Oberfläche auf den Zeiger.

| Arbeit | Stufe | Rolle |
| :--- | :--- | :--- |
| Ausrichtung | 4 | `--sf-{Rolle}-state-hover` |
| Auswahl | 8 | `--sf-{Rolle}-state-select` |
| Drücken | 12 | `--sf-{Rolle}-state-active` |

Die Schicht ist in hellen und dunklen Themen gleich. Der Farbton variiert je nach Schicht – 50 bei hellen Themen, 90 bei dunklen Themen.

**Füllung – 12–32.** Platte im Ton der Rolle und ihres Zustands.

| Arbeit | Helles Farbschema | Dunkel | Rolle |
| :--- | :--- | :--- | :--- |
| Schild | 12 | 24 | `--sf-{Rolle}-container` |
| Die Markierung unter dem Mauszeiger | 16 | 28 | `--sf-{Rolle}-container-hover` |
| Die Schaltfläche wurde angeklickt | 20 | 32 | `--sf-{Rolle}-container-active` |

Zwei Regeln:

- **Zustand – Plus vier** zur Füllung;
- **dunkle Thematik mit 12 % heller als hell**: Der gleiche Ton über einer dunklen Oberfläche wird schwächer wiedergewiesen, und 12 Prozent werden der Spur dieselbe Sichtbarkeit zurückgeben.

Wissen Sie beide Regeln, dann wählt die Stufe für eine neue Rolle nicht aus, sondern gibt sie aus.

**Strich – 48, 64, 80.** Das, was gelesen oder nach dem gefunden wird.

| Arbeit | Helles Farbschema | Dunkel | Rolle |
| :--- | :--- | :--- | :--- |
| Rahmen eines Bedienelements | 80 | 48 | `--sf-outline` |
| Text und Zeichen für deaktiviertes Element | 80 | 48 | `--sf-on-surface-disabled` |
| Grenze deaktiviert | 48 | 48 | `--sf-outline-disabled` |

Hier werden die Stufen **nach dem Kontrastgrenzwert** gewählt und überprüft durch Messung ([Kontrast](/de/guide/colour/contrast/)). Zum Beispiel ergibt `--sf-neutral-50` auf weißem Hintergrund bei 100 % Durchsicht einen Kontrast von 4,47 : 1, bei 80 % fällt die Linie jedoch auf 3,1 : 1 – das ist ruhiger, aber noch über dem Grenzwert. Bei dunklem Hintergrund beträgt die Grenze bei 48 % ein Tonwert von 90, was einen Kontrast von 4,1 : 1 gegenüber der Seite ergibt.

## Neutrale Oberflächen

Bei halbdurchsichtigen neutralen Oberflächen ändert sich der Ton je nach Thema: `neutral-50` in hellen, `neutral-90` in dunklen. Die helle Farbe mischt eine graue Note in die Oberfläche, die dunkle hingegen fast weiße, wobei beide als dieselbe Oberfläche mit leichtem Farbton ausgelegt erscheinen. Deshalb sind die Stufen hier in beiden Themen identisch:

| Arbeit | Stufe | Rolle |
| :--- | :--- | :--- |
| Ausrichtung | 4 | `--sf-surface-state-hover` |
| Auswahl | 8 | `--sf-surface-state-select` |
| Drücken | 12 | `--sf-surface-state-active` |
| Schild | 16 | `--sf-surface-container` |
| Die Markierung unter dem Mauszeiger | 20 | `--sf-surface-container-hover` |
| Die Schaltfläche wurde angeklickt | 24 | `--sf-surface-container-active` |
| Oberflächenraum | 32 | `--sf-surface-container-strong` |

Keine zwei Rollen teilen die Stufe: Jede muss augenscheinlich unterschieden werden. Die Plakette beginnt bei 16 und nicht bei 12, um mit der gedrückten Oberfläche nicht zu überschneiden; die Veil steht über der stärksten Plakette, da die Plakette auf der Seite liegt und die Veil sie **bedeckt**.

Ausnahme ist die **Vuelle** `--sf-surface-veil`. Sie besteht aus reinem schwarzem (hellen Thema) und weißem (dunklen) mit 8 % – ihre Aufgabe besteht darin, das, was darunter liegt, zu vermindern, nicht aber die Oberfläche zu verfärben. Vor dem Fenster und der Vorhängen liegt keine Vuelle, sondern eine **Dunkelung** `--sf-scrim-color` – schwarz mit 64 in beiden Themen ([Hintergrund](/de/guide/colour/surfaces/#abdunklung-und-glaseffekt)).

Der Rand des Bereichs `--sf-outline-variant` beträgt 24 % in beiden Themen.

## Die neutrale Hälfte der Skala

Manchmal ist eine neutrale halbtransparente Farbe ohne Rolle erforderlich: „etwas dunkler als der Hintergrund“. Dazu gibt es `--sf-alpha-*` – Stufen von einer Basis `--sf-alpha-base`, die die Seite selbst auswählt: schwarz in hellen Themen, weiß in dunklen Themen. Ein Beispiel zeigt die leichte Verdunkelung der Panels:

```css
.project-panel {
  background-color: var(--sf-alpha-4);
}
```

Die Skala definiert die **Intensität des Kontrasts**, nicht die Farbe, weshalb eine Eintragung in beiden Themen korrekt ist. Die Stufen entsprechen den Stufen der gesamten Skala; nur die genutzten werden angegeben: **4, 8, 12 und 16**. Falls ein Bedeutung (Zustand, Flagge, Grenze) erforderlich ist, wählen Sie die Rolle, nicht `--sf-alpha-*`.

## Eine Stufe für eine neue Rolle wählen

1. Definieren Sie die Farbaufgabe: der Spur einer Bewegung, einer Markierung oder dem, was gelesen wird.
2. Nehmen Sie eine Stufe Ihres Familienknotens. Für den Zustand — identisch in beiden Themen; für die Platte — heller, die dunkle um 12 höher.
3. Messen Sie den Kontrast gegenüber der Oberfläche und prüfen Sie den Schwellenwert.
4. Wenn eine benötigte Kombination „Ton × Stufe“ unter den Primitiven fehlt, wird sie hinzugefügt – die Stufe wird jedoch aus der Skala entnommen.

## Was Sie vermeiden sollten

- **Verwenden Sie für dezenten Text und Symbole keine Transparenz.** Ein durchscheinendes Symbol wirkt deaktiviert und lässt den Hintergrund durchscheinen. Für weniger auffällige Inhalte gibt es die deckende Rolle `--sf-on-surface-variant`. Nur bei deaktivierten Inhalten ist Transparenz beabsichtigt; dafür ist `--sf-on-surface-disabled` vorgesehen.
- **Es ist nicht erlaubt, zwei halbtransparente Rollen zu kombinieren, um eine dritte Farbtonschicht zu erzeugen.** Das Ergebnis kann weder benannt noch überprüft werden.
- Verwenden Sie Rahmenrollen nur für Rahmen und Textrollen nur für Text. Eine Änderung der Rahmen im Farbschema darf die Textfarbe nicht beeinflussen.

## Siehe auch

- [Namenskonvention für Grundfarben](/de/guide/colour/palettes/#namen-der-grundfarben) — Namen halbtransparenter Grundfarben;
- [Farbliche Rollen](/de/guide/colour/colour-roles/) – Rollen, die auf Stufen aufgebaut sind;
- [Kontrast](/de/guide/colour/contrast/) — Kontrastschwellen für Striche;
- [Prüfungen ](/de/guide/colour/themes/#prüfungen) — Vertrag `alpha-scale`.
