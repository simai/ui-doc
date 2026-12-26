---
title: "Touchscreens"
description: "Wie SIMAI Framework zwischen schmalem Layout und Touch-Eingabe unterscheidet, welche Gesten es unterstützt und warum Berührungsziele mindestens 44 px groß sein sollen."
---

# Touchscreens

Auf Smartphones und Tablets löst der Interface zwei unterschiedliche Aufgaben: das Darstellen von Inhalten in engen Bereichen und die Bedienung mit dem Finger anstelle der Maus. Der Framework verwendet zwei separate Begriffe und einheitliche Gestenregeln, damit Komponenten den Bildschirm nicht jeweils auf eigene Weise messen und sich gleich verhalten.

## Layout und Eingabegerät unterscheiden

- **Layout** bezeichnet den Platz, den die Komponente zur Verfügung hat. `phone` gilt unterhalb von 600 px Breite des nächsten Größencontainers (eines übergeordneten Elements mit `container-type`). Ohne einen solchen Container gilt die Seitenbreite. `desktop` gilt ab 600 px. Das Layout bestimmt, **was** die Komponente anzeigt.
- **Zeiger** – Art der Eingabe. `coarse` – der Seite ist ein berührsensitiver Zeiger vorhanden und es gibt kein genaues (Maus oder Touchpad), sonst `fine`. Der Zeiger bestimmt, welche Gesten funktionieren und ersetzt die Maus-Positionierung.

Ein Wort ersetzt niemals ein anderes. Ein Tablet mit Tastatur ist ein grober Hinweis in der Ausrichtung `desktop`; ein enes Fenster auf dem Computer ist ein präziser Hinweis in der Ausrichtung `phone`. Beide Wörter bilden das Kern: [`SF.device`](/de/guide/functions/screen/device/); der Komponente wird keine Kopie dieser Maßstäbe erstellt.

## Einträge für Mobilgeräte oder Desktop

Jeder Punkt – Einstellung, Menüpunkt, Registerkarte, Spalte – kann mit `devices: ["phone"]` oder `devices: ["desktop"]` markiert werden. In einer anderen Ansicht ist dieser Punkt **versteckt**, nicht deaktiviert, und sein Wert wird erhalten. Ein deaktivierter Punkt mit Grund – weil er in dieser Ansicht funktioniert, ist aber derzeit nicht verfügbar.

Der Komponente markiert automatisch ihre Einträge, die an die Layout-Verknüpfung gebunden sind (z. B. Einstellungen, die nur für Tabellen verfügbar sind), wobei die Seite des Autors stärker ist: Der Komponente wird eine Markierung nur für Einträge ohne `devices` gesetzt. Die Markierungen werden derzeit gelesen [Einstellungen](/de/smart/navigation/settings/#mobilgeräte-und-desktop) (`sf-settings`); Kontextmenü-, Tabellen- und Listeaktionselemente werden in allen Layouts angezeigt.

Die Lautsprecher für Computer und Telefon werden **mit einem einzigen Liste** definiert: Der Kontrollkästchen für den Lautsprecher steht für den Computer, ein Schalter „Auf Telefon“ bei jedem Lautsprecher sowie ein gemeinsamer Reihenfolge. Es gibt keine separaten Registerkarten „Computer“ und „Telefon“.

## Gesten

Gest – nur der kurze Weg. Jedes Gest hat eine sichtbare Taste, die das gleiche mit einem Klick erledigt:

| Geste | Sichtbare Ersetzung |
| :--- | :--- |
| Überlagerung zwischen Abschnitten | Registerablage-Registerkarte |
| Abfallen der Schiebetür nach unten | «×» und die Knopf auf der Steuerung der Rollladenabdeckung |
| Langes Drücken | «Wählen» und «⋯» |
| Ziehen und Ablegen | „Verschieben nach…“ |
| Fingerauszählung | «+» und «−» |

Die Satzgesten sind begrenzt:

- Drücken;
- Langes Drücken — 500 ms, wie ein langes Drücken auf eine Hinweise;
- Horizontale Ausrichtung – nur zwischen Seiten derselben Ebene: Eintragsabschnitte, Spalten der Tafel, Galerie;
- Das Einziehen der Rolle oder des Deckels schließt die Blende, das Einziehen an der Kante öffnet die seitliche Leiste für den gesamten Bildschirm.

Die Scrollung der Zeile in Listen erfolgt nicht, die Scrollung an der Seite des Bildschirms erfolgt ebenfalls nicht (es handelt sich um die Tastenkombination „Zurück“ des Systems), das Zusammenlegen der Finger erfolgt nur bei Bildern und Karten.

## Langes Drücken

Auf der Oberfläche mit der Auswahl mehrerer Elemente führt ein langes Drücken den Auswahlmodus ein und wählt das Element aus: Im Auswahlmodus wechselt ein Drücken den Zustand, die Kontrollkästchen sind bei allen Elementen sichtbar, die Aktionsoberfläche zeigt die Anzahl und Aktionen an, „×“ und `Escape` verlassen den Modus. Ein Einstieg in den Auswahlmodus ohne Handbewegung ist über eine sichtbare Schaltfläche „Auswählen“ möglich. Auf der Oberfläche ohne Auswahl öffnet ein langes Drücken das Menü „⋯“ des Elements.

Solange der Finger den Element hält, erscheint das Browser-Menü beim langen Drücken nicht; es erscheint bei Eingabefeldern. Der Druck wird vom Kern gezählt: [`SF.longPress`](/de/guide/functions/screen/long-press/). Der durch das langsame Drücken aktivierte Modus wird dem Bildschirmdiktator mitgeteilt („N gewählt“); eine kurze Vibration, die von der Plattform bereitgestellt wird, kann optional erfolgen.

## Bedienung ohne Hover

Das, das bei der Maus beim Hinzufügen erscheint (Flag, Mauszeiger, „⋯“), ist auf dem groben Zeiger immer sichtbar oder erscheint im Auswahlmodus. Die Stellen für die unsichtbare Taste hinterlassen keine Lücke: ein leerer Abstand ist nicht vorhanden.

## Konflikte zwischen Gesten

- Das Scrollen beginnt nicht auf einer Schaltfläche, Feld, Schieberegler oder in der Bereich, der entlang derselben Richtung gesteuert wird. Solche Bereiche behalten die Scrollfunktion für sich und übergeben sie nicht der Seite am Rand (`overscroll-behavior: contain`).
- Innerhalb dessen, was sich ähneln lässt, gibt es kein anderes Ähneln entlang derselben Achse.
- Die vertikale Scrollung der Seite ist stärker als das horizontale Verschieben, solange die Bewegung nicht offensichtlich horizontal geworden ist.
- Bei `prefers-reduced-motion: reduce` erfolgen sowohl Seitenwechsel als auch das Einrasten des Bedienfelds ohne Animation. Die Gesten selbst bleiben gleich.

## Berührungsziel: 44 px

Bei dem groben Zeiger beträgt der Bereich des Klicks pro Ziel mindestens 44 × 44 px (`--sf-hit--touch`). Der gezeichnete Größe bleibt auf der [Skalierung der Größen](/de/guide/size-and-type/size-ladder/), wächst jedoch der Klickbereich. Bei dem genauen Zeiger ändert sich die Geometrie nicht.

- **Zeilen, die einander direkt untereinander angeordnet sind**, – Zeilen der Einstellungsleiste, Menüzeilen, Listenzeilen, Registerkarten beliebiger Größe und Form – werden selbst eine Höhe von mindestens 44 px haben. Zwischen den Zeilen gibt es keinen Abstand: Der Bereich von 44 px über einer Zeile und 28 px unten würde sich auf die benachbarte Zeile überlagern, und der Klick würde dieser Zeile zugeordnet werden. Der Text, die Abstände und die Linie unter der Registerkarte bleiben vom Größe der Komponente abhängig.
- **Einzelne Steuerelemente** – Flag, Schalter und Radioknopf ohne Text, Symbolknopf – behält die gezeichnete Größe, während die unsichtbare Umgebung des Elements sich auf 44 px pro Achse verlängert, falls das Element kleiner ist. Diese Umgebung liegt unter den Nachbarn: Die eigenen Rahmen und der Text der Nachbarn bleiben an ihren Zielen, während die Umgebung lediglich den freien Raum um das Element einnimmt.
- **Zwei separate Elemente, deren Zentren sich auf etwa 44 px nähern**, – Fehler im Abstand, nicht im Bereich: Sie müssen auseinandergezogen werden.
- **Ohne eigene Zone:** Element mit Text (ihre Funktion ist die ganze Zeile), Schaltflächen innerhalb der Registerkarte und der Einstellungszeile (Zeile wächst), Löschen-Schaltfläche für den Tag (eigene Zone 24 px), Schaltflächen in der Überschriftenzeile der Seitenleiste (eigene Zone 44 px).

Die Regel ist im Kernel definiert und wird in die Komponenten-Stile eingebunden; ein eigenes Skript dafür ist nicht erforderlich.

## Werte

| Was | Wo | Wert |
| :--- | :--- | :--- |
| Auslegungsgrenze `phone` | `SF.device.PHONE_BELOW` | 600 px |
| Langes Drücken | `SF.longPress.ms` | 500 ms |
| Bereich des Drucks mit dem groben Zeiger | `--sf-hit--touch` (`--sf-d1`) | 44 px |

Die Werte sind auf dem Computer, in der kompakten Zone und auf dem Smartphone identisch.

## Hinweise zur Verwendung

- Die Grenze von 600 px stimmt mit der Breite überein, ab der die Ansichten des Sets `view` (Tafel, Kalender, Karten) wechseln. Dies ist keine Stufe der Breiten-Skala `sm`…`xxl`.
- Regel 44 px gilt für die oben aufgeführten Teile. Zeilen, die durch ihre Kräfte Mengen erzeugen (Tabellen `view`, Listen Pro), folgen dieser Regel, sobald sie aus diesen Teilen zusammengesetzt wurden.
- Wenn dem Eltern eines separaten Elements keine eigene Rahmen (`display: contents`) zugeordnet ist, wird der Klickbereich unter die nächstliegende Rahmen oberhalb platziert, und das Ziel bleibt der gezeichnete Element.

## Siehe auch

- [Gerät: Tastaturlayout und Zeiger](/de/guide/functions/screen/device/) — `SF.device` im Skript.
- [Längeres Drücken ](/de/guide/functions/screen/long-press/) – `SF.longPress`.
- [Anpassbare Größen](/de/guide/size-and-type/adaptive-sizing/) – Werte für Mobil- und Desktop-Modus.
- [Focus](/de/guide/size-and-type/focus/) – Fokusring mit Tastatur.
