---
title: "Grundfarben und Paletten"
description: "Grundfarben sind die Farbwerte der Framework-Paletten. Alle weiteren Farbwerte leiten sich aus ihnen ab."
---

# Grundfarben und Paletten

Grundfarben sind die konkreten Farbwerte der Framework-Paletten. Ändern Sie dort die Markenfarbe, erhalten Farbrollen und Komponenten automatisch die neuen Werte.

## Paletten und Tonwerte

**Palette** – eine Reihe von Farbtönen von hellsten bis dunkelsten. Im Framework gibt es acht Paletten:

| Gruppe | Farbpaletten |
| :--- | :--- |
| Neutrale | `neutral` |
| Hervorhebungen | `primary`, `secondary`, `tertiary` |
| Status- | `info`, `success`, `warning`, `error` — Namen von Farbtonen [der statischen Farbpalette](#statusfarben-aus-der-statischen-palette), nicht ihre eigenen Farben |

Drei Grundfarben ohne Ton sind jeweils `--sf-white`, `--sf-black` und `--sf-transparent`.

Weitere 16 feste Farbtöne, die in allen Farbschemata gleich bleiben, finden Sie unter [Statische Palette](#statische-palette).

Jeder Farbpalette umfasst sechzehn Farbtonwerte: **98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5**. Ein **Ton** ist die Helligkeit: 98 ist fast weiß, 5 ist fast schwarz. Die Töne 100 und 0 ersetzen weiß und schwarz.

Acht Paletten für alle sechzehn Farbtöne. Positionieren Sie den Mauszeiger auf ein Beispiel: die Hinweise nennen den Primitiv.

:::example {label="Paletten und Tonwerte"}
```html
<div class="sf-doc-ramp-grid">
    <span></span><span class="sf-doc-ramp-tone">98</span><span class="sf-doc-ramp-tone">95</span><span class="sf-doc-ramp-tone">90</span><span class="sf-doc-ramp-tone">85</span><span class="sf-doc-ramp-tone">80</span><span class="sf-doc-ramp-tone">70</span><span class="sf-doc-ramp-tone">60</span><span class="sf-doc-ramp-tone">50</span><span class="sf-doc-ramp-tone">40</span><span class="sf-doc-ramp-tone">35</span><span class="sf-doc-ramp-tone">30</span><span class="sf-doc-ramp-tone">25</span><span class="sf-doc-ramp-tone">20</span><span class="sf-doc-ramp-tone">15</span><span class="sf-doc-ramp-tone">10</span><span class="sf-doc-ramp-tone">5</span>
    <code>neutral</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-98)" title="--sf-neutral-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-95)" title="--sf-neutral-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-90)" title="--sf-neutral-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-85)" title="--sf-neutral-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-80)" title="--sf-neutral-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-70)" title="--sf-neutral-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-60)" title="--sf-neutral-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-50)" title="--sf-neutral-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-40)" title="--sf-neutral-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-35)" title="--sf-neutral-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-30)" title="--sf-neutral-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-25)" title="--sf-neutral-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-20)" title="--sf-neutral-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-15)" title="--sf-neutral-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-10)" title="--sf-neutral-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-5)" title="--sf-neutral-5"></span>
    <code>primary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-98)" title="--sf-primary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-95)" title="--sf-primary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-90)" title="--sf-primary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-85)" title="--sf-primary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-80)" title="--sf-primary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-70)" title="--sf-primary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-60)" title="--sf-primary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-50)" title="--sf-primary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-40)" title="--sf-primary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-35)" title="--sf-primary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-30)" title="--sf-primary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-25)" title="--sf-primary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-20)" title="--sf-primary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-15)" title="--sf-primary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-10)" title="--sf-primary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-5)" title="--sf-primary-5"></span>
    <code>secondary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-98)" title="--sf-secondary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-95)" title="--sf-secondary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-90)" title="--sf-secondary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-85)" title="--sf-secondary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-80)" title="--sf-secondary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-70)" title="--sf-secondary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-60)" title="--sf-secondary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-50)" title="--sf-secondary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-40)" title="--sf-secondary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-35)" title="--sf-secondary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-30)" title="--sf-secondary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-25)" title="--sf-secondary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-20)" title="--sf-secondary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-15)" title="--sf-secondary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-10)" title="--sf-secondary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-5)" title="--sf-secondary-5"></span>
    <code>tertiary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-98)" title="--sf-tertiary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-95)" title="--sf-tertiary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-90)" title="--sf-tertiary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-85)" title="--sf-tertiary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-80)" title="--sf-tertiary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-70)" title="--sf-tertiary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-60)" title="--sf-tertiary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-50)" title="--sf-tertiary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-40)" title="--sf-tertiary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-35)" title="--sf-tertiary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-30)" title="--sf-tertiary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-25)" title="--sf-tertiary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-20)" title="--sf-tertiary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-15)" title="--sf-tertiary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-10)" title="--sf-tertiary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-5)" title="--sf-tertiary-5"></span>
    <code>info</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-98)" title="--sf-info-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-95)" title="--sf-info-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-90)" title="--sf-info-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-85)" title="--sf-info-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-80)" title="--sf-info-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-70)" title="--sf-info-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-60)" title="--sf-info-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-50)" title="--sf-info-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-40)" title="--sf-info-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-35)" title="--sf-info-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-30)" title="--sf-info-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-25)" title="--sf-info-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-20)" title="--sf-info-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-15)" title="--sf-info-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-10)" title="--sf-info-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-5)" title="--sf-info-5"></span>
    <code>success</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-98)" title="--sf-success-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-95)" title="--sf-success-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-90)" title="--sf-success-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-85)" title="--sf-success-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-80)" title="--sf-success-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-70)" title="--sf-success-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-60)" title="--sf-success-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-50)" title="--sf-success-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-40)" title="--sf-success-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-35)" title="--sf-success-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-30)" title="--sf-success-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-25)" title="--sf-success-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-20)" title="--sf-success-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-15)" title="--sf-success-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-10)" title="--sf-success-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-5)" title="--sf-success-5"></span>
    <code>warning</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-98)" title="--sf-warning-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-95)" title="--sf-warning-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-90)" title="--sf-warning-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-85)" title="--sf-warning-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-80)" title="--sf-warning-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-70)" title="--sf-warning-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-60)" title="--sf-warning-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-50)" title="--sf-warning-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-40)" title="--sf-warning-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-35)" title="--sf-warning-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-30)" title="--sf-warning-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-25)" title="--sf-warning-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-20)" title="--sf-warning-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-15)" title="--sf-warning-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-10)" title="--sf-warning-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-5)" title="--sf-warning-5"></span>
    <code>error</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-98)" title="--sf-error-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-95)" title="--sf-error-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-90)" title="--sf-error-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-85)" title="--sf-error-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-80)" title="--sf-error-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-70)" title="--sf-error-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-60)" title="--sf-error-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-50)" title="--sf-error-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-40)" title="--sf-error-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-35)" title="--sf-error-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-30)" title="--sf-error-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-25)" title="--sf-error-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-20)" title="--sf-error-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-15)" title="--sf-error-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-10)" title="--sf-error-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-5)" title="--sf-error-5"></span>
</div>
```
```css
.sf-doc-ramp-grid {
  display: grid;
  grid-template-columns: minmax(4.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}
.sf-doc-ramp-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}
.sf-doc-ramp-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}
.sf-doc-ramp-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

Schritt ungleichmäßig: an den Rändern (helle Hintergründe, dunkler Text) bestehen kleine Unterschiede, daher beträgt der Schritt 5; in der Mitte, wo die Farbe seltener verwendet wird, beträgt er 10.

Farbpaletten basieren auf dem Modell HCT (Farbton, Sättigung, Ton): Der Ton im Namen steht für eine gleichbleibende subjektive Helligkeit in allen Paletten. Daher sind `--sf-primary-40` und `--sf-error-40` gleich hell, und die Kombination „Ton 40 auf Weiß“ erzeugt in jeder Palette einen vergleichbaren Kontrast.

Statuspaletten sind keine einzelnen Farben: Jede davon ist ein anderer Ton der [statischen Farbpalette](#statusfarben-aus-der-statischen-palette)}, weshalb sie nicht als Firmenfarbe verwendet werden. Bei einer roten Firmenfarbe wird „Information“ nicht rot und wird nicht als Gefahr interpretiert.

Die Werte der ausgewählten Ausgabe werden in der Bereitstellung, in `distr/core/css/core.css`, gelesen. Der Referenzbereich [«Alle Variablen»](/de/guide/colour/all-tokens/) enthält keine Primitivwerte: er enthält nur Rollen und andere Tokens.

## Namen der Grundfarben

```text
--sf-{Palette}-{Ton}                 Gefüllter Farbton
--sf-{Palette}-{Ton}--alfa-{Stufe}  dieselbe Farbe mit einer Deckkraft von {Stufe} %
--sf-{white|black}--alfa-{Stufe}    halbdurchsichtige Weiß und Schwarz
```

Beispiele: `--sf-primary-40`, `--sf-neutral-95`, `--sf-primary-50--alfa-12`, `--sf-black--alfa-8`.

Stufe der Transparenz – ein ganzzahliger Prozentsatz aus einer gemeinsamen Skala (siehe [Transparenz](/de/guide/colour/transparency/)), nicht ein Bruchwert zwischen 0 und 1. Halbtransparente Primitive werden als fertige Werte gespeichert, weshalb dem Browser ihre Berechnung nicht nötig ist. Untransparenz – ein ganzer Byte, der dem Wert der Stufe am nächsten liegt: 12 % entspricht 31 von 255. In den Quellcode des Frameworks wird dieses Primitive als achtstelliges Hexadezimalwert gespeichert (`#0073ed1f` – Ton 50 der Palette primary bei 12 %), in der Lieferung `core.css` – demselben Farbton in `rgba()`: `rgba(0,115,237,0.12157)`.

Hälfte transparente Schritte existieren nicht bei jedem Ton, sondern nur bei denen, die etwas zeichnen. Hauptsächlich handelt es sich um den Ton **50** (Füllungen und Zustandsschichten in hellen Themen) und den Ton **90** (Zustandsschichten in dunklen Themen). Ein Primitiv, der im Framework nicht verwendet wird, erfüllt den Vertrag nicht `alpha-scale`.

## Statische Palette

Zusätzlich zu den acht Themenpaletten, die dem Firmenfarbton entsprechen, gibt es im Framework sechzehn konstante Farbtonvarianten (entsprechend der Lösung C17): `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown` und `gray`. Jeder hat ebenfalls diese sechzehn Farbtonvarianten sowie halbtransparente Stufen: `--sf-green-50`, `--sf-green-50--alfa-12`. Änderungen des Firmenfarbtons beeinflussen diese nicht. Die Statusfarben haben keinen eigenen Status: Jeder wählt einen der genannten Farbtonvarianten (siehe unten: „Status – Farbton der statischen Palette“).

:::example {label="Töne"}
```html
<div class="sf-doc-palette-grid">
    <span></span><span class="sf-doc-palette-tone">98</span><span class="sf-doc-palette-tone">95</span><span class="sf-doc-palette-tone">90</span><span class="sf-doc-palette-tone">85</span><span class="sf-doc-palette-tone">80</span><span class="sf-doc-palette-tone">70</span><span class="sf-doc-palette-tone">60</span><span class="sf-doc-palette-tone">50</span><span class="sf-doc-palette-tone">40</span><span class="sf-doc-palette-tone">35</span><span class="sf-doc-palette-tone">30</span><span class="sf-doc-palette-tone">25</span><span class="sf-doc-palette-tone">20</span><span class="sf-doc-palette-tone">15</span><span class="sf-doc-palette-tone">10</span><span class="sf-doc-palette-tone">5</span>
    <code>red</code><span class="sf-doc-palette-swatch" style="background: var(--sf-red-98)" title="--sf-red-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-95)" title="--sf-red-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-90)" title="--sf-red-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-85)" title="--sf-red-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-80)" title="--sf-red-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-70)" title="--sf-red-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-60)" title="--sf-red-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-50)" title="--sf-red-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-40)" title="--sf-red-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-35)" title="--sf-red-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-30)" title="--sf-red-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-25)" title="--sf-red-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-20)" title="--sf-red-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-15)" title="--sf-red-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-10)" title="--sf-red-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-5)" title="--sf-red-5"></span>
    <code>orange</code><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-98)" title="--sf-orange-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-95)" title="--sf-orange-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-90)" title="--sf-orange-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-85)" title="--sf-orange-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-80)" title="--sf-orange-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-70)" title="--sf-orange-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-60)" title="--sf-orange-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-50)" title="--sf-orange-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-40)" title="--sf-orange-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-35)" title="--sf-orange-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-30)" title="--sf-orange-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-25)" title="--sf-orange-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-20)" title="--sf-orange-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-15)" title="--sf-orange-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-10)" title="--sf-orange-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-5)" title="--sf-orange-5"></span>
    <code>amber</code><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-98)" title="--sf-amber-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-95)" title="--sf-amber-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-90)" title="--sf-amber-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-85)" title="--sf-amber-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-70)" title="--sf-amber-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-60)" title="--sf-amber-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-50)" title="--sf-amber-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-35)" title="--sf-amber-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-30)" title="--sf-amber-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-25)" title="--sf-amber-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-20)" title="--sf-amber-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-15)" title="--sf-amber-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-10)" title="--sf-amber-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-5)" title="--sf-amber-5"></span>
    <code>yellow</code><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-98)" title="--sf-yellow-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-95)" title="--sf-yellow-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-90)" title="--sf-yellow-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-85)" title="--sf-yellow-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-80)" title="--sf-yellow-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-70)" title="--sf-yellow-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-60)" title="--sf-yellow-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-50)" title="--sf-yellow-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-40)" title="--sf-yellow-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-35)" title="--sf-yellow-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-30)" title="--sf-yellow-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-25)" title="--sf-yellow-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-20)" title="--sf-yellow-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-15)" title="--sf-yellow-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-10)" title="--sf-yellow-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-5)" title="--sf-yellow-5"></span>
    <code>lime</code><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-98)" title="--sf-lime-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-95)" title="--sf-lime-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-90)" title="--sf-lime-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-85)" title="--sf-lime-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-80)" title="--sf-lime-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-70)" title="--sf-lime-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-60)" title="--sf-lime-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-50)" title="--sf-lime-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-40)" title="--sf-lime-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-35)" title="--sf-lime-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-30)" title="--sf-lime-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-25)" title="--sf-lime-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-20)" title="--sf-lime-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-15)" title="--sf-lime-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-10)" title="--sf-lime-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-5)" title="--sf-lime-5"></span>
    <code>green</code><span class="sf-doc-palette-swatch" style="background: var(--sf-green-98)" title="--sf-green-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-95)" title="--sf-green-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-90)" title="--sf-green-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-85)" title="--sf-green-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-80)" title="--sf-green-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-70)" title="--sf-green-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-60)" title="--sf-green-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-50)" title="--sf-green-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-40)" title="--sf-green-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-35)" title="--sf-green-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-30)" title="--sf-green-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-25)" title="--sf-green-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-20)" title="--sf-green-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-15)" title="--sf-green-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-10)" title="--sf-green-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-5)" title="--sf-green-5"></span>
    <code>teal</code><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-98)" title="--sf-teal-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-95)" title="--sf-teal-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-90)" title="--sf-teal-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-85)" title="--sf-teal-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-80)" title="--sf-teal-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-70)" title="--sf-teal-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-60)" title="--sf-teal-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-50)" title="--sf-teal-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-40)" title="--sf-teal-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-35)" title="--sf-teal-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-30)" title="--sf-teal-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-25)" title="--sf-teal-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-20)" title="--sf-teal-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-15)" title="--sf-teal-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-10)" title="--sf-teal-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-5)" title="--sf-teal-5"></span>
    <code>cyan</code><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-98)" title="--sf-cyan-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-95)" title="--sf-cyan-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-90)" title="--sf-cyan-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-85)" title="--sf-cyan-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-80)" title="--sf-cyan-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-70)" title="--sf-cyan-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-60)" title="--sf-cyan-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-50)" title="--sf-cyan-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-40)" title="--sf-cyan-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-35)" title="--sf-cyan-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-30)" title="--sf-cyan-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-25)" title="--sf-cyan-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-20)" title="--sf-cyan-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-15)" title="--sf-cyan-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-10)" title="--sf-cyan-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-5)" title="--sf-cyan-5"></span>
    <code>sky</code><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-98)" title="--sf-sky-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-95)" title="--sf-sky-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-90)" title="--sf-sky-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-85)" title="--sf-sky-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-80)" title="--sf-sky-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-70)" title="--sf-sky-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-60)" title="--sf-sky-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-50)" title="--sf-sky-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-40)" title="--sf-sky-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-35)" title="--sf-sky-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-30)" title="--sf-sky-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-25)" title="--sf-sky-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-20)" title="--sf-sky-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-15)" title="--sf-sky-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-10)" title="--sf-sky-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-5)" title="--sf-sky-5"></span>
    <code>blue</code><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-98)" title="--sf-blue-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-95)" title="--sf-blue-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-90)" title="--sf-blue-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-85)" title="--sf-blue-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-70)" title="--sf-blue-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-60)" title="--sf-blue-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-50)" title="--sf-blue-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-35)" title="--sf-blue-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-30)" title="--sf-blue-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-25)" title="--sf-blue-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-20)" title="--sf-blue-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-15)" title="--sf-blue-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-10)" title="--sf-blue-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-5)" title="--sf-blue-5"></span>
    <code>indigo</code><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-98)" title="--sf-indigo-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-95)" title="--sf-indigo-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-90)" title="--sf-indigo-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-85)" title="--sf-indigo-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-80)" title="--sf-indigo-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-70)" title="--sf-indigo-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-60)" title="--sf-indigo-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-50)" title="--sf-indigo-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-40)" title="--sf-indigo-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-35)" title="--sf-indigo-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-30)" title="--sf-indigo-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-25)" title="--sf-indigo-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-20)" title="--sf-indigo-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-15)" title="--sf-indigo-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-10)" title="--sf-indigo-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-5)" title="--sf-indigo-5"></span>
    <code>violet</code><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-98)" title="--sf-violet-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-95)" title="--sf-violet-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-90)" title="--sf-violet-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-85)" title="--sf-violet-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-80)" title="--sf-violet-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-70)" title="--sf-violet-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-60)" title="--sf-violet-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-50)" title="--sf-violet-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-40)" title="--sf-violet-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-35)" title="--sf-violet-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-30)" title="--sf-violet-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-25)" title="--sf-violet-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-20)" title="--sf-violet-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-15)" title="--sf-violet-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-10)" title="--sf-violet-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-5)" title="--sf-violet-5"></span>
    <code>purple</code><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-98)" title="--sf-purple-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-95)" title="--sf-purple-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-90)" title="--sf-purple-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-85)" title="--sf-purple-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-80)" title="--sf-purple-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-70)" title="--sf-purple-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-60)" title="--sf-purple-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-50)" title="--sf-purple-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-40)" title="--sf-purple-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-35)" title="--sf-purple-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-30)" title="--sf-purple-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-25)" title="--sf-purple-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-20)" title="--sf-purple-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-15)" title="--sf-purple-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-10)" title="--sf-purple-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-5)" title="--sf-purple-5"></span>
    <code>pink</code><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-98)" title="--sf-pink-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-95)" title="--sf-pink-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-90)" title="--sf-pink-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-85)" title="--sf-pink-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-80)" title="--sf-pink-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-70)" title="--sf-pink-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-60)" title="--sf-pink-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-50)" title="--sf-pink-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-40)" title="--sf-pink-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-35)" title="--sf-pink-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-30)" title="--sf-pink-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-25)" title="--sf-pink-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-20)" title="--sf-pink-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-15)" title="--sf-pink-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-10)" title="--sf-pink-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-5)" title="--sf-pink-5"></span>
    <code>brown</code><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-98)" title="--sf-brown-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-95)" title="--sf-brown-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-90)" title="--sf-brown-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-85)" title="--sf-brown-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-80)" title="--sf-brown-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-70)" title="--sf-brown-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-60)" title="--sf-brown-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-50)" title="--sf-brown-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-40)" title="--sf-brown-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-35)" title="--sf-brown-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-30)" title="--sf-brown-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-25)" title="--sf-brown-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-20)" title="--sf-brown-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-15)" title="--sf-brown-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-10)" title="--sf-brown-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-5)" title="--sf-brown-5"></span>
    <code>gray</code><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-98)" title="--sf-gray-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-95)" title="--sf-gray-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-90)" title="--sf-gray-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-85)" title="--sf-gray-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-80)" title="--sf-gray-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-70)" title="--sf-gray-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-60)" title="--sf-gray-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-50)" title="--sf-gray-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-40)" title="--sf-gray-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-35)" title="--sf-gray-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-30)" title="--sf-gray-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-25)" title="--sf-gray-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-20)" title="--sf-gray-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-15)" title="--sf-gray-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-10)" title="--sf-gray-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-5)" title="--sf-gray-5"></span>
</div>
```
```css
.sf-doc-palette-grid {
  display: grid;
  grid-template-columns: minmax(3.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}

.sf-doc-palette-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}

.sf-doc-palette-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-palette-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

### Statusfarben aus der statischen Palette

Die Rolle des Status (`--sf-error`, `--sf-warning`, `--sf-success`, `--sf-info` und ihre `-container`, `on-…`) – der Name des statischen Farbtonsystems: seine Primitivformen `--sf-error-40` und andere verweisen auf die Töne des Farbtonsystems (`var(--sf-red-40)`). Die Farbe und die Hintergrundfarbe des Status werden aus den gleichen Tönen wie der Akzent gewählt: Text und ausgefüllte Hintergrund – Ton 40 in der hellen und 80 in der dunklen Thematik, Hintergrund `-container` – Ton 50 bei 12 % in der hellen und 24 % in der dunklen Thematik. In der Zeile unten links – die Rolle, rechts – die Töne ihres Farbtonsystems: sie stimmen überein. Wechseln Sie die Thematik.

:::example {label="Statusse und ihre Nuancen"}
```html
<div class="sf-doc-status-grid">
  <span class="sf-doc-status-head">Rolle</span>
  <span class="sf-doc-status-head">Farbton</span>
  <span class="sf-doc-status-head">Rolle, Ton 40 und 80, Hintergrundfläche</span>

  <code>error</code>
  <code>red</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-error)" title="--sf-error"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-40)" title="--sf-red-40, helle Theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-80)" title="--sf-red-80, dunkle Thema"></span><span class="sf-doc-status-chip" style="background: var(--sf-error-container); color: var(--sf-on-error-container)">Fehler</span></span>

  <code>warning</code>
  <code>amber</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-warning)" title="--sf-warning"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40, helle Theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80, dunkle Thema"></span><span class="sf-doc-status-chip" style="background: var(--sf-warning-container); color: var(--sf-on-warning-container)">Achtung</span></span>

  <code>success</code>
  <code>green</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-success)" title="--sf-success"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-40)" title="--sf-green-40, helle Theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-80)" title="--sf-green-80, dunkle Thema"></span><span class="sf-doc-status-chip" style="background: var(--sf-success-container); color: var(--sf-on-success-container)">Erfolg</span></span>

  <code>info</code>
  <code>blue</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-info)" title="--sf-info"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40, helle Theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80, dunkle Thema"></span><span class="sf-doc-status-chip" style="background: var(--sf-info-container); color: var(--sf-on-info-container)">Information</span></span>
</div>
```
```css
.sf-doc-status-grid {
  display: grid;
  grid-template-columns: max-content max-content minmax(0, 1fr);
  gap: var(--sf-space-1\/2) var(--sf-space-1);
  align-items: center;
}

.sf-doc-status-head,
.sf-doc-status-note {
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-status-note {
  display: block;
  max-inline-size: var(--sf-e4);
}

.sf-doc-status-tones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sf-space-1\/4);
}

.sf-doc-status-swatch {
  inline-size: var(--sf-space-3);
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}

.sf-doc-status-chip {
  margin-inline-start: var(--sf-space-1\/2);
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
}
```
:::

Der erste Eintrag in der Zeile ist die Rolle, der zweite und dritte die Tonhöhen 40 und 80 des Farbton: in der hellen Thematik stimmt die Rolle mit dem zweiten überein, in der dunklen mit dem dritten. Die Information wird aus `blue` abgerufen.

Die Interface-Stile schreiben keine Primitiven. Komponenten, die einen Farbton benötigen, erhalten einen Namen für einen Farbton: die Klasse `sf-hue-{Name}` (jeder statische Farbton sowie `primary`, `secondary` und `tertiary`) weist dem Element die Rolle `--sf-hue`, `--sf-on-hue`, `--sf-hue-container` (mit `-hover` und `-active`), `--sf-on-hue-container`, `--sf-on-hue-container-graphic` und `--sf-hue-outline` für helle und dunkle Themen zu. So werden beispielsweise die Initials [Avatar](/de/smart/content/avatar/) farblich hervorgehoben. Wechseln Sie die Thematik: die unten stehenden Kacheln wechseln ihren Farbton automatisch.

:::example {label="Farbton-Rollen"}
```html
<div class="sf-doc-hue-grid">
    <span class="sf-hue-red sf-doc-hue-chip">red</span>
    <span class="sf-hue-orange sf-doc-hue-chip">orange</span>
    <span class="sf-hue-amber sf-doc-hue-chip">amber</span>
    <span class="sf-hue-yellow sf-doc-hue-chip">yellow</span>
    <span class="sf-hue-lime sf-doc-hue-chip">lime</span>
    <span class="sf-hue-green sf-doc-hue-chip">green</span>
    <span class="sf-hue-teal sf-doc-hue-chip">teal</span>
    <span class="sf-hue-cyan sf-doc-hue-chip">cyan</span>
    <span class="sf-hue-sky sf-doc-hue-chip">sky</span>
    <span class="sf-hue-blue sf-doc-hue-chip">blue</span>
    <span class="sf-hue-indigo sf-doc-hue-chip">indigo</span>
    <span class="sf-hue-violet sf-doc-hue-chip">violet</span>
    <span class="sf-hue-purple sf-doc-hue-chip">purple</span>
    <span class="sf-hue-pink sf-doc-hue-chip">pink</span>
    <span class="sf-hue-brown sf-doc-hue-chip">brown</span>
    <span class="sf-hue-gray sf-doc-hue-chip">gray</span>
</div>
```
```css
.sf-doc-hue-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sf-space-1\/2);
}

.sf-doc-hue-chip {
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
  background: var(--sf-hue-container);
  color: var(--sf-on-hue-container);
}
```
:::

## Grundfarben bleiben in beiden Farbschemata gleich

Primitive – einfach eine Farbe. `--sf-primary-40` ist in hellen und dunklen Themen gleich. Themen werden nur durch Rollen ([Farbrollen](/de/guide/colour/colour-roles/)) berücksichtigt: die Rolle bestimmt, dass in der hellen Thematik der Hauptakzent der Ton 40 ist und in der dunklen Thematik der Ton 80.

Daher ist ein Primitiv in Interface-Stilen fast immer ein Fehler: Ein Element, das mit `--sf-primary-40` gefärbt ist, bleibt in einer dunklen Thematik fast schwarz auf einem fast schwarzen Hintergrund.

## Tonwerte, Transparenz und Rollen

Rollen ziehen die Farbe aus drei Quellen:

- **sechynadtsat' tonov** jeder Palette, Weiß und Schwarz – für Texte, Linien und füllende Ausfüllungen;
- zehn Stufen [Transparenz](/de/guide/colour/transparency/) in drei Familien: Zustand 4, 8, 12; Füllung 12–32; Strich 48, 64, 80 – zur Positionierung, Auswahl, Aktivierung, Schaltflächen und Linien;
- **Farbtöne der [statischen Palette](#statische-palette)** für Farben, die in allen Farbschemata gleich bleiben.

Das Framework bietet keine weiteren Graupaletten. Die neutrale Palette übernimmt den Farbton des Farbschemas. `gray` liefert reines Grau, `brown` einen warmen, gedämpften Ton.

### Welchen Tonwert verwendet eine Rolle?

| Rolle | Helle Theme | Dunkle Thema |
| :--- | :--- | :--- |
| Seite `--sf-surface-page` | weiß | `neutral-5` |
| Gebiet `--sf-surface-area` | `neutral-98` | `neutral-10` |
| Karte, aufgerufen, pop-up, eingebettet | Weiß, der Ort trennt die Schatten | `neutral-15`, `neutral-20`, `neutral-25`, `neutral-30` |
| Die inverse Fläche `--sf-surface-inverse` | `neutral-20` | `neutral-90` |
| Haupttext `--sf-on-surface` | `neutral-10` | `neutral-90` |
| Untergeordneter Text `--sf-on-surface-variant` | `neutral-40` | `neutral-60`; bei angehobenem und aufgeklapptem — 70, bei eingeschlagenem — 80 |
| Fokus und Statuszeichen: Text und füllende Ausfüllung | Ton 40 | Ton 80 |
| Fokusierung und Klick auf dem Akzent | 35 und 30 | Tonwerte 85 und 90 |
| Text mit Schwerpunkt `--sf-on-primary` | weiß | `primary-20` |
| Hintergrundfläche im Akzentton `--sf-primary-container` | `primary-50` bei 12 % | `primary-50` bei 24 % |
| Text auf der Akzentfläche `--sf-on-primary-container` | `primary-10` | `primary-90` |
| Ausrichten, Auswählen, Klicken | `neutral-50` bei 4, 8 und 12 % | `neutral-90` bei 4, 8 und 12 % |
| Linie `--sf-outline` | `neutral-50` bei 80 % | `neutral-90` bei 48 % |
| Die feine Linie `--sf-outline-variant` | `neutral-50` bei 24 % | `neutral-90` bei 24 % |

Der Text auf dem Hintergrund wird mit ausreichendem Abstand gelesen: Haupttext – 17,2 : 1 in hellen, 14,7 : 1 in dunklen Farbtonen, Akzent – etwa 6,5 : 1 und 11 : 1.

### Halbtransparente Hintergründe und Zustände

Unterlagen, Ausrichtung, Auswahl und Aktivierung – halbtransparent, nicht ein separater Farbton. `neutral-50` auf weißem Hintergrund bei 4, 8, 12, 16 und 20 % ergibt Helligkeit 98, 96, 94, 92 und 91; in einer dunklen Thematik `neutral-90` auf der Seite bei 8, 12, 16 und 20 % ergibt 13, 17, 21 und 25.

Der halbdurchsichtige Schicht passt sich dem Ort an, auf dem er liegt: auf einer weißen Karte, auf einer dunklen Platte und auf einer farbigen Kappe bleibt er „eine Stufe dunkler als der Ort“. Der gleiche Schicht funktioniert an jedem Ort.

### Wann eine deckende Farbe nötig ist

- Der Text verwendet ausschließlich schmale Farben. Die einzigen halbtransparenten Tinten sind für nicht zugängliche Elemente, `--sf-on-surface-disabled`: Anforderungen an den Kontrast gelten hier nicht.
- **Dort, wo Inhalt unter dem Element bewegt wird** – ein klebender Spaltenblock, ein Ring um das Avatar- oder Badge-Icon, ein Element über dem Bild – wird ein halbdurchsichtiger Schichtschritt über den flächenhaften Farbgrund `--sf-surface-place` gelegt. Ein neuer Farbton ist hier nicht erforderlich: Jeder nicht durchsichtige Bereich deklariert seine Farbe, und Badges, Avatare, Flaggen, Schalter und Sliders lesen diese. Weitere Details – [«Der Platz unter der Ausschnittszone»](/de/guide/colour/surfaces/#hintergrund-einer-aussparung).

## Eine Palette ersetzen

Einfachste Möglichkeit, das Firmenfarbprofil zu ändern [Feld für das Firmenfarbprofil](/de/smart/forms/color/#firmenfarbe): Es erstellt Themenpaletten aus einem einzigen Farbton und übermittelt sie an ein CSS-Regelwerk (`detail.css` Ereignis `change`), das der Projekt in dessen CSS einfügt. Wie die Paletten erstellt werden – in [Wie Paletten aus einem einzigen Farbton erstellt werden](#wie-aus-einer-farbe-paletten-entstehen).

Die Palette kann manuell festgelegt werden: Übergeben Sie die Farbtonwerte in der Projekt-Schicht (siehe [Wie richtig überschreiben](/de/guide/colour/cascade-layers/#stile-gezielt-überschreiben)). Rollen verweisen über `var()` auf Primitive, weshalb beide Themen selbst neue Werte erhalten.

```css
@layer project {
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }
}
```

Beispiel vereinfacht: Es zeigt zwei Töne aus allen, die ersetzt werden müssen.

Die Rollen der Palette `primary` lesen solche Primitive (alle in `core.css`; die Komponenten der Primitiven lesen direkt nicht, daher erreicht die Ersatzung jeweils jede Komponente):

| Was | Primitive Elemente |
| :--- | :--- |
| Tona | `--sf-primary-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| Halbdurchsichtige Stufen mit Farbton 50 | `--sf-primary-50--alfa-4`, `-8`, `-12`, `-16`, `-20`, `-24`, `-28`, `-32` |
| Halbdurchsichtige Schritte mit Ton 90 | `--sf-primary-90--alfa-4`, `-8`, `-12`, `-24` |

Die Rollen der Palette `info` lesen weniger Stufen:

| Was | Primitive Elemente |
| :--- | :--- |
| Tona | `--sf-info-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| Halbdurchsichtige Stufen mit Farbton 50 | `--sf-info-50--alfa-12`, `-16`, `-20`, `-24`, `-28`, `-32` |

Keine Stufen `--sf-info-50--alfa-4`, `-8` und halbtransparente Tonstufen 90 bei `info`.

Die übrigen Tonwerte der Palette (`-5`, `-15`, `-25`, `-70`, `-95`, `-98`) sind deklariert, werden aber keine Rollen zuweisen; sie können für Vollständigkeit ersetzt werden.

### Wie aus einer Farbe Paletten entstehen

Die Framework-Paletten basieren auf dem Farbmodell HCT (Google `material-color-utilities`): Jede Palette verfügt über einen Ton (`hue`) und eine Sättigung (`chroma`); die sechzehn Töne der Palette haben Helligkeitswerte von 98 bis 5. Der Thema- und Funktionenkonstruktor `SF.ThemePalette` nimmt den Ton und die Sättigung des Hauptschattierungsfarbtons und erstellt die Paletten gemäß festgelegten Regeln:

| Farbpalette | Ton | Dichte |
| :--- | :--- | :--- |
| `primary` | Farbton | Farbintensität |
| `secondary` | Farbton | 20 |
| `tertiary` | Farbton + 60 | 40 |
| `neutral` | Farbton | 5 |
| `error` | 25 | 85 |
| `warning` | 60 | 60 |
| `success` | 145 | 65 |
| `info` | 265.1 | 58.6 |

Die Statuspaletten `error`, `warning`, `success` und `info` verwenden feste Farbtöne der statischen Palette (`red`, `amber`, `green`, `blue`). Die Markenfarbe ändert nur `primary`, `secondary`, `tertiary` und `neutral`. Der Farbton und die Buntheit von `blue` und damit auch von `info` entsprechen den HCT-Werten der Farbe `#005bbe`: Farbton 265,1 und Buntheit 58,5, auf 58,6 aufgerundet. Dadurch ergibt Tonwert 40 wieder `#005bbe`. Die Akzentpalette wird anders berechnet (siehe unten): Bei `primary` steigt die Buntheit von `#005bbe` auf 85. Bei anderen Tonwerten unterscheiden sich `primary` und `info`, obwohl beide bei Tonwert 40 die Farbe `#005bbe` ergeben.

Der Farbton des Frameworks `#005bbe` wird als Ton 265 und Satz 85 interpretiert, wodurch genau die grundlegenden Lieferungsformen erzeugt werden. Der Satz wird wie folgt interpretiert: Wenn die Farbe so stark ist, wie der Ton es bei der Helligkeit erlaubt, also bei einem dunklen oder hellen Markenfarbton – dann wird der Palette-Satz nicht unter 85 genommen, andernfalls wird der eigene Farbsatz verwendet. Ton und Satz können auch als Zahlen angegeben werden – über die Felder „Feinabstimmung“ des Generators oder `themeFromHct({hue, chroma})`.

Zusammen mit den Tonnen generiert der Generator halbdurchsichtige Schritte, die das Kernmodul aus den Tonnen ausgibt (`--sf-<Palette>-<Ton>--alfa-<Stufe>`; Liste – `SF.ThemePalette.THEME_ALPHA`): Thema sind Töne und halbdurchsichtige Schritte, sowie Füllungen `*-container`, Hintergrundfarben für die Navigation und Auswahl, die dem neuen Farbprofil folgen. Die Farbe des Frameworks gibt die Rückmeldung und jede halbdurchsichtige Schrittversorgung zurück.

### Eine Palette erstellen

Die Palette kann auch in einem anderen Werkzeug aufgebaut werden, das mit der HCT-Modell arbeitet, beispielsweise in der Klasse `TonalPalette` aus dem Paket `@material/material-color-utilities` (`TonalPalette.fromHueAndChroma(hue, chroma).tone(40)` liefert den Ton 40), in der folgenden Reihenfolge:

1. Nehmen Sie den Farbton (hue) und die Sättigung (chroma) des Firmenfarbtons.
2. Erhalten Sie bei ihnen sechzehn Töne: 98, 95, 90, 85, 80, 70, 60, 50, 40, 35, 30, 25, 20, 15, 10, 5. Der Ton in HCT ist die gleiche Helligkeit wie im Namen des Primitivs.
3. Für jede halbtransparente Stufe, die von den Rollen gelesen wird, fügen Sie dem hexadezimalen Wert des Tons den Byte für die Untransparenz hinzu: `round(Stufe × 255 / 100)` in der hexadezimalen Darstellung. Zum Beispiel der Ton 50 `#0073ed` bei 12 % – `#0073ed1f` (31 = `1f`), bei 4 % – `#0073ed0a`.
4. Prüfen Sie die Kontraste der Paare, die die Rollen (unten) bilden.

### Kontrast einer neuen Palette

Die Rollen ziehen die gleichen Farbtonnen aus der Palette, weshalb ein neuer Farbton die gleichen Paare wie der Standardton der Palette aufweisen muss. Für die Akzentpalette (z. B. `primary`):

| Paar | Thema | Schwellwert |
| :--- | :--- | :--- |
| Weiß (`--sf-on-primary`) auf der Tonhöhe 40 (`--sf-primary`) | Helles Farbschema | 4,5 : 1 |
| Stil 40 (hervorhebender Text) auf weißem (`--sf-surface-page`) | Helles Farbschema | 4,5 : 1 |
| Ton 20 (`--sf-on-primary`) auf Ton 80 (`--sf-primary`) | Dunkel | 4,5 : 1 |
| Ton 80 (hervorhebender Text) auf `--sf-neutral-5` (`--sf-surface-page`) | Dunkel | 4,5 : 1 |
| Ton 50 (Fokusring, farbige Grenze) auf weißem Hintergrund | Helles Farbschema | 3 : 1 |

Werte dieser Paare in der Standardzufuhr:

| Primitive | Wert |
| :--- | :--- |
| `--sf-white` (Oberfläche mit hellen Hintergrund) | `#ffffff` |
| `--sf-neutral-5` (Oberfläche mit dunklem Thema) | `#0f1115` |
| `--sf-primary-20` | `#002f67` |
| `--sf-primary-40` | `#005bbe` |
| `--sf-primary-50` | `#0073ed` |
| `--sf-primary-80` | `#acc7ff` |

Die Standardpalette mit Weiß auf Ton 40 ergibt etwa 6,5 : 1, Ton 20 auf Ton 80 beträgt etwa 7,7 : 1, Ton 80 auf `--sf-neutral-5` beträgt etwa 11 : 1. Falls ein Paar nicht besteht, wird der Ton in der Palette verschoben (Ton 40 ist dunkler, Ton 80 heller), nicht die Rolle. Die Schwellenwerte sind in [Kontrast](/de/guide/colour/contrast/).

Kontrastverträge (`control-boundary`, `elevation-text` und andere) – Tests der Quellcode-Implementierung des Frameworks, die nicht im Lieferumfang enthalten sind. Die Projekt-Pallete wird mit jedem Kontrastmaß nach WCAG an den gleichen Paaren geprüft.

### Regeln für den Austausch

- Übernehmen Sie **alle** Tonwerte, auf die die Rollen dieser Palette basieren, sowie ihre halbtransparenten Stufen – ansonsten bleiben Teile der Rollen im ursprünglichen Farbton.
- Empfohlen ist, die Palette vollständig nach dem Modell HCT zu erstellen, und nicht einzelne Töne einzeln auszuwählen.
- Die Farbpaletten sind unabhängig. `info` ist ein Farbton der statischen Palette mit ihren Grundelementen (`--sf-info-*` beziehen sich auf die Farbnuancen), und ist keine Abgeleitete von `primary`: eine Änderung von `primary` hat hier keine Wirkung. Ebenso gilt dies für `secondary` und `tertiary`. Falls der informative Farbton der Markenfarbe entsprechen muss, wird die Palette `info` neu definiert.

## Siehe auch

- [Farbrollen](/de/guide/colour/colour-roles/) — Rollen, die auf Primitive verweisen;
- [Transparenz](/de/guide/colour/transparency/) – Skala der Transparenz;
- [Kontrast ](/de/guide/colour/contrast/) – Kontrastschwellen;
- [eigene Thema des Projekts](/de/guide/colour/themes/#ein-eigenes-farbschema-für-das-projekt) – Rollen und Primitive im CSS-Projekt.
