---
title: "Hintergründe"
description: "Hintergründe für Seiten, Bereiche, Karten, Einblendungen und Tooltips auswählen und Zustände mit halbtransparenten Farben kenntlich machen."
---

# Hintergründe

Die Hintergrundrolle richtet sich nach dem Einsatzort eines Elements, etwa auf einer Seite, in einem Seitenbereich, in einer Karte oder in einer Einblendung. Dieselbe Rolle stellt in hellen, dunklen und individuell eingefärbten Farbschemata den passenden Hintergrund bereit. Darüberliegende Flächen, etwa für ein Bedienelement, seinen Hover-Zustand, deaktivierte Elemente oder die Abdunklung hinter einem Dialog, sind halbtransparent und passen sich ihrem Hintergrund an.

Daher gelten zwei Regeln:

- **Ort – kontinuieriger Hintergrund**, eine der fünf Rollen;
- **auf der Stelle – halbdurchsichtiger Schicht**, Stufe aus der [Skalierung der Durchsichtigkeit](/de/guide/colour/transparency/).

Die Komponenten des Frameworks nehmen den Hintergrund nur von diesen Rollen auf. Ihrem Projektkomponente genügt es, den Ort zu nennen – der Hintergrund, der Text und die Schatten kommen dann mit ihm.

## Fünf Arten von Oberflächen

| Fläche | Rolle | CSS-Klasse | Einsatz | Schatten |
| :--- | :--- | :--- | :--- | :--- |
| Seite | `--sf-surface-page` | `bg-surface-page` | Hauptinhalt, Arbeitsbereich, Spalte eines seitlichen Bedienfelds | Keiner |
| Bereich | `--sf-surface-area` | `bg-surface-area` | Seitenspalte, Liste neben dem Arbeitsbereich, Navigationsleiste, Fußbereich | Keiner. Eine Linie markiert die Kante. |
| Karte | `--sf-surface-card` | `bg-surface-card` | Karte, Kachel oder Bedienfeld im Seitenfluss | Eine Linie markiert die Kante. Unter dem Mauszeiger gilt `--sf-shadow-raised`. |
| Einblendung | `--sf-surface-popup` | `bg-surface-popup` | Menü, Dropdown-Liste, Popover, Kalender, Benachrichtigung, Fenster, Overlay | `--sf-shadow-overlay`, beim Fenster – `--sf-shadow-modal` |
| Umgekehrt | `--sf-surface-inverse` | `bg-surface-inverse` | kurzer Hinweis, dunkle Leiste auf einer hellen Seite | nein |

Text an der Stelle – `--sf-on-surface`, gedämpft – `--sf-on-surface-variant`; an der umgekehrten Stelle – `--sf-on-surface-inverse`.

Zu den Hauptelementen gehören zwei Zusatzvarianten. **Hochgezogenes** `--sf-surface-raised` – Karte unter dem Cursor, Markierung des ausgewählten Abschnitts, Schieberegler. **Verkettetes Popup** `--sf-surface-popup-nested` – Untermenü, das aus dem Menü aufgeklappt wird. Beide Variante sind für dunkle Themen notwendig: Dort ist jedes Element ein Stufe heller als die Seite, während bei hellen Themen sie mit der Seite übereinstimmen und durch Schatten und Rand abgegrenzt werden.

Der Beispiel zeigt alle fünf Bereiche in beiden Themen gleichzeitig: den Bereich mit der Liste der Abschnitte, die Seite mit der Karte, das Menü und die Hinweise.

:::example {id="guide/colour/surfaces-places" label="Fünf Arten von Oberflächen"}
:::

Auf einer hellen Hintergrundseite ist das Kartenfeld und das Popup ein einheitlicher weißer Farbton; sie unterscheiden sich durch den Rand `--sf-outline-variant` und die Schatten. Bei einer dunklen Hintergrundseite ist der Schatten kaum sichtbar, und der Hintergrund wird an der Stelle angezeigt – je höher, desto heller. Daher nimmt alles, das über der Seite liegt, **den Hintergrund und den Schatten seines eigenen Platzes** ([Oberfläche und Schatten](/de/guide/colour/elevation/)).

### Was Sie vermeiden sollten

- Das Stufen-Element der Farbpalette (`--sf-surface-2` … `--sf-surface-5`, `--sf-neutral-95`) nicht färben: die Stufe weiß nicht, wo sie steht, und wird in einem anderen Thema nicht an der richtigen Stelle auftauchen.
- Die Karte nicht in eine Karte mit neuem Hintergrund zu legen. Der eingebetteten Karte reicht der Rand `--sf-outline-variant` ohne ihren Hintergrund.
- Keine Hinweise aus einem Popup-Ort anzeigen. Eine kurzer Hinweise ist ein Gegenteil-Ort; falls darin Buttons und Links enthalten sind, handelt es sich bereits um ein Popover.

## Halbtransparente Farben über einer Oberfläche

Die Schicht oberhalb des Platzhalters lässt den Hintergrund darunter durch, weshalb eine Rolle korrekt auf der Seite, auf der Karte und im Dropdown-Menü ist.

| Schicht | Schritte | Rollen | Was ist das? |
| :--- | :--- | :--- | :--- |
| Hintergrund des Bedienelements | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | belegt Feld, tonalische Schaltfläche ohne Akzent, Tag |
| Schicht des Zustands | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | Ausrichtung, markiert im Satz, Klick auf Element ohne Füllung: Menüpunkt, Tabellezeile |
| Ausgeschaltet | 12, Text 80 / 48 | `--sf-surface-disabled`, `--sf-on-surface-disabled` | Füllung und Text des deaktivierten Kontrols |
| Dannigung | 64 | `--sf-scrim-color` | Seite hinter einem Dialog oder seitlichen Bedienfeld |
| Glaseffekt über einem Foto | 48 / 64 / 80 | `--sf-surface-media`, `-hover`, `-active`; Klasse `sf-surface-media` | Unterschrift und Buttons über dem Foto und dem Video |

Die Grundlage und der Zustandsschicht werden zusammengefasst: Ein Menüpunkt mit Grundlage unter dem Cursor ist die Grundlage und der Hervorhebungs-Schicht darüber. Der gedämpfte Text auf der Grundlage oder auf der Schicht wird mit `--sf-on-surface-container-variant` bearbeitet: Ein normaler `--sf-on-surface-variant` auf einer dunklen Karte unter der Schicht wird unter 4,5 : 1 ([Kontrast](/de/guide/colour/contrast/)).

:::example {id="guide/colour/surfaces-layers" label="Drei Orte"}
:::

Die Schritte sind an allen Orten und in beiden Themen gleich; nur der Farbton ändert sich – grau in der hellen, fast weiß in der dunklen Thematik. Deshalb erscheinen die Reihen auf der Seite, auf der Karte und im Menü gleichmäßig ruhig.

### Abdunklung und Glaseffekt

Ein modaler Dialog oder ein seitliches Bedienfeld sperrt die darunterliegende Seite. Die **Abdunklung** `--sf-scrim-color` verwendet in beiden Farbschemata Schwarz mit 64 % Deckkraft. Die zugehörige CSS-Klasse heißt `bg-scrim`. Der Dialog darüber erhält die Pop-up-Oberfläche und den Schatten `--sf-shadow-modal`.

Beschriftungen und Schaltflächen über einem Foto liegen auf einer **Glasfläche**. Die Klasse `sf-surface-media` kombiniert Schwarz mit 48 % Deckkraft, einen Unschärfeeffekt, weißen Text und eigene Zustandsebenen. Da das Foto bei einem Wechsel des Farbschemas gleich bleibt, sieht auch die Glasfläche in beiden Schemata gleich aus.

:::example {id="guide/colour/surfaces-scrim-glass" label="Abdunklung und Glaseffekt"}
:::

Dialoge, seitliche Bedienfelder, das Menü der mobilen Kopfzeile und das Suchfenster verwenden dieselbe Abdunklung. Der dezente Schleier `--sf-surface-veil` mit 8 % Deckkraft eignet sich dafür nicht.

## Ausgewählter und aktueller Eintrag

Das ausgewählte und aktuelle Element wird in allen Bereichen mit der gleichen Markierung dargestellt: **`--sf-primary-container`**, Text – `--sf-on-primary-container`. So wird der aktuelle Abschnitt in der Liste, der aktuelle Menüpunkt, die Registerkarte („Tab“), der ausgewählte Chip, der ausgewählte Kalendertag hervorgehoben. Die Markierung folgt dem Farbthema und ist auf der Seite, im Bereich, auf der Karte sowie im Popup-Element (erster Beispiel auf dieser Seite) sichtbar.

Schicht `--sf-surface-state-select` (8 %) ist hier zu leise: Sie markiert das Element, das der Benutzer selbst markiert hat – die Zeile mit dem Häkchen, die per Drag-and-Drop verschoben wird. In der dunklen Thematik ist der Farbunterschied des ausgewählten Elements gegenüber dem Hover-Status schwächer als in der hellen Thematik, weshalb der aktuelle Navigationspunkt zusätzlich zu der Farbe einen zweiten Hinweis erhält – eine fettgedruckte Beschriftung, eine Linie oder ein Häkchen.

## Status und Farben

Sieben farbige Rollen – `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, `error` – sind aufgebaut ähnlich:

| Kraft | Hintergrund | Text | Grenze | Zustände |
| :--- | :--- | :--- | :--- | :--- |
| Weiche | `--sf-{Rolle}-container` (+ `-hover`, `-active`) | `--sf-on-{Rolle}-container` | `--sf-{Rolle}-outline` | `--sf-{Rolle}-state-hover`, `-select`, `-active` |
| Stark | `--sf-{Rolle}` (+ `-hover`, `-active`) | `--sf-on-{Rolle}` | — | — |

Ein weicher farbiger Hintergrund ist ebenfalls ein Ort. Die Kontrollen darauf nehmen die Farben dieses Ortes auf, nicht neutrale Rollen: Grenze – `--sf-{Rolle}-outline`, Text – `--sf-on-{Rolle}-container`, Mauszeiger – `--sf-{Rolle}-state-hover`. Eine graue neutrale Grenze auf einer farbigen Platte verliert den Kontrast, eine farbige hält ihn.

:::example {id="guide/colour/surfaces-colour" label="Status und Farben"}
:::

## Hintergrund einer Aussparung

Einige Details zeichnen einen „Ausstechen“ in der Farbe des jeweiligen Standorts, an dem sich der Punkt befindet: das Ring um den Badge und den Punkt „im Netz“, der Spalt zwischen den Avataren in einer Gruppe, der Abstand am Schalter des Laufers, der Hintergrund des Tabellenrahmens. Sie lesen **`--sf-surface-place`** – den Hintergrund des aktuellen Standorts. Standardmäßig ist dies die Seite; die Orttools `bg-surface-page`, `bg-surface-area`, `bg-surface-card`, `bg-surface-popup`, `bg-surface-popup-nested` und die farbigen `bg-{Rolle}`, `bg-{Rolle}-container` deklarieren ihren Standort selbst, wie die Framework-Elemente.

Beispiel zeichnet die Ausschnitte selbst: drei Kreise mit Überschneidung, jeder mit einer Umrandung `3px solid var(--sf-surface-place)`. An beliebiger Stelle stimmt die Umrandung mit dem Hintergrund überein und wird als Ausschnitt gelesen, nicht als weißes Ring.

:::example {id="guide/colour/surfaces-place-cutout" label="Der Ausschnitt wiederholt den Hintergrund des Ortes"}
:::

Ihr Komponente, das einen Hintergrund nicht als Hilfsprogramm bereitstellt, deklariert den Platz selbst:

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## Hintergründe in Komponenten

Die Komponente wählt ihren Hintergrund nach derselben Regel wie die Seite: Die Oberfläche selbst ist deckend, darüberliegende Flächen sind halbtransparent. Dasselbe Feld, Tag oder dieselbe Schaltfläche passt sich so ohne zusätzliche Konfiguration an die Seite, den Seitenbereich, die Karte oder das eingeblendete Fenster an.

| Was | Hintergrund | Warum so? |
| :--- | :--- | :--- |
| Feld mit Rahmen, Liste-Auswahlfeld, Mehrzeiliges Feld | ohne Hintergrund | Das Rahmen hält die Form, der Hintergrund – vom Ort an |
| Feld mit Ausfüllung | Hintergrund `--sf-surface-container`, beim Überfahren mit dem Zeiger `--sf-surface-container-hover` | hell durchsichtig, passt an jeden Ort an |
| Spur eines segmentierten Steuerelements, Fortschrittsleiste oder Ladeplatzhalter | Hintergrundfläche | dasselbe |
| Segmentläufer | Im hellen Farbschema eine erhöhte Fläche mit Schatten; im dunklen Farbschema `--sf-surface-container-active` über der Spur | Der Läufer ist immer heller als die Spur. |
| Tag, tonale Taste, Badge | Hintergrundfläche; bei einer Statusanzeige ein dezenter Hintergrund in der Statusfarbe | — |
| Die ausgewählte Registerkarte, der angeklickte Button, der ausgewählte Eintrag in der Liste | `--sf-primary-container` | eine Rolle für die ausgewählte |
| Aktueller Eintrag im Navigationsmenü | Kräftigere Fläche mit `--sf-primary-container-active` und halbfetter Beschriftung | Unterscheidet sich vom Hintergrund und vom Zustand unter dem Mauszeiger |
| Menü- oder Listeneintrag unter dem Mauszeiger | Ebene `--sf-surface-state-select` | Auf jeder Fläche sichtbar und dezenter als die Auswahl |
| Tabellenzeile mit Streifenmuster oder unter dem Mauszeiger | Ebene `--sf-surface-state-hover`, bei gesetztem Kontrollkästchen `--sf-surface-state-select` | — |
| Fläche eines Kontrollkästchens, Schalters oder Optionsfeldes | Farbe des Ortes `--sf-surface-place` | »Ausschnitt« stimmt mit dem Hintergrund überein |
| Code, Akkordeon, neutrale Meldung oder Hintergrundfläche innerhalb einer Karte | Hintergrundfläche | eine Rolle für die Platte innerhalb |
| Karte | Kartenhintergrund. Innerhalb einer Karte oder eines Dialogs genügt die Kontur `--sf-outline-variant`. | Verschachtelte Karten erhalten keinen zusätzlichen Hintergrund. |
| Geöffnete Auswahlliste, Menü, Popover, Benachrichtigung oder Fenster | Pop-up-Fläche `--sf-surface-popup` | — |
| Liste oder Menü, das aus einem Fenster oder Menü geöffnet wird | verschachtelte Pop-up-Fläche `--sf-surface-popup-nested` | Im dunklen Farbschema heller als die übergeordnete Oberfläche |
| Kurzer Hinweis | das inverse Element `--sf-surface-inverse` | — |
| Nicht erreichbar | `--sf-surface-disabled` | — |

### Hintergrund innerhalb einer Karte

Block „Gesamt“, Gruppe verbundener Felder, Bedingungen – es handelt sich nicht um eine neue Karte, sondern um eine Plakette innerhalb: Unterlage `--sf-surface-container` mit abgerundeten Kanten `--sf-radius--ui`. Die Unterlage hat einen neutralen Farbton bei 8 %, an der Stelle ist sie in beiden Farbthemen ein wenig dunkler. Die Felder auf der Unterlage haben eine Rahmenlinie: das Feld mit Füllung auf der Unterlage ist kaum sichtbar. Ein einheitlicher Farbton für die Unterlage wird nicht verwendet: in der seitlichen Zone verschwindet er, auf der dunklen Karte wird er durch eine Vertiefung aufgenommen.

### Auf farbigem Hintergrund

Ein weicher farbiger Hintergrund (`bg-primary-container` und andere weiche Rollen) berechnet den Hintergrund und Schichten in seinen Farbton: das ausgefüllte Feld, der Tag, die Segmentpfade darauf – in demselben Farbton wie der Ort, jedoch dichter. Ein starker farbiger Hintergrund (Header des Hauptfarbtons, `bg-primary`) berechnet auch neutrale Rollen und Akzente: das ausgefüllte Schaltfeld, der markierte Punkt und der eingeschaltete Schalter darauf nehmen die Textfarbe des Ortes – eine weiße Schaltfläche auf einem blauen Header. Festgelegte Felder innerhalb eines farbigen Ortes – Karte, Menü, Benachrichtigung – geben den normalen Text der Thematik zurück.

### Anzeigedichte

Die kompakte Anzeigedichte ändert die Abmessungen. Die Hintergrundfarben bleiben bei allen Komponenten dieselben.

## Den passenden Hintergrund wählen

1. **Handelt es sich um den Hauptinhalt?** Verwenden Sie die Seitenfläche `--sf-surface-page`.
2. **Liegt die Spalte neben dem Hauptinhalt**, etwa eine Liste, eine Navigation oder eine kompakte Navigationsleiste? Verwenden Sie `--sf-surface-area`. Die Linie `--sf-outline-variant` trennt sie von der Seite.
3. **Ist dies ein separater Abschnitt im Seitenfluss?** – Karte `--sf-surface-card` mit Rand `--sf-outline-variant`; Schatten – nur bei der Karten-Link-Element unter dem Mauszeiger.
4. **Öffnet sich das Element vorübergehend über der Seite?** Verwenden Sie `--sf-surface-popup` mit dem Schatten `--sf-shadow-overlay`. Bei einem modalen Fenster oder seitlichen Bedienfeld kommen stattdessen der Schatten `--sf-shadow-modal` und die Abdunklung `--sf-scrim-color` zum Einsatz.
5. **Ist der Inhalt ein kurzer Tooltip?** Verwenden Sie die inverse Oberfläche `--sf-surface-inverse`.
6. **Handelt es sich um ein Bedienelement oder eine Reaktion auf den Zeiger?** Verwenden Sie unabhängig von der Oberfläche eine halbtransparente Ebene: die Hintergrund-, Zustands- oder Deaktivierungsfarbe.
7. **Ist der Eintrag ausgewählt oder aktuell?** Verwenden Sie `--sf-primary-container`.
8. **Zeigt die Meldung einen Status an?** Verwenden Sie die dezente Hintergrundrolle `--sf-{Rolle}-container` und für die darauf liegenden Bedienelemente die zugehörige Statusfarbe.

Passt keine der Rollen, sollte das Framework um eine geeignete Oberflächenrolle ergänzt werden. Wählen Sie dafür keinen beliebigen Farbton im Projekt.

## Namen

Die Namen der Hintergrundrollen folgen dem Muster **Rolle – Variante – Zustand**. Jeder Bestandteil benennt eine Aufgabe statt einer numerischen Stufe:

| Teil | Beispiele |
| :--- | :--- |
| Rolle des Ortes | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| Variante | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| Zustand | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| Grenze im Ton der Rolle | `--sf-primary-outline`, `--sf-error-outline` |

Alte Namen – Stufen- und Ebennummern (`surface-0`, Höhenklassen), Endungen `-transparent-*`, `outline-{Rolle}`, `disable` gelten als Synonyme der neuen bis zum 01.01.2027; `elevation-N` wird durch ein Paar von Platzklassen ersetzt, siehe [Projekt aktualisieren](/de/guide/connection/updating/#neue-namen-für-schatten). Die vollständige Übersicht der Zuordnung wurde aus dem Änderungsprotokoll erstellt: [Alte Variablennamen](/de/guide/connection/updating/#frühere-variablennamen).

## Siehe auch

- [Oberfläche und Schatten](/de/guide/colour/elevation/) – der Schatten jedes Ortes und die Dunkelheit;
- [Transparenz](/de/guide/colour/transparency/) – Skala der Stufen und drei Familien;
- [Farbrollen](/de/guide/colour/colour-roles/) — alle Farbrollen und ihre Funktion;
- [Kontrast ](/de/guide/colour/contrast/) – Schwellwerte und Maßgaben für verschwommene Texte;
- [Hintergrundfarbe ](/de/utilities/background/background-color/) – Werkzeuge `bg-*` im Katalog.
