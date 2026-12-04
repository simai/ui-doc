---
title: "Typografie"
description: "Die Textrolle legt Schriftgröße, Zeilenhöhe und Schriftschnitt fest. Im Markup wählen Sie die Rolle nach dem Zweck des Textes."
---

# Typografie

Die Typografie des Frameworks basiert auf Textrollen: Bei der Ausrichtung wird die Funktion des Textes festgelegt, während die Schriftgröße, die Zeilenhöhe und das Schriftgewicht aus der Rolle entnommen werden. Dadurch ist es möglich, Schriftart und Größen im gesamten Interface über eine einzige Variable zu ändern.

## Schriftgröße anhand der Textrolle wählen

Die Typografie trennt die **Zweckbestimmung des Textes** von seiner Größe. Bei der Layoutplanung werden Rollen festgelegt: Überschrift, Haupttext, Fußnote. Die Rolle kennt selbst ihren Punkt, die Zeilenhöhe, die Schriftfamilie und das Schriftgewicht und ändert diese automatisch je nach Modus. Wenn ein Projekt die Schrift oder den Punkt ändert, ändert es die Rolle, und dies gilt überall.

Vier Familien mit Rollen:

| Rolle | Was ist das? | Stufen | Klasse | Skalenstufen |
| :--- | :--- | :--- | :--- | :--- |
| Bezeichnung (Beschriftung) | Bezeichnungen von Steuerelementen, Markierungen, Hilfstexte | small, medium, large | `.sf-label-small` … `.sf-label-large` | 1/4, 1/3, 1/2 (festgestellt, [Unterschrift unterscheidet sich vom Textverhalten](#wie-sich-beschriftungen-von-fließtext-unterscheiden)) |
| Körper (Haupttext) | Absätze | small, medium, large | `.sf-body-small` … `.sf-body-large` | 1/2, 1, 2 |
| Überschrift (Überschrift) | Textüberschriften | 1–6 | `.sf-h-1` … `.sf-h-6` und `h1`–`h6` | 6, 5, 3, 2, 1, 1 ([Größenstufen für Überschriften](#größenstufen-für-überschriften)) |
| Anzeige (Akzent) | Kurzer Text und Zahlen in großer Schrift | 1–6 | `.sf-display-1` … `.sf-display-6` | 12, 11, 10, 9, 8, 7 |

Die Bezeichnungen der Stufen im Text und der Haupttext werden mit Wörtern statt Zahlen angegeben, um Verwechslungen mit den Abschnittsnummern zu vermeiden. Die Abschnittsnummern werden umgekehrt angegeben: `h1` ist der größte und befindet sich auf der Stufe `6`.

## Größenstufen für Überschriften

In der Hierarchie der Überschriften ist eine niedrigere Ebene nie größer als die Ebene darüber. Die beiden obersten Ebenen sind deutlich größer, danach werden die Abstände zwischen den Stufen kleiner. `h5` und `h6` sind so groß wie Fließtext und unterscheiden sich nur durch den Schriftschnitt.

| Stufe | Stufe | Schriftgröße / Zeilenhöhe (Desktop) | Schriftgröße / Zeilenhöhe (Mobilgeräte) |
| :--- | :--- | ---: | ---: |
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

Die Zeilenhöhe von Überschriften stammt aus der Familie `title`. Auf schmalen Bildschirmen verwendet `h3` für die Schriftgröße Stufe 3 und für die Zeilenhöhe Stufe 4 ([Höhe der Zeile](#zeilenhöhe)) abgerufen. Die Abstände vor und nach den Headers hängen von der Ebene nicht ab: Sie werden von `--sf-heading--space-top` und `--sf-heading--space-bottom` ([Text ohne Klasse](/de/guide/size-and-type/default-text/)) festgelegt.

:::example {id="guide/fundamentals/heading-ladder" label="Überschriften h1–h6"}
:::

Die Überschriftenstufe wird nach der Dokumentstruktur, nicht nach der Größenangabe, gewählt. Falls eine andere Schriftgröße erforderlich ist, wird dies über die Klasse ([Überschriftgröße](/de/utilities/typography/title-size/)) geändert.

Der Beispiel zeigt drei Rollen in der Annotation:

```html
<h2 class="sf-h-2">Abschnittsüberschrift</h2>
<p class="sf-body-medium">Der Haupttext des Interfaces.</p>
<span class="sf-label-small">Servicesignatur</span>
```

Für die genaue Abstufung stehen die numerischen Klassen `.sf-text-1/4` bis `.sf-text-12` und die Hilfsklasse `text-N` bereit (siehe [Größenskala der Oberfläche: `0`, `1/4`, `1/3`, `1/2`, `1`…`8`](/de/guide/utilities/values/#ui-skala-mit-0-1-4-1-3-1-2-und-1-bis-8)). Jede Klasse legt die Schriftgröße und Zeilenhöhe einer Stufe fest.

## Skala der Schriftgrößen

Die Schriftgrößen der Textstufen `1/4` bis `12` passen sich dem Anzeigemodus an. Auf dem Desktop lässt sich die Skala nach der Schrittweite in drei Bereiche einteilen:

| Abschnitt | Stufen | Schritt | Beispiel (offiziell) |
| :--- | :--- | ---: | :--- |
| Klein | `1/4`–`1/2` | 2 px | 10, 12, 14 |
| Normal | `1`–`6` | 4 px | 16, 20 … 36 |
| Großes | `7`–`12` | 8 px | 40, 48 … 80 |

Auf Mobilgeräten sind die Schritte für normale und große Bereiche um die Hälfte kleiner, während die großen Schritte erheblich kleiner sind (Schritt `12`: 48 px gegenüber 80 px). Der kleine Bereich auf Mobilgeräten beträgt 10, 12, 12 px.

Die Referenz [Vertikale Größenwerte](/de/guide/size-and-type/vertical-sizing/) nennt für jede Stufe in beiden Modi die zugehörige Schriftgröße und Zeilenhöhe.

Die kleinste Textstufe ist `1/4`. Die Variablen `--sf-text--size-1/5`, `1/6` und `1/7` verlassen die Skala: Sie besitzen keine Zeilenhöhe und keine Textrolle; in dem neuen Code werden sie nicht geschrieben (Frist: in [Alte Variablennamen](/de/guide/connection/updating/#frühere-variablennamen)).

Der Literal 13 px Framework wird nicht verwendet. Die Stufe `b3` in der Skala der Primitive existiert, aber Textrollen darauf sind nicht vorhanden.

## Zeilenhöhe

Der Text enthält zwei Familien der Zeilenhöhe:

- **Fließtext**: `--sf-text--height-*`, etwa das 1,5-Fache der Schriftgröße;
- **für Überschriften** `--sf-title--height-*` — etwa 1,2 Zoll.

Das Ergebnis wird auf ein Vielfaches von 4 px **abgerundet**, ab 80 px auf ein Vielfaches von 8 px. Drei Zeilenhöhen für Überschriften bleiben unverändert: 18 px für kleine Überschriften (`--sf-title--height-1` auf dem Desktop, `--sf-title--height-2` auf dem Smartphone) und 26 px für `--sf-title--height-5` auf dem Smartphone. Beispiel für Stufe `6` auf dem Desktop bei 36 px Schriftgröße: Fließtext ergibt 36 × 1,5 = 54, abgerundet 52 px. Bei Überschriften ergeben 36 × 1,2 = 43,2 abgerundet 40 px. Ein langer Absatz braucht mehr Abstand zwischen den Zeilen. Derselbe Abstand würde eine zweizeilige Überschrift optisch auseinanderziehen.

Überschriften und betonierter Text nehmen die Höhe der Familie `title` auf, die Unterschrift und der Haupttext der Familie `text`. Die numerische Klasse `text-N` weist standardmäßig die Höhe des Haupttextes zu. Der Modifikator `.heading` wechselt diese auf die Höhe der Überschrift und ändert dabei die Schriftgröße nicht.

```html
<div class="text-6 heading">Große Schrift in zwei Zeilen</div>
```

Abgesehen von den Schritten liefern die Zeilenhöhenangaben relative Werte: `line-none` (1), `line-tight` (1,25), `line-snug` (1,375), `line-normal` (1,5), `line-relaxed` (1,625) und `line-loose` (2) ([Zeilenhöhe](/de/utilities/typography/line-height/)).

## Wie sich Beschriftungen von Fließtext unterscheiden

Bei der Unterschrift und dem Haupttext stimmen die Positionen überein, weshalb eine Auswahl aufgrund der Größe sinnlos ist. Unterschied im Verhalten:

|  | `body` | `label` |
| :--- | :--- | :--- |
| Wächst auf einem breiten Bildschirm | ja | nein |
| Hat den unteren Abstand des Absatzes | ja | nein |

Der Absatz wächst gemeinsam mit der Zeilenbreite und wird vom benachbarten Absatz abgetrennt. Die Unterschrift ist an ein Element gebunden, und die Größe dieses Elements ändert sich nicht an der Breite des Bildschirms. Deshalb sind alle drei Unterschriften in beiden Modi identisch: `small` – 10/12, `medium` – 12/16, `large` – 14/20. `.sf-body-small` ergibt auf einem engen Bildschirm 12/16 und auf einem breiten Bildschirm 14/20.

- Wenn ein Text benötigt wird, der sich gemeinsam mit dem Bildschirm vergrößert, nehmen Sie `body`, nicht `label`.

## Schriftfamilien und Schriftschnitte

Jede der drei Textrollen hat eine eigene Variable für die Schriftfamilie: `--sf-text--family`, `--sf-heading--family` und `--sf-display--family`. Standardmäßig verwenden alle drei **Inter Variable** mit derselben Liste von Ersatzschriften:

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

Die Schrift wird mit dem Framework bereitgestellt und wird nicht von externen Diensten geladen. Die Dateien sind je nach Schriftart (`unicode-range`) aufgeteilt, weshalb der Browser nur die benötigten herunterlädt: einer russischen Seite reichen Latein- und Kyrillizität.

Beim Laden von Inter erfolgt eine lokale Substitution mit `Inter Fallback` – Arial mit angepassten Metriken. Die Substitution umfasst zwei Schriftarten: normale (Arial, Gewichte 100–549) und fett (Arial Bold, Gewichte 550–1000). Dadurch bleibt fett geschriebener Text auch bei der Substitution fett. Inter wird mit `font-display: optional` aktiviert: bei einem ersten Start bleibt die Seite auf der Substitution und springt nicht bei späterer Schriftwechsel, sondern bei erneuten Aufrufen wird Inter direkt aus dem Cache geladen. Eine Reservierung der Höhe oder eine vorabige Schriftladung für das Projekt ist nicht erforderlich.

Die Zeichnungen werden durch Token mit Gewicht festgelegt:

| Token | Gewicht | Token | Gewicht |
| :--- | ---: | :--- | ---: |
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 |  |  |

Hilfsklassen und Basiselemente kennen auch die Kurznamen `--sf-font-weight-light` (300), `--sf-font-weight-regular` (400), `--sf-font-weight-medium` (500) und `--sf-font-weight-bold` (700). Fließtext verwendet standardmäßig 400, Überschriften 700 und hervorgehobener Text 300. Beschriftungen, Schaltflächen und Felder verwenden 400 oder 500, einzelne Elemente 600 oder 700 und große Überschriften mit `sf-display-*` den Wert 300. Die Projektschrift sollte die Stärken 300, 400, 500, 600 und 700 oder eine variable Gewichtsachse enthalten. Fehlende Schriftschnitte bildet der Browser aus dem nächstliegenden Schnitt nach, was das Schriftbild verändert. Die Systemschriftstapel `--sf-mono`, `--sf-sans` und `--sf-serif` stehen für Monospace-, serifenlose und Serifenschriften. Code verwendet `--sf-mono`.

Das bereitgestellte Inter umfasst Latein mit Erweiterungen, Kyrillische Buchstaben, den griechischen Alphabet und das Vietnamesisch. Arabische, hebräische und asiatische Schriftarten sind nicht enthalten; solche Texte werden vom Browser mit dem System-Schriftart aus der Familie angezeigt. Die Seite für diese Sprachen integriert einen eigenen Schriftart (siehe Beispiel unten).

Ein separates Familienkonto für Controls gibt es nicht: Felder, Schaltflächen, Listen und andere Komponenten, einschließlich Smart, lesen `--sf-text--family`. Änderungen dieser Variable wirken sich auf sie aus.

Der Projekt, der den Schriftzug ändert, überschreibt die Variablen der Schriftfamilie und des Schriftgestils. Rollen, Anpassung und Rhythmus werden dabei erhalten. Der Beispiel schaltet den Schriftzug des Projekts ein und macht ihn zum Standard für alle drei Schriftfamilien:

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

Was wichtig ist: Die Regeln für `@font-face` für Inter bleiben in `core.css`, aber der Browser lädt die Schriftdatei nur dann, wenn der Text der Seite sie verwendet. Wenn kein anderes Schriftfamilie Inter nennt, werden die Dateien nicht heruntergeladen.

Wenn Inter beibehalten werden soll und eine Schriftart hinzugefügt werden muss, die in Inter nicht enthalten ist, wird die Schriftart dieser Schriftart direkt nach Inter in die Kette eingefügt. Der Browser zieht aus jeder Schriftart nur die Zeichen, die in ihr enthalten sind; daher bleibt Latein- und Kyrillikurschrift in Inter, während arabischer Text mit der zweiten Schriftart dargestellt wird:

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

Welche Variablen werden im Text ohne Klassen ausgelesen und wie formuliert das Kernsystem Absätze, Aufzählungen und Überschriften ohne Klassen, wie in [„Standardtext“](/de/guide/size-and-type/default-text/) beschrieben?

## Zeilenlänge

Die Skala `--sf-measure-20`, `-28`, `-36`, `-44`, `-52`, `-64`, `-80` und `-96` gibt die Textbreite in Zeichen an. Ein Zeichen entspricht der halben Schriftgröße des Fließtexts (`--sf-measure--char`). Bei 16 px ergeben sich der Reihe nach 160, 224, 288, 352, 416, 512, 640 und 768 px. Im kompakten Modus, auf dem Smartphone und bei einer anderen Schriftgröße im Browser ändert sich die Breite mit dem Text. Die Anzahl der Zeichen pro Zeile bleibt dadurch gleich.

| Stufe | Verwendung |
| :--- | :--- |
| `--sf-measure-20` | Schmalstes Menü; kurzer Wert wie Datum, Zahl oder Code |
| `--sf-measure-28` | Durchschnittswert – Name, Telefonnummer |
| `--sf-measure-36` | das umfassendste Menü |
| `--sf-measure-44` | Popup-Liste, Leiste oder Form; Hinweis, Hilfe, Beschriftung; Leiste `1/2`; langes Wert — Pfad, E-Mail, Adresse |
| `--sf-measure-52` | eine breite Popup-Form, das Fenster der Frage, Bereich der Benachrichtigungen, Leiste `1` |
| `--sf-measure-64` | Leiste `2`, Begrüßung im Chat |
| `--sf-measure-80` | Formularfenster oder Lesespalte |
| `--sf-measure-96` | weites Fenster; breite Spalte zum Lesen |

Die Lesespalte wird durch die Werkzeuge `measure-narrow`, `measure` und `measure-wide` (52, 80 und 96 Zeichen, [Länge der Zeile](/de/utilities/typography/text-max-width/)), jede Stufe – `w-measure-*` und `max-w-measure-*` ([Breite](/de/utilities/sizes/width/)). Die Felder erhalten die Breite entsprechend dem Wert: `short` – 20 Zeichen, `medium` – 28, `long` – 44 (z. B. [Textfelder](/de/components/forms/inputs/#breite)).

## Links

Textliche Link-Elemente ohne Klasse werden durch die Rolle `--sf-link` hervorgehoben; bei Hervorhebung, Anklicken und nach dem Besuch werden die Rollen `--sf-link-hover`, `--sf-link-active`, `--sf-link-visited` verwendet (Farben: [Unterstützende Rollen](/de/guide/colour/colour-roles/#funktionsfarben)). Die Unterstrichung wird vom Text um `--sf-a3` nach außen verlängert. Der Framework entfernt nicht den Fokuskontur des Links: man kann ihn mit der Tastatur navigieren ([Fokus](/de/guide/size-and-type/focus/)).

## Variablennamen

Die Namen der Grundskalen im Text werden mit doppeltem Bindestrich geschrieben: `--sf-text--size-*`, `--sf-text--height-*`, `--sf-title--height-*`. Verwenden Sie diese Namen im Code.

## Siehe auch

- [Hilfsrollen ](/de/guide/colour/colour-roles/#funktionsfarben) – Farben von Links und Fokus.
- [Textfluss ](/de/guide/size-and-type/spacing/#textfluss) — Textfluss.
- [Interface-Skala: `0`, `1/4`, `1/3`, `1/2`, `1`…`8`](/de/guide/utilities/values/#ui-skala-mit-0-1-4-1-3-1-2-und-1-bis-8) — Werkzeuge `text-N`.
- [Standardtext](/de/guide/size-and-type/default-text/) – das Kernel legt den Text ohne Klassen fest.
- [Vertikale Größenwerte](/de/guide/size-and-type/vertical-sizing/): Schriftgröße und Zeilenhöhe je Stufe.
