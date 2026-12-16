---
title: "Bedingungen für Hilfsklassen"
description: "Eine Bedingung legt fest, **wann** eine Hilfsklasse gilt: ab welcher Bildschirmbreite, in welchem Zustand eines Elements oder ab welcher Containerbreite."
---

# Bedingungen für Hilfsklassen

Eine Bedingung legt fest, **wann** eine Hilfsklasse gilt: ab welcher Bildschirmbreite, in welchem Zustand eines Elements oder ab welcher Containerbreite. Sie steht vor dem Klassennamen und wird durch einen Doppelpunkt getrennt. Eine Klasse ohne Bedingung gilt bei jeder Breite und in jedem Zustand, bis eine passendere Regel sie überschreibt.

## Bildschirmbreite und Haltepunkte

Adaptive Bedingungen umfassen die Utilität **ab der angegebenen Breite des Fensters**. Es handelt sich um einen mobile-first-Ansatz: Zunächst wird der Ansicht für schmale Bildschirme ohne Bedingungen beschrieben, danach werden die Änderungen für breitere Bildschirme durch Bedingungen definiert.

| Voraussetzung | Funktioniert | Stufe der Skala | Typischer Bildschirm |
| :--- | ---: | :--- | :--- |
| ohne Bedingung | ab 0 | — | Telefon, Grundart |
| `sm:` | ab 32rem | `--sf-g6` | großer Telefon, enge Fenster |
| `md:` | ab 44rem | `--sf-h1` | Tablet-Computer |
| `lg:` | ab 60rem | `--sf-h5` | Laptop, Desktop-Computer |
| `xl:` | ab 72rem | `--sf-h8` | breiter Desktop |
| `xxl:` | ab 80rem | `--sf-i0` | sehr breiter Bildschirm |

Die Haltepunkte entsprechen Stufen der [Größenskala](/de/guide/size-and-type/scales/). Die Einheit `rem` sorgt dafür, dass sie sich an die im Browser gewählte Schriftgröße anpassen. Mit den Variablen `--sf-breakpoint-sm` bis `--sf-breakpoint-xxl` können Sie Breiten passend zu den Haltepunkten festlegen. In einer Media Query selbst funktionieren CSS-Variablen nicht. Verwenden Sie dort den Wert aus der Tabelle.

```html
<div class="flex flex-col md:flex-row gap-2 lg:gap-4">
  <aside class="w-full md:w-1/3">…</aside>
  <main class="w-full md:w-2/3">…</main>
</div>
```

Bis `md` werden die Blöcke stapelweise angeordnet, ab `md` in Zeilen, ab `lg` wird der Abstand zwischen ihnen vergrößert.

Regeln für die Arbeit mit Kontrollpunkten:

- Die Bedingung gilt nur für ihre Klasse. `md:` in einer Klasse hat keine Wirkung auf Nachbarn.
- Ein umfassenderes Bedingungsausdruck umfasst ein spezifischeres in seinem Bereich: Stile werden im folgenden Reihenfolge angehängt: „ohne Bedingung → `sm` → `md` → `lg` → `xl` → `xxl`". Die Reihenfolge der Klassen im Attribut `class` hat keinen Einfluss auf das Ergebnis.
- Für Anzeige, Layout, Größe, Abstände, Ausrichtung und Position gibt es responsive Varianten. Für Text- und Hintergrundfarben gibt es sie nicht. Welche Varianten verfügbar sind, steht auf der jeweiligen Referenzseite unter [Bedingungen](#die-angabe-bedingungen-in-der-referenz).

## Mobil- und Desktopmodus

Neben fünf Kontrollpunkten teilt das Framework die Bildschirmgrößen in zwei Modi auf: **mobile** – bis 60rem und **desktop** – ab 60rem (die Grenze stimmt mit `lg` überein). Es gibt keine separaten Bedingungen `mobile:` und `desktop:` in den Klasse-Namen. Der Modus wechselt die **Werte der Token**: die Skalierung der Abstände, die Schriftgrößen und die Höhe der Steuerelemente auf dem Desktop ist größer.

Daher ist die gleiche Markierung `p-2 gap-1 text-3` auf dem Smartphone dichter, während sie auf dem Desktop weiter auseinandergelegt ist – ohne ein einziges adaptives Kriterium. Breitenbedingungen werden benötigt, um die **Struktur** (Spalte → Zeile, anzeigen → ausblenden) zu ändern, nicht um die Größen anzupassen. Ein ausführliches Detail zu der Anpassung der Größen finden Sie in [Adaptive Größen](/de/guide/size-and-type/adaptive-sizing/).

## Zustände eines Elements

Mit einem Zustandspräfix gilt eine Hilfsklasse nur im angegebenen Zustand des Elements:

| Voraussetzung | Wenn gilt |
| :--- | :--- |
| `hover:` | Der Mauszeiger befindet sich über dem Element |
| `focus-visible:` | Element im Fokus der Tastatur |
| `focus:` | Element im Fokus beliebiger Art, einschließlich durch Klick |
| `active:` | Element wurde angeklickt |

```html
<button class="bg-primary color-on-primary hover:bg-primary active:bg-primary
               focus-visible:ring-2 focus-visible:ring-primary">
  Speichern
</button>
```

In `bg-primary hover:bg-primary` haben die beiden Klassen verschiedene Aufgaben. Für den Hintergrund verwendet eine Zustandsklasse den **Zustandstoken** der Farbrolle. So setzt `hover:bg-primary` den Wert `var(--sf-primary-hover)` und `active:bg-primary` den Wert `var(--sf-primary-active)`. Das Farbschema bestimmt die Farben für Hover und gedrückten Zustand. Für Text und Rahmen bleibt die Rolle dagegen gleich: `hover:color-primary` ergibt `var(--sf-primary)`, `hover:border-primary` ergibt `var(--sf-primary-outline)`.

Zustandsvarianten gibt es unter anderem für Text-, Hintergrund- und Rahmenfarben, SVG-Füllung und -Kontur, Schatten, Deckkraft, Filter, Transformationen, Schriftstärke und Fokusmarkierungen. Manche Familien unterstützen nur `hover:`, andere zusätzlich `focus:`, `focus-visible:` und `active:`. Für Abstände, Größe und Layout gibt es keine Zustandsvarianten. Beim Überfahren mit der Maus soll das Element weder seine Größe ändern noch seine Nachbarn verschieben.

**Für den Fokus – `focus-visible:`.** Die Framework-Komponenten zeigen das Fokusring-Element nur bei Tastaturnutzung. Die Optionen `focus:` aktivieren sich auch durch Mausklick. Für den Kontur- und Fokusring verwenden Sie `focus-visible:` (`focus-visible:ring-2`, `focus-visible:outline-primary`). Die Regeln für den sichtbaren Fokus finden Sie in [Fokus](/de/guide/size-and-type/focus/).

Machen Sie die Hervorhebung nicht der einzige Weg, um Wichtiges zu erkennen: Ein Touch-Bildschirm bietet keine Hervorhebung. Und übergeben Sie kein wichtiges Zustandsmerkmal durch eine Farbe allein: Fügen Sie Text, Form oder Symbol hinzu.

## Containerbreite

Die Kontrollpunkte schauen auf die Breite des **Fensters**. Ein und derselbe Block kann jedoch in einer breiten Hauptzone oder in einer schmalen Seitenleiste stehen. Für solche Fälle gibt es die Bedingungen der **Containerbreite**.

Zunächst wird der Element als Container einer Klasse `query-container` deklariert. Danach erhalten die Kinder die Bedingungen `cq-sm:`, `cq-md:`, `cq-lg:`, `cq-xl:` – mit denselben Schwellwerten `sm`, `md`, `lg` und `xl`, jedoch in Bezug auf die Breite des Containers.

```html
<section class="query-container">
  <div class="flex flex-col cq-md:flex-row gap-2">…</div>
</section>
```

Wenn Container geschachtelt sind, kann der nächstgelegte als `query-container/sidebar` bezeichnet werden, und die Bedingung `cq-md/sidebar:flex-row` wird genau auf diesen abzielen. Die Menge der Namen ist abgeschlossen und wird durch den Framework-Vertrag festgelegt; darin ist ein Name `sidebar`.

Die Containerbedingungen existieren nur bei den Layout-Tools: Anzeige, Richtung und Umbruch von Flex, Abstand, Spalten des Gitters, `justify-*` und `items-cross-*`. In der Layout-Definition schreiben Sie `cq-sm:justify-between`: In der Styles-Tabelle wird dieser Klassennamen genannt `cq-sm:content-main-between`, und der Loader übersetzt die Angabe aus der Layout-Definition in diesen Namen. Damit ist es ausreichend, damit der Block sich an seine Position anpasst.

Die Bedingungen für den Container sind erforderlich, wo eine Leiste neben der Bereichsfläche platziert ist, deren Breite vom Benutzer verändert wird (z. B. ein Menü mit [Breitenregler](/de/smart/overlays/resizer/)). Das Fenster bleibt dabei unverändert, und die Bedingungen `md:` bemerken nicht, dass der verfügbare Platz für den Inhalt verkleinert wurde. Deklarieren Sie den Bereich selbst als Container (`<main class="query-container">`) und legen Sie die Layoutbedingungen innerhalb desselben mit `cq-*` fest.

## Die Angabe „Bedingungen“ in der Referenz

Unter der Klassentabelle jeder Referenzseite steht die Zeile „Bedingungen“. Sie zeigt, welche Varianten für diese Familie verfügbar sind.

```text
Bedingungen: Bildschirmbreite — sm:, md:, lg:, xl:, xxl:; Zustände — nein. Zum Beispiel: sm:svg-1/4.
Bedingungen: Bildschirmbreite — nein; Zustände — active:, hover:. Zum Beispiel: active:bg-surface-container.
```

- **Bildschirmbreite** – Kontrollpunkte aus [Bildschirmbreite: Kontrollpunkte](#bildschirmbreite-und-haltepunkte). Wenn `sm:` … `xxl:` angegeben sind, kann jeder Klasse einer Familie mit irgendeiner davon dargestellt werden: `md:p-2`, `xl:hidden`. „Nein“ – die Klasse gilt für alle Bildschirmbreiten, und Aufzeichnungen der Form `md:bg-primary` existieren nicht.
- **Zustände** – Bedingungen aus [Zustand des Elements](#zustände-eines-elements): genau jene, die aufgeführt sind. Wenn nur `hover:` angegeben ist, existieren keine Einträge `focus:` oder `active:` im Familienkatalog.
- **Beispiel** – eine fertige Aufzeichnung einer Klasse mit einem Bedingung aus diesem Familien.

Die Seite [Anpassung an die Containerbreite](/de/utilities/layout/query-layout/) führt an derselben Stelle Bedingungen für die Containerbreite von `cq-sm:` bis `cq-xl:` auf. Dazu kommen Varianten mit einem Namen wie `/sidebar`. Siehe [Containerbreite](#containerbreite).

Einträge, die in der Zeile „Bedingungen“ nicht vorhanden sind, existieren auch nicht in den Stiltabellen: Der Loader findet für sie keinen Modul, und die Klasse führt keine Aktion aus (siehe [genaue Regeln](/de/guide/utilities/loading/#regeln-mit-exaktem-klassennamen)).

## Je Klasse gilt eine Bedingung

Pro Klasse ist eine Bedingung zulässig. Der Loader erkennt daher weder `md:hover:bg-primary` noch `cq-sm:hover:flex-row`. Brauchen Sie einen Hover-Effekt ausschließlich auf breiten Bildschirmen, setzen Sie ihn in der Komponente oder im Projekt-CSS um. Siehe [Aufgaben von Hilfsklassen und Komponenten](/de/guide/utilities/utilities-and-components/#aufgaben-von-hilfsklassen-und-komponenten).

## Farbschema und Schreibrichtung

Für das Thema und den Schreibrichtung gibt es keine Bedingungen: solche Dinge werden ohne Bedingungen festgelegt.

**Thema.** Hell oder dunkel ist durch die Klasse `theme-light` oder `theme-dark` auf der Seite oder auf jedem Container definiert. Die Farbrollen werden intern automatisch umgeschaltet, weshalb `bg-surface-container` in beiden Themen korrekt aussieht. Klasse `dark:bg-…` existiert nicht und ist nicht erforderlich. Das Thema wird in [Themen](/de/guide/colour/themes/#farbschemata).

**Richtung des Schreibens.** Seitenwerkzeuge und logisches Ausrichten (`inline-start`, `inline-end`, `start`, `end`). Die Richtung legt den Attribut `dir` des Dokuments oder des Containers fest und diese Klassen werden selbst reflektiert. Für ältere Browser fügt die Build physische Sicherheitsregeln mit Berücksichtigung von `dir` hinzu. Klassen der Art `rtl:…` bestehen daher nicht.

Physische Richtungen brauchen Sie nur, wenn es tatsächlich auf die Bildschirmseite ankommt, etwa für Koordinaten oder eine Ziehgeste. Definieren Sie ein solches Verhalten im Projekt-CSS.

**Siehe auch:** [Themen](/de/guide/colour/themes/#farbschemata) – Themen; [Adaptive Größen](/de/guide/size-and-type/adaptive-sizing/) – Anpassung der Größen; [Fokus](/de/guide/size-and-type/focus/) – sichtbarer Fokus; [Nutztools und Komponenten: wo liegt die Grenze](/de/guide/utilities/utilities-and-components/#aufgaben-von-hilfsklassen-und-komponenten) – Grenze zwischen Nutztools und Komponenten.
