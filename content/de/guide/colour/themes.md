---
title: "Farbschemata"
description: "Das Farbschema bestimmt, welche Werte die Farbrollen annehmen."
---

# Farbschemata

Ein Farbschema ändert die Werte der Farbrollen. Das Markup bleibt gleich. Hier erfahren Sie, wie das helle und dunkle Farbschema funktionieren, wie Sie eines auswählen, eigene Farbschemata erstellen und das Ergebnis prüfen.

## Farbschemata

Das Farbschema legt die Werte der Farbrollen fest. Das Framework liefert ein helles und ein dunkles Farbschema mit. Beide verwenden dasselbe Markup. Der Framework-Kern wählt das passende Farbschema automatisch aus.

### Aufbau eines Farbschemas

Die Klassen `.theme-light` und `.theme-dark` wählen das Farbschema. Die Klasse selbst setzt nur `color-scheme`:

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

Alle Rollen werden **einmal** deklariert und beide Seiten stehen nebeneinander in der Funktion `light-dark()`:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

Der Browser nimmt den ersten Wert bei `color-scheme: light` und den zweiten bei `dark` auf. Eine Rolle kann ein Wert nicht nur für eine Thematik zuweisen.

Abhängig von `color-scheme` sind auch Systemelemente – Scrollbaren, native Felder und Schaltflächen – daher stimmen das Thema und die native Elemente immer überein.

### Auswahl des Farbschemas für eine Seite

Das Kern wählt das Thema vor der ersten Rendernachricht und setzt die Klasse auf `<html>`:

1. Wurde eine Auswahl gespeichert, gilt der Wert aus dem Cookie `sf-theme`: `light` oder `dark`.
2. Andernfalls folgt das Farbschema der Systemeinstellung des Geräts (`prefers-color-scheme`) und reagiert unmittelbar auf Änderungen.

Der Loader verwaltet die Auswahl. Das Beispiel zeigt drei API-Aufrufe und einen Listener, der auf den Wechsel des Farbschemas reagiert:

```js
SF.Loader.setTheme('dark');    // klare Auswahl, wird beibehalten
SF.Loader.setTheme('system');  // wieder der Systemfolge folgen
SF.Loader.changeTheme();       // Schalten Sie helle und dunkle Modi um

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

Werte im Ereignis `sf-theme-change` unter `detail`:

| Feld | Werte | Was bedeutet |
| :--- | :--- | :--- |
| `theme` | `light`, `dark` | Aktives Farbschema der Seite |
| `preference` | `system`, `light`, `dark` | Auswahl des Benutzers; `system` — explizite Auswahl nicht vorhanden (kein Cookie `sf-theme`), Thema folgt dem System |

Das Kernel sendet `sf-theme-change` einmal beim Start mit Anfangswerten und danach bei jeder Änderung der Theme oder Auswahl. Nach dem Start des Kernels werden die aktuellen Werte aus den Eigenschaften des Loader (nur zum Lesen) gelesen:

```js
SF.Loader.theme;            // 'light' oder 'dark'
SF.Loader.themePreference;  // 'system', 'light' oder 'dark'
```

Fertiger Schalter – eine Schaltfläche mit der Klasse `.sf-theme-button`; der Attribut `data-theme="system|light|dark"` macht sie zu einer Auswahl eines bestimmten Wertes. Der Zustand der Schaltflächen des Frameworks wird von selbst festgelegt: das Attribut `aria-pressed` und die Klasse `active`, mit denen die Schaltfläche wie betätigt aussieht:

- Die Taste mit `data-theme` wurde angeklickt, wenn ihr Wert dem aktuellen Auswahlschluss (`preference`) entspricht. Die Taste `system` wurde angeklickt, solange kein expliziter Auswahlbestand vorliegt;
- Die Schaltfläche ohne `data-theme` wechselt zwischen heller und dunkler Theme und ist beim Seitenaufruf aktiv, wenn das dunkle Thema aktiv ist.

Jede Taste der Themenwahlgruppe ist ein separater Schalter mit `aria-pressed`, daher gilt `aria-pressed` hier auch in einer Gruppe aus mehreren Tasten.

Wenn ein Projekt die Thematik selbst verwalten, deaktiviert sich der automatische Auswahlschritt `window.SF_BOOT_CONFIG = { theme: false }`. Danach muss die Themenklasse auf `<html>` in der Markierung explizit festgelegt werden; ohne diese wird die Rolle nicht deklariert ([Wo die Token deklariert sind](/de/guide/colour/design-tokens/#wo-die-tokens-definiert-sind)).

### Ein anderes Farbschema für einen Teilbereich

Die Seite gestaltet das Kernsystem: der Basisstil `body` in `core.css` legt den Hintergrund `--sf-surface-page` und den Textfarbe `--sf-on-surface` fest ([Was in welchem Schicht ](/de/guide/colour/cascade-layers/#zuständigkeit-der-einzelnen-ebenen)). Der Seite mit dem Thema auf `<html>` ist ein Hintergrund nicht nötig.

Die Thema-Klasse kann auf einen Teil der Seite angewendet werden – beispielsweise einen dunklen Block auf einer hellen Seite. Die Thema-Klasse ändert die Werte der Rollen und legt den Farbton des Textes seiner Thematik fest (`--sf-on-surface`), weshalb der Text innerhalb der Klasse ohne zusätzliche `color-on-surface` gelesen wird. Der Hintergrund der Klasse **legt nicht fest**: Jeder Bereich benötigt explizit den Hintergrund der jeweiligen Thematik:

```html
<section class="theme-dark bg-surface-page">
  Dunkelblöck auf einer hellen Seite
</section>
```

Ohne Hintergrund zeigt sich der Hintergrund der Seite durch halbdurchsichtige Rollen (beleuchtetes Feld, Codeblock, tonale Schaltfläche), wobei ein heller Text auf dunkler Hintergrundfarbe auf einem hellen Hintergrund erscheint. Ohne Hintergrund liegt ein heller Text auf dunkler Hintergrundfarbe direkt auf der hellen Seite.

Für einen einzelnen Element, das in beiden Themen dunkel erscheinen sollte, wird empfohlen, die Theme-Änderung nicht zu wechseln, sondern eine invertierte Paarung `--sf-surface-inverse` / `--sf-on-surface-inverse` oder feste Rollen `-fixed` zu verwenden.

### Ein eigenes Farbschema für das Projekt

Aus einer Markenfarbe erzeugt das [Feld für die Markenfarbe](/de/smart/forms/color/#firmenfarbe) Palettentöne und ihre halbtransparenten Stufen. Die Ausgabe ist eine CSS-Regel für die Projektebene. Für ein eigenes Farbschema überschreiben Sie Grundwerte oder Rollen auf der Projektebene (siehe [Stile gezielt überschreiben](/de/guide/colour/cascade-layers/#stile-gezielt-überschreiben)). Laden Sie dieses CSS nach `core.css`. Der erzeugte Framework-Kern muss dafür nicht geändert werden. Das Beispiel zeigt drei Möglichkeiten:

```css
@layer project {
  /* Eigene Palette: Rollen erhalten sie selbst, da sie auf Primitive verweisen.. */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

  /* Eigene Rolle sofort für zwei Themen. */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

  /* Oder nur für ein Thema. */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

Regeln:

- **Primitive – auf `:root`.** `light-dark()` wählt die Seite bereits nach der Offenlegung von `var()`, weshalb der neue Ton sofort in beiden Themen wirkt.
- **Rollen – auf Themenklassen**, nicht auf `:root`. Die Rolle ist auf einem Element mit Themenklasse deklariert; ein Abschnitt einer anderen Thematik innerhalb der Seite deklariert sie erneut, und der Wert von `:root` erreicht bis dorthin nicht.
- Flächen, Schatten und Grenzen werden ebenso neu konfiguriert – über ihre Rollen (`--sf-surface-popup`, `--sf-shadow-key-color`, `--sf-shadow-overlay`, `--sf-outline`), und nicht über die Komponentenbearbeitung.

### Zusätzliche Farbschemata

Das Framework bietet zwei Themen an – ein heller und ein dunkler. Ein Projekt, das eine weitere Farbgebung benötigt (z. B. eine gedämpfte, hochkontrastige oder farbige), erstellt diese entsprechend: eine Klasse, die `color-scheme` definiert, und die Überschreibung von Primitiven oder Rollen unter dieser Klasse.

### Siehe auch

- [Wo sind die Token ](/de/guide/colour/design-tokens/#wo-die-tokens-definiert-sind) deklariert — wo sind die Rollen deklariert?
- [Wie man richtig überschreibt](/de/guide/colour/cascade-layers/#stile-gezielt-überschreiben) – warum das CSS des Projekts stärker ist als das Framework;
- [Palette ersetzen ](/de/guide/colour/palettes/#eine-palette-ersetzen) – neue Farbtöne des Firmenfarbens;
- [Prüfungen ](#prüfungen) — Vertrag `theme-owner`;
- [Das Design ändern](#das-design-ändern): Einstellungen für das Aussehen einer Komponente;
- [Themaschalter](/de/components/tools/theme/) — Schaltfläche `.sf-theme-button` im Katalog.

## Zusammenspiel mit Komponenten und Hilfsklassen

Tokens, Farbe und Themen – ein gemeinsamer Sprachgebrauch aller Ebenen des Frameworks. Dieser Abschnitt zeigt, wie Utilities, Komponenten und Smart-Components Rollen verwenden und warum ein Themengebiet keine Änderung in diesen benötigt.

### Framework-Ebenen und ihre Farbrollen

**Nutztools** (vgl. [Farben](/de/guide/utilities/values/#farben)) – dünne Schicht über Rollen. Die Klasse `color-primary` schreibt `color: var(--sf-primary)`, `bg-surface-container` – Hintergrundplatte, `border-outline` – Grenze des Kontrolls, `hover:bg-primary` – Zustand. Die Utility speichert keine Farben: bei einem Theme-Wechsel ändert sich auch die Farbe der Klasse. Der vollständige Liste der farblichen Utilitys finden Sie im Handbuch der Utilitys.

**Komponenten** (vgl. [Aus welcher Struktur besteht eine Komponente](/de/guide/components/what-is/#bestandteile-einer-komponente) und [Einstellungen: allgemeine Sprache der Komponenten](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten)) färben sich durch eigene Tokens mit Rollen. Die Einstellung `scheme` wählt die Rolle-Familie, `status` die Status-Familie, `appearance` den Teil der Familie (vollständige Füllung, Container, Kontur). Jeder Typ existiert daher in jeder Schema, und das Wechseln der Thematik färbt die Komponente neu, ohne Änderungen im Inneren vorzunehmen.

**Smart-Komponenten** ([Smart-Komponenten](/de/guide/smart-components/)) zeichnen die gleichen Komponentenklassen und verwenden die gleichen Tokens; sie verfügen über kein eigenes Design.

Die [Kaskadenebenen](/de/guide/colour/cascade-layers/) legen die Rangfolge fest: Komponentenstile haben Vorrang vor Hilfsklassen, Zustände vor Anpassungen und normale Projektstile außerhalb der Ebenen vor allen Regeln innerhalb der Ebenen.

### Übersicht

```text
Palette (Primitive), :root)
   └─ Rollen (Thematik-Klassen), light-dark)
        ├─ Tokens von Komponenten → Komponenten und Smart-Componenten
        └─ Hilfsprogramme für Farben, Hintergrund, Grenzen, Höhe
```

Was zu ändern:

- Brend – Farbpalette;
- Regel — Rolle
- tiefgreifender Blick auf einen Smart-Component – sein Template ([Markierung und Templates](/de/guide/smart-components/markup/)).

In keinem Fall ist es notwendig, den Komponenten selbst zu ändern und seine internen Variablen zu setzen (siehe [Wie man das Design ändert](#das-design-ändern)).

### Siehe auch

- [Farben](/de/guide/utilities/values/#farben) – farbliche Hilfsfunktionen;
- [Aufbau einer Komponente](/de/guide/components/what-is/#bestandteile-einer-komponente) und [Gemeinsame Komponentenoptionen](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten): Komponenten und Einstellungen;
- [Intelligente Komponenten](/de/guide/smart-components/) – intelligente Komponenten und ihre Vorlagen.

## Prüfungen

Die Farbpalette wird durch die Quellcode-Verträge des Frameworks überprüft. Für den Projektumfang stellen sie eine Liste von Regeln dar: Das, was von einem Vertrag überprüft wird, gilt als obligatorisch.

| Vertrag | Geprüfte Eigenschaft |
| :--- | :--- |
| `token-derivation` | Zahlen existieren nur bei den primitiven Farben und der dimensionsbezogenen Leiter. |
| `declared-tokens` | Jeder Token, der von den gesammelten Styles gelesen wird, wurde irgendwo deklariert. |
| `core-layer-order` | Die Reihenfolge der kaschadischen Schichten wird als erster angegeben und erfolgt ein mal. |
| `alpha-scale` | Transparenz – nur die Stufen der Skala; jeder Primitiv wird verwendet; der Name stimmt mit der Untransparenz überein |
| `control-boundary`, `border-roles` | Der Rahmen eines aktiven Bedienelements verwendet `--sf-outline` mit 3:1 Kontrast. Ein deaktiviertes Element hat einen schwächeren Rahmen. |
| `disable-role` | Werte der Rollen im deaktivierten Zustand |
| `muted-role` | Eine schwache Rolle verfälscht das, was gelesen wird. |
| `icon-colour-roles` | Das Symbol nimmt eine der drei Rollen auf; die Regel für die Farbe des Symbols im Schichtlevel |
| `elevation-shadow`, `elevation-text` | Höhe – Paar; gedämpfter Text wird auf jeder Stufe angezeigt |
| `theme-owner` | Wahl der Thematik, Speicherung und Ereignis `sf-theme-change` |

### Siehe auch

- [Qualitätsgrundsätze des Frameworks](/de/guide/standards/quality-principles/) und [Prüfungen im Framework](/de/guide/standards/framework-checks/): Standards und Prüfverfahren;
- [Kontrast ](/de/guide/colour/contrast/) – Kontrastschwellen;
- [Eine Skala](/de/guide/colour/transparency/#eine-gemeinsame-skala) – Skala der Transparenz.

## Das Design ändern

Dieses Kapitel zeigt, wie ein Projekt den äußeren Erscheinungsbild des Frameworks verändert, ohne die Komponenten zu beeinflussen. Die Änderungen erfolgen auf einem der drei Levels, und jedes Level hat seine eigene Grenze.

### Drei Ebenen

| Stufe | Was ändert sich? | Was? | Wo beschrieben ist |
| :--- | :--- | :--- | :--- |
| Allgemeine Token | Ansicht aller Komponenten gleichzeitig | Ein kleiner Satz allgemeiner Token: Radien, Farbrollen und Farbpalette-Primitiven, Skalierung, Typografie | [Farbprimitive und Farbpaletten](/de/guide/colour/palettes/), [Farbrollen](/de/guide/colour/colour-roles/), [eigene Projektthematik](#ein-eigenes-farbschema-für-das-projekt), [eine Maßskala](/de/guide/size-and-type/size-ladder/), [Typografie](/de/guide/size-and-type/typography/), [Rundungen](/de/guide/size-and-type/borders-and-radii/#abgerundete-ecken) |
| Öffentliche Variablen der Komponente | Ansicht eines Komponenten: Farben, Rahmen, Rundung, Abstände | Variablen mit einem Bindestrich nach dem Block (`--sf-button-radius`); Namen sind stabil | [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen) und der Abschnitt „Variablen → Anpassung“ auf der Seite der Komponente |
| Vorlage für Smart-Component | Tiefgreifende Änderung des Aussehens eines Smart-Components | Externe Projektvorlage; das Verhalten der Komponente bleibt erhalten | [Markierung und Vorlagen](/de/guide/smart-components/markup/) |
| Interne Variablen der Komponente | Der Projekt ändert sich nicht. | Verbindung des Bauteils (`--sf-button--…`), nicht die Oberfläche der Einstellung | [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen) |

### Gemeinsame Tokens

Alle Komponenten lesen die gleichen gemeinsamen Tokens. Daher ändert sich der gesamte Interface-konsistent, wenn ein Wert geändert wird. Der folgende Beispiel macht die Winkel schärfer und ändert den Schriftart im gesamten Interface; die Werte werden im Projektlayer deklariert (siehe [Wie richtig überschreiben](/de/guide/colour/cascade-layers/#stile-gezielt-überschreiben)):

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

Achten Sie darauf: Der Radius wird aus der Skalenschicht genommen und nicht durch eine Zahl festgelegt. Der Firmenfarbton ändert sich entsprechend – entweder durch Farbpalette ([Palette ersetzen](/de/guide/colour/palettes/#eine-palette-ersetzen)) oder durch Rollen auf den Klassen der Thema ([Projektthema](#ein-eigenes-farbschema-für-das-projekt)).

### Vorlage einer Smart-Komponente

Wenn die Anzahl der gemeinsamen Token nicht ausreicht und der Smart-Component anders im Gerät dargestellt werden muss, wird für sie ein externer Vorlage hinzugefügt. Der Komponenten behält das Verhalten, Ereignisse und Zustand; nur die Markierung und deren Stile werden geändert:

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/assets/project/smart-templates';</script>
<sf-button template="compact"></sf-button>
```

Der Vorlage liegt in `/assets/project/smart-templates/button/compact/index.js`, die Stile liegen nebeneinander in `index.css`. Der Modulvertrag befindet sich in [Zuordnung und Vorlagen](/de/guide/smart-components/markup/#die-standardvorlage-liefert-das-markup).

### Regeln

- Verwenden Sie immer den Design mit allgemeinen Token; verwenden Sie die Werte aus den Skalenschritten und der Farbpalette.
- Ein tiefes Änderung des Aussehens eines Smart-Components erfolgt über einen externen Template ([Markup und Templates](/de/guide/smart-components/markup/)), ohne den Component selbst zu ändern.
- Wenn eine Komponente öffentliche Variablen wie `--sf-button-radius` oder `--sf-badge-color` anbietet, können Sie ihr Aussehen damit gezielt anpassen.
- Es ist nicht erlaubt, im Projekt interne Variablen von Komponenten (`--sf-button--…`, `--sf-input-field--…` und ähnliche, mit zwei Bindestrichen nach dem Block) zu definieren: Es handelt sich um eine Verbindung, deren Namen und Struktur nicht im Kontrakt enthalten sind und sich ändern können. Tokens der Thematik aus der Liste [Alle Variablen](/de/guide/colour/all-tokens/) gelten hier nicht, selbst mit zwei Bindestrichen (`--sf-focus--width`, `--sf-radius--ui`): Diese werden vom Projekt definiert.
- Es ist nicht erlaubt, bereitgestellte Dateien zu bearbeiten und Komponentenregeln aufgrund der Spezifität zu überschreiben.
- Wenn der gewünschte Ansatz nicht vorhanden ist und er nicht nur für Ihr Projekt benötigt wird, handelt es sich um eine Aufgabe für das Framework (siehe [Komponente des Projekts oder der Hilfsprogramme](/de/guide/components/examples-and-project/#projektkomponente-oder-hilfsklassen)).

### Siehe auch

- [Wie die korrekte Überschreibung durchzuführen ist](/de/guide/colour/cascade-layers/#stile-gezielt-überschreiben) — Schicht des Projekts;
- [Palette ersetzen](/de/guide/colour/palettes/#eine-palette-ersetzen) und [Projektthema](#ein-eigenes-farbschema-für-das-projekt) – Palette und Projektthema;
- [Gemeinsame Größenskala](/de/guide/size-and-type/size-ladder/), [Typografie](/de/guide/size-and-type/typography/) und [Eckenradien](/de/guide/size-and-type/borders-and-radii/#abgerundete-ecken): Größenstufen, Text und abgerundete Ecken;
- [Markierung und Vorlagen](/de/guide/smart-components/markup/) – Vorlagen für Smart-Component.
