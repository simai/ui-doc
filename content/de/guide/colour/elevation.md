---
title: "Oberflächen und Schatten"
description: "Welcher Schatten zu einer Ebene gehört: von der Seite über erhöhte Flächen und Einblendungen bis zum modalen Fenster."
---

# Oberflächen und Schatten

Schatten machen die Ebene eines Elements sichtbar. Es kann direkt auf der Seite liegen, erhöht sein, vorübergehend darüber eingeblendet werden oder die Bedienung der Seite blockieren, bis es geschlossen wird. Für diese vier Ebenen gibt es je einen Schatten und eine Oberfläche. Komponenten verwenden dieselben vier Schatten in allen Produkten und in beiden Farbschemata. Die Hintergründe und ihre Überlagerungen beschreibt das Kapitel [Hintergründe](/de/guide/colour/surfaces/).

## Vier Ebenen

| Platz | Schatten | Oberfläche | Wo |
| :--- | :--- | :--- | :--- |
| Auf der Seite | `--sf-shadow-flat` — keine Schatten, der Rand zeichnet die Linie `--sf-outline-variant` | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | Seite, Bereich, Karte im Ruhezustand |
| Erhöhte Fläche | `--sf-shadow-raised` | `--sf-surface-raised` | verlinkte Karte unter dem Mauszeiger, Seitenkopf beim Scrollen, Schieberegler, Markierung des ausgewählten Abschnitts |
| Einblendung | `--sf-shadow-overlay` | `--sf-surface-popup` | Auswahlliste, Menü, Kontextmenü, Popover, Hinweis, Kalender, Benachrichtigung |
| Fenster | `--sf-shadow-modal` | `--sf-surface-popup` | Dialog oder seitliches Bedienfeld; immer über der abgedunkelten Fläche |

Versatz und Weichzeichnungsradius der Schatten stammen aus der Größenskala:

| Schatten | Kurzer Kernschatten | Breiter Umgebungsschatten |
| :--- | :--- | :--- |
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

Je höher die Ebene liegt, desto größer ist der Versatz und desto weicher ist der Schatten. Das Auge kann vier Ebenen gut unterscheiden: aufliegende, erhöhte und eingeblendete Elemente sowie modale Fenster. Feinere Abstufungen sind kaum wahrnehmbar.

## Zwei Schattenfarben

Jeder Schatten besteht aus zwei Ebenen mit jeweils einer eigenen Schwarzstufe aus der [Transparenzskala](/de/guide/colour/transparency/):

| Farbe | Helles Farbschema | Dunkles Farbschema | Wirkung |
| :--- | :--- | :--- | :--- |
| `--sf-shadow-key-color` | Schwarz, 16 % | Schwarz, 28 % | Kurze dunkle Kante direkt unter dem Element |
| `--sf-shadow-ambient-color` | Schwarz, 8 % | Keiner | Breiter, weich auslaufender Schatten |

Im dunklen Farbschema entfällt der diffuse Umgebungsschatten. Auf einer fast schwarzen Seite wäre er kaum sichtbar. Stattdessen werden die Oberflächen mit jeder Ebene etwas heller, von der Karte über die erhöhte Fläche bis zum Pop-up. Verwenden Sie daher **Schatten und Oberfläche derselben Ebene**.

Farbige Hervorhebungen signalisieren Fokus oder Status. Deshalb bleiben die Schatten neutral. Den Fokus kennzeichnet ein [Fokusring](/de/utilities/outline/ring/), den Status zeigt die Farbe des Elements.

## Abdunklung

Solange ein modaler Dialog oder ein seitliches Bedienfeld geöffnet ist, lässt sich die darunterliegende Seite nicht bedienen. Die Abdunklung `--sf-scrim-color` macht das sichtbar. Sie entspricht in beiden Farbschemata Schwarz mit 64 % Deckkraft. Die Abdunklung trennt den Dialog bereits vom Seiteninhalt. Für den Dialog genügt deshalb der vorgesehene Schatten `--sf-shadow-modal`. 

## Komponenten nach Ebene

| Platz | Komponenten |
| :--- | :--- |
| Auf der Seite | Karte im Ruhezustand, Header der Webseite am Anfang der Seite, untere Menüleiste der Adminseite (mit einer Linie abgetrennt) |
| Erhöhte Fläche | Verlinkte oder als Schaltfläche verwendete Karten unter dem Zeiger, Kopfzeile beim Scrollen, Auswahlfläche eines segmentierten Schalters, Seitennavigation, Einfügeschaltfläche in einer sortierbaren Liste, Pfeile und Punkte eines Sliders, Griffe eines Bereichsreglers und Akzentsymbole |
| Einblendung | Tipp, Dropdown, Dropdown-Liste, Untermenü, Kontextmenü, Landwahl, Kalender, Benachrichtigung, Inhaltsverzeichnis, Hinweiszeichen, Profilwahl, Suchfunktion, Suchfeld, Navigation über die Leiste, Editor-Elemente über der Seite, Wert des Schiebereichs für einen Bereich |
| Fenster | Dialog (`sf-modal`), Seitliches Bedienfeld (`sf-drawer`), Header-Panels für Mobilgeräte, seitliches Bedienfeld des Layout-Editors |

## Anwendung

Die Tools weisen den Hintergrund eines Bereichs mit einer Klasse ein: [`shadow-flat`, `shadow-raised`, `shadow-overlay`, `shadow-modal`](/de/utilities/shadows/element-shadow/) und die gleichen Namen für [der fallende Schatten](/de/utilities/shadows/drop-shadow/). Der Hintergrund des Bereichs weist die Klassen [`bg-surface-card`, `bg-surface-popup`, `bg-surface-popup-nested`](/de/utilities/background/background-color/) — inklusive des verschwommenen Textes darauf; schreiben Sie diesen neben dem Schatten: `bg-surface-popup shadow-overlay`. Die alten Klassen [`elevation-N`](/de/utilities/shadows/elevation/) gelten bis zum 01.01.2027.

In Ihren Styles nehmen Sie Schatten und Oberfläche eines Ortes gemeinsam auf:

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

Regeln:

- Jede Komponente verwendet eine der vier Schattenvorgaben ohne eigene Farbwerte oder Versätze: weder `rgb()`, noch `color-mix`, noch ihre Verschiebungen;
- Karte im Fluss der Seite befindet sich auf der Seite: Rand – Linie `--sf-outline-variant`, Schatten erscheint nur bei der Karte-Link unter dem Cursor;
- Fenster und seitliche Bedienfelder öffnen sich stets über der Abdunklung.

## Anpassung im Farbschema

Das Thema ändert die Schattierung mit zwei Farben pro Thema-Klasse ohne die Komponenten zu beeinflussen. Zum Beispiel die Schattierung in der hellen Thema-variante sanfter gestalten:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

Sie können den Schatten einer Ebene vollständig überschreiben. Die Änderung gilt dann für alle Komponenten auf dieser Ebene:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## Siehe auch

- [Hintergründe](/de/guide/colour/surfaces/) – fünf Positionen, Schichten darüber, ausgewählt und Status;
- [Oberflächen und ihr Inhalt ](/de/guide/colour/colour-roles/#oberflächen-und-ihre-inhalte) – Rollen der Oberfläche;
- [Kontrast neutraler Rollen](/de/guide/colour/contrast/#kontrast-neutraler-farbrollen) – Kontrast eines verminderten Textes auf aufgerichteten Oberflächen;
- [Höhe über die Seite ](/de/guide/size-and-type/borders-and-radii/#ebenen-über-der-seite) – welche Ebene zu welchem Element passt;
- [Schatten des Elements](/de/utilities/shadows/element-shadow/) und [Hintergrundfarbe](/de/utilities/background/background-color/) — Werkzeuge im Katalog; alte Klassen — [Höhe](/de/utilities/shadows/elevation/);
- [Eigenes Farbschema für das Projekt](/de/guide/colour/themes/#ein-eigenes-farbschema-für-das-projekt) – Schatten im eigenen Farbschema anpassen.
