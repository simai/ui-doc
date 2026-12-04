---
title: "Design-Tokens"
description: "Design-Tokens sind benannte Gestaltungswerte, die Komponenten und Hilfsklassen im gesamten Framework gemeinsam verwenden."
---

# Design-Tokens

Design-Tokens sind benannte Formatwerte, aus denen alle Komponenten und Hilfsfunktionen des Frameworks aufgebaut sind. Sie ermöglichen es, das gesamte Erscheinungsbild des Interfaces zu ändern, ohne einen einzigen Komponente zu bearbeiten.

## Was ist ein Design-Token?

**Design-Token** ist ein benanntes Formatwert, dargestellt als CSS-Variable mit dem Präfix `--sf-`: `--sf-primary`, `--sf-surface-page`, `--sf-space-2`, `--sf-focus--width`.

Der Token beantwortet die Frage „Welwert sollte hier stehen?“ mit einem Wort anstelle einer Zahl. Die Schaltfläche weiß nicht, dass ihr Hintergrund `#005bbe` ist. Sie weiß, dass ihr Hintergrund „der Hauptakzent“ ist, `--sf-primary`. Welcher konkrete Farbwert dies ist, bestimmen das Thema und die Farbpalette des Projekts.

Token bieten drei Vorteile:

- **Ein Änderung – der gesamte Interface.** Änderung des Tokenwerts verändert alles, was ihn verwendet, ohne Komponentenbearbeitung.
- **Die Bedeutung statt der Zahl.** Der Name `--sf-on-error-container` macht es verständlich, wo der Farbcode verwendet wird, selbst ohne den konkreten Wert.
- **Themen ohne Doppelung.** Eine Annotation, eine Menge von Namen; nur die Werte der Namen ändern sich.

## Zwei Quellen für Werte

Im Framework gibt es genau **zwei Stellen, an denen ein Wert als Zahl angegeben wird**:

1. **Farbprimitive** – Schritte der Farbpalette und ihre halbtransparenten Stufen (`--sf-neutral-50`, `--sf-primary-50--alfa-12`).
2. **Dimensionale Leiter** – Stufen der Skala und ein physischer Pixel (detailliert in [Grundeinheit und Skala von Primitiven](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala) und [Sorproportionale Stufen](/de/guide/size-and-type/scales/#aufeinander-abgestimmte-stufen)).

Alle anderen Token – Rollen, Komponententoken, Nutzertoken – enthalten keine eigenen Zahlen. Sie verweisen auf diese beiden Quellen. Daher ändert eine Palette- oder Skalendurchführung den gesamten Interface, nicht selektiv.

Ein Literal ist nur erlaubt dort, wo es kein Wert ist:

- innerhalb des Reserve-Werts `var()`: `var(--sf-black, #000)` – das ist der Name mit Reserve-Wert, nicht eine Farbe;
- Null — er ist in jeder System gleich;
- Rundtablette `1000px` – deutlich größer als jeder Block, also ein Akzeptanz-, nicht ein Größenmerkmal.

Die Regel prüft den Vertrag `token-derivation`: ein Token mit eigener Farbe oder einer Länge außerhalb der Primitive wird die Prüfung nicht bestehen.

## Drei Ebenen: Grundwert, Rolle und Komponenten-Token

Die Token sind in einer Kette angeordnet. Jeder nachfolgende Level verweist auf den vorherigen.

| Stufe | Inhalt | Beispiel | Abhängig von der Theme |
| :--- | :--- | :--- | :--- |
| Primitive | Genauer Farbton oder Größenangabe | `--sf-primary-40`, `--sf-neutral-50--alfa-80` | Nein |
| Rolle (semantischer Token) | Zuweisung einer Farbe oder einer Größe | `--sf-primary`, `--sf-on-surface`, `--sf-outline` | Ja |
| Komponenten-Token | Eigenschaft einer spezifischen Komponententeilung | `--sf-button--background-color`, `--sf-icon--color` | Durch die Rolle |

Der folgende Beispiel zeigt die Kette für eine angeklickte Schaltfläche im Akzentfarbton:

```css
/* Primitive: deklariert auf :root */
--sf-primary-40: #005bbe;

/* Rolle deklariert auf der Thema-Klasse, beide Seiten sind nebeneinander */
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));

/* Komponenten-Token für den Schaltflächenstil */
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

Achten Sie darauf: Der Komponentenbezug richtet sich ausschließlich auf die Rolle, die Rolle auf die Primitivs. Jeder Level löst seine Aufgabe.

- **Primitiv** ist für die Farbe selbst verantwortlich – sie wird geändert, wenn der Marke gewechselt wird;
- **Rolle** ist für Sinn und Thema verantwortlich – sie wird geändert, wenn die Regel geändert wird („die Grenze des Feldes sollte leiser sein“);
- **Token des Bauteils** – interne Leitung des Bauteils: über ihn ändern sich Varianten und Zustände der einen Teile. Dies ist keine Einstellfläche, und der Projekt legt ihn nicht fest.

**Regeln für die Ebene-Auswahl:**

- Im Interface sowie in Ihren Styles verwenden Sie **Rollen**.
- Primitive direkt – ausschließlich zur Themeneinstellung oder für eine Farbe, die absichtlich nicht mit der Theme verändert werden soll;
- Die Token eines Komponenten in einem Projekt festlegen Sie nicht: Der Design wird über allgemeine Token verändert, ein tiefgreifendes Ändern des Aussehens eines Smart-Components erfolgt über seinen Template (siehe [Wie Design ändern](/de/guide/colour/themes/#das-design-ändern)).

## Aufbau der Namen

Die Namen der Tokens werden nach mehreren stabilen Regeln konstruiert. Mit Kenntnis dieser Regeln kann der Name ohne Aufzeichnungsband gelesen werden.

**Präfix.** Alle Tokens des Frameworks beginnen mit `--sf-`. Benennen Sie die Tokens Ihres Projekts anders (z. B. `--project-…`), um sie nicht mit den Framework-Tokens verwechseln und um sicherzustellen, dass ein Update des Frameworks diese nicht betrifft.

**Einzelner Bindestrich** verbindet Wörter innerhalb eines Namens: `--sf-surface-container`, `--sf-on-primary-container`.

Der doppelte Bindestrich trennt den Eigentümer von seinem Eigentum oder seiner Variante.

| Name | Der Inhaber | Eigenschaft |
| :--- | :--- | :--- |
| `--sf-focus--color` | Fokusschleife | Farbe |
| `--sf-primary-50--alfa-12` | Ton 50, Palette primary | Stufe der Transparenz 12 % |
| `--sf-button--background-color` | Knopf | Hintergrundfarbe |
| `--sf-input-field--border-color` | Eingabefeld, Teil „field“ | Farbe der Grenze |

**Zahlen im Namen – Stufen, nicht Pixel.** Bei Farben ist die Zahl ein Ton der Farbpalette (`-40`) oder ein Prozentsatz der Transparenz (`--alfa-12`). Bei Größen handelt es sich um eine Stufe einer Treppe (`--sf-space-2`, `--sf-radius-1\/2`). Brüche werden mit einem schräg gestellten Strich dargestellt, der beim Lesen unbedingt eingerahmt werden muss: `var(--sf-space-1\/2)`. Ohne rückwärts gerichteten Strich erkennt der Browser die Linkadresse nicht und lässt die Anzeige schweigend außer Kraft.

**Wort-Modifikatoren von Rollen** wiederholen sich in allen Farffamilien:

| Teil des Namens | Wert | Beispiel |
| :--- | :--- | :--- |
| `on-` | Farbe des Inhalts (Text, Ikone) über dem Hintergrund der Rolle | `--sf-on-primary` |
| `-container` | Dezenter Hintergrund im Farbton der Rolle für einen kleinen Bereich | `--sf-error-container` |
| `-hover`, `-active` | die gleiche Rolle bei der Mausführung und beim Klicken | `--sf-primary-hover` |
| `-state-…` | halbdurchsichtiger Zustandsschicht auf der Oberfläche: `-hover`, `-select`, `-active` | `--sf-primary-state-select` |
| `-strong` | starke Vorhaut im Farbton der Rolle | `--sf-primary-container-strong` |
| `-variant` | weniger kontrastreiche Version der Rolle | `--sf-on-surface-variant`, `--sf-outline-variant` |
| `surface-<Ort>` | Hintergrund für einen bestimmten Einsatzort: `page`, `area`, `card`, `raised`, `popup` oder `popup-nested` (siehe [Hintergründe](/de/guide/colour/surfaces/)) | `--sf-surface-card` |
| `-inverse` | umgekehrte Paare: dunkel auf hell und umgekehrt | `--sf-surface-inverse` |
| `-fixed` | der Wert, der unabhängig von der Thematik bleibt | `--sf-on-surface-fixed` |
| `-outline` | Grenze im Ton der Rolle | `--sf-error-outline` |
| `-disabled` | deaktivierter Element | `--sf-surface-disabled`, `--sf-on-surface-disabled` |

Bei den Namen der Transparenzprimitive wird `alfa`: `--sf-primary-50--alfa-12` geschrieben. Die neutrale Hälfte der Transparenshäufigkeit heißt `--sf-alpha-*` (vgl. [neutrale Hälfte der Skala](/de/guide/colour/transparency/#die-neutrale-hälfte-der-skala)).

## Wo die Tokens definiert sind

Die Kernel-Tokens werden in der Datei `core.css` bereitgestellt. Farbprimitive und Rollen, Skalenschritte, Schatten und Transparenz werden im Cascade-Schicht `sf.base` deklariert, die Bereichsvariablen für die Ansichtsvariable in `sf.tokens`, die Grundeinheiten der Skalierung (`--sf-px`, `--sf-a0` … `--sf-i9`) und die Schritte `z-index` auf `:root` außerhalb des Schichts (weitere Informationen zu den Schichten siehe [Cascade-Schichten](/de/guide/colour/cascade-layers/)):

- **Farbprimitiven** – auf `:root`, einmal, unabhängig von der Thematik;
- **Farbrollen** – auf den Themenklassen `.theme-light` und `.theme-dark` (vgl. [Themen](/de/guide/colour/themes/#farbschemata));
- **Komponenten-Tokens** stehen im Stylesheet der Komponente, entweder am Wurzelelement oder an einem ihrer Teile.

**Farbrollen sind nur im Geltungsbereich einer Farbschema-Klasse definiert.** Normalerweise setzt der Framework-Kern diese Klasse an `<html>` (siehe [Auswahl des Farbschemas für eine Seite](/de/guide/colour/themes/#auswahl-des-farbschemas-für-eine-seite)). Laden Sie das Skript nicht oder ist es deaktiviert, müssen Sie die Klasse im Markup setzen. Andernfalls fehlen den Komponenten die Farbwerte.

Liste der Variablen des Kerns mit Standardwerten – im Handbuch [„Alle Variablen“](/de/guide/colour/all-tokens/); die Primitiven der Palette, der dimensionsbasierten Leiter und der Transparenz sind auf den jeweiligen Seiten beschrieben. Das Handbuch wird automatisch aus dem kompilierten Kern erstellt. Der genaue Wert jedes ausgewählten Ausgabesatzes wird direkt bei der Lieferung im `distr/core/css/core.css` angegeben; bei adaptiven Token hat der Desktop-Wert dort im Desktop-Width-Medienabfrage-Block seinen Platz.

## Symbolgrößen

Zu den Ikonen gibt es zwei Skalen, und welche davon aktiv ist, hängt davon ab, wo die Ikone positioniert ist.

Leiter `--sf-icon-size-*` – für das Icon, das **allein** steht: Statussymbol, Marker, dekorativer Element. Die Werte sind konstant und unabhängig von der Bildschirmbreite.

| Token | Größe | Token | Größe |
| :--- | ---: | :--- | ---: |
| `--sf-icon-size-1/4` | 10 px | `--sf-icon-size-2` | 20 px |
| `--sf-icon-size-1/3` | 12 px | `--sf-icon-size-3` | 24 px |
| `--sf-icon-size-1/2` | 14 px | `--sf-icon-size-4` | 28 px |
| `--sf-icon-size-1` | 16 px | `--sf-icon-size-5` | 32 px |
|  |  | `--sf-icon-size-6` | 36 px |
|  |  | `--sf-icon-size-7` | 40 px |

**Icon innerhalb des Controls** – Schaltflächen, Felder, Tags, Einträge in einer Liste – erhalten ihre Größe nicht aus der Höhe der Linienskala, sondern aus der Zeile: sowohl das Feld als auch das Gleichzeichen haben die Höhe der Zeile des jeweiligen Kontrolls. Damit nimmt die Ikone genau eine Zeile ein und verändert die Höhe der Zeile nicht. Der Beispiel zeigt diese Regel an einer Schaltfläche mit der Größe `1`:

```css
.sf-button.sf-button--size-1 .sf-icon {
  --sf-icon--font-size: var(--sf-text-height-1);
  --sf-icon--height: var(--sf-text-height-1);
  --sf-icon--width: var(--sf-text-height-1);
}
```

Der Unterschied ist nicht sofort sichtbar: Auf einem breiten Bildschirm stimmen die Schrittanzahlen `1` mit dem Kegel überein. Doch die Textgrößen sind adaptiv ([adaptive Größen](/de/guide/size-and-type/adaptive-sizing/)), während die Leiter mit Ikonen es nicht sind. Auf einem schmalen Bildschirm liefert der Schritt `1` einen Text von 14 px und eine Zeilenhöhe von 20 px, während `--sf-icon-size-1` weiterhin 16 px bleibt. Deshalb folgt die Ikone im Steuerungselement der Zeile: Nur so verringert sich die Ikone gemeinsam mit dem Text.

| Stufe `1` | Großer Bildschirm | Enger Bildschirm |
| :--- | ---: | ---: |
| Text | 16 px | 14 px |
| Zeilenhöhe und damit zugleich die Größe des Symbols im Bedienelement | 24 px | 20 px |
| `--sf-icon-size-1` für eine einzelne Schaltfläche | 16 px | 16 px |

Farbe der Ikone – eine eigenständige Regel ([Farbe der Ikone: drei Rollen](/de/guide/colour/colour-roles/#drei-rollen-für-symbolfarben)).

## Weitere Tokens des Framework-Kerns

Abgesehen von Farbe und Größen gibt das Kern-Objekt noch mehr Familien an; deren Werte finden sich im Handbuch [«Alle Variablen»](/de/guide/colour/all-tokens/):

- **Containerbreite:** `--sf-container-1--size-max` bis `--sf-container-8--size-max`, entsprechend 60 bis 112 rem. Diese Werte gelten ab dem Breakpoint `lg`;
- **Transparenz des Elements** — `--sf-opacity-10` … `--sf-opacity-90`, von 10 bis 90 % mit Schritten von 10;
- **Schichtreihenfolge** – `--sf-z-index--1` (`-1`), `--sf-z-index-0` (`0`) und `--sf-z-index-1` … `--sf-z-index-9` (von `10` bis `90` mit Schritt `10`).

Die Stufen `z-index` legen eine relativen Reihenfolge fest, nicht eine Funktion. Im Projekt wird empfohlen, sie mit Rollen zu verknüpfen, beispielsweise `--project-layer-modal: var(--sf-z-index-8)`.

## Tokens im Projekt verwenden

**Nehmen Sie die Rolle, nicht die Zahl und nicht den Primitiv.** Der Beispiel zeigt einen Notizblock, der ausschließlich mit Rollen formatiert ist:

```css
.project-note {
  background: var(--sf-surface-container);
  color: var(--sf-on-surface);
  border: var(--sf-px) solid var(--sf-outline-variant);
}
```

Dieser Hinweis ist in beiden Themen und auf jeder Unterlage korrekt und erfordert keine zusätzliche Zeile.

**Nennen Sie Ihre Rolle mit Ihrem Namen, aber nehmen Sie den Wert aus dem Framework:**

```css
:root {
  --project-card-radius: var(--sf-radius--surface);
  --project-card-gap: var(--sf-space-3);
}
```

Der Projektname sagt, dass es sich um diesen Wert in Ihrem Interface handelt; der Wert bleibt konsistent mit dem Framework und ändert sich zusammen mit ihm bei der Neuausrichtung.

**Erfinden Sie keine Stufen.** Falls ein Farbton benötigt wird, der nicht in den Rollen enthalten ist, suchen Sie zunächst die Rolle nach ihrem Sinn. Falls Transparen benötigt wird – nehmen Sie eine Stufe der Skala (vgl. [Transparenz](/de/guide/colour/transparency/)). Ein wertschätzendes, auf Augenhöhe gewähltes Wert ist nicht im Vertrag abgedeckt und kann nicht mit einem Namen erklärt werden.

**Wo überschrieben werden:**

- Primitive und dimensionsbezogene Rollen – auf `:root`;
- Farbrollen – pro Thema-Klasse (vgl. [eigene Thematik des Projekts](/de/guide/colour/themes/#ein-eigenes-farbschema-für-das-projekt)).

Das ist alles in dem CSS-Projekt geschrieben, das nach `core.css` eingebunden wird. Die Regeln der Schichtkaskade ([Schichtkaskade](/de/guide/colour/cascade-layers/)) sorgen dafür, dass das Projekt stärker als das Framework ist. Welche Tokens ändern, um das Design zu verändern, siehe [Design ändern](/de/guide/colour/themes/#das-design-ändern).

## Siehe auch

- [Kaskadenschichten](/de/guide/colour/cascade-layers/) – in welcher kaskadischen Schicht die Tokens deklariert wurden;
- [Alle Variablen](/de/guide/colour/all-tokens/) – alle Kernelvariablen mit Standardwerten;
- [Farbprimitive und Farbpaletten](/de/guide/colour/palettes/) und [Farbrollen](/de/guide/colour/colour-roles/) – Primitive und Farbrollen;
- [Grundeinheit und Skala von Primitiven](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala) und [Gleitstufen](/de/guide/size-and-type/scales/#aufeinander-abgestimmte-stufen) – Dimensionsleiter;
- [Prüfungen ](/de/guide/colour/themes/#prüfungen) – Kontrakte, die Tokens prüfen;
- [Das Design ändern](/de/guide/colour/themes/#das-design-ändern) zeigt, welche Einstellungen dafür im Projekt zuständig sind.
