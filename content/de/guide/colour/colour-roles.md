---
title: "Farbrollen"
description: "Farbrollen sind Tokens, die den Zweck einer Farbe benennen. Jedes Farbschema ordnet der Rolle einen eigenen Tonwert aus einer Palette zu."
---

# Farbrollen

Farbrollen beschreiben, wofür eine Farbe verwendet wird. Das Farbschema weist jeder Rolle einen Tonwert aus der Palette zu. Daher kann dasselbe Markup in beiden Farbschemata verwendet werden.

## Was ist eine Farbrolle?

**Farbliche Rolle** ist ein Token, der die Funktion der Farbe bestimmt: „Hauptakzent“, „Hintergrundbereich“, „Text auf Fehlerhintergrund“, „Kontrollgrenze“. Die Rolle verknüpft die Funktion mit einem konkreten Farbton der Palette und ist für jede Thematik separat festgelegt.

Komponenten und Hilfsprogramme werden ausschließlich durch Rollen gestaltet. Die Schaltfläche fordert `--sf-primary` an, während der konkrete Farbton durch die Thema bestimmt wird.

Die Zustände (Fokussierung, Auswahl, Klick) werden nicht durch einen eigenen Schichtschritt über das Element dargestellt, sondern durch eigene Rollen – `-hover`, `-active`, `-state-*`. Sie können wie gewöhnliche CSS-Eigenschaften und gewöhnliche Utility-Klassen verwendet werden.

## Grundfarbe, Vordergrundfarbe und Container

Jede farbliche Rolle ist nicht ein einzelner Farbton, sondern ein **Familie**, die nach einem Schema aufgebaut ist. Das Schema ist für `primary`, `secondary`, `tertiary`, `success`, `warning`, `error` und `info` identisch. Als Beispiel dient `primary`:

| Rolle | Arbeit | Helle Theme | Dunkle Thema |
| :--- | :--- | :--- | :--- |
| `--sf-primary` | Füllung mit hoher Dichte, akzentuierter Text und Ikone | Ton 40 | Ton 80 |
| `--sf-primary-hover` / `-active` | Das gleiche bei der Maus-Positionierung / Mausklick | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | Text und Ikone auf `--sf-primary` | weiß | Ton 20 |
| `--sf-primary-container` | Ruhevolle Akzent in der Rollestonart | Ton 50, 12 % | Ton 50, 24 % |
| `--sf-primary-container-hover` / `-active` | Hint bei Mausbelegung / Klick | 16 % / 20 % | 28 % / 32 % |
| `--sf-on-primary-container` | Text und Ikone auf der Schaltfläche | Ton 10 | Ton 90 |
| `--sf-on-primary-container-graphic` | Große Grafik auf der Platte | Ton 50 | Ton 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | Schicht des Zustands auf jeder Oberfläche | Ton 50: 4 / 8 / 12 % | Ton 90: 4 / 8 / 12 % |
| `--sf-primary-container-strong` | Starke Vorhaut im Farbton der Rolle | Ton 50, 24 % | Ton 90, 24 % |
| `--sf-primary-outline` | Grenze im Ton der Rolle | Ton 50 | Ton 60 |

Systemregeln:

- **Hintergrund und Inhalt werden in Form einer Paarung erarbeitet.** Auf `--sf-primary` werden `--sf-on-primary` geschrieben, auf `--sf-primary-container` – `--sf-on-primary-container`. Die Paarung wird so gewählt, dass ein Kontrast in beiden Themen gewährleistet wird. Eine fremde Paarung (z. B. `--sf-on-surface` auf `--sf-primary`) kann in einem Thema erfolgreich sein und in einem anderen scheitern.
- **Grundfarbe und Containerfarbe betonen unterschiedlich stark.** Eine kräftige Füllung kennzeichnet die wichtigste Aktion auf dem Bildschirm. Die dezentere Containerfarbe eignet sich für tonale Schaltflächen, Statusanzeigen und ausgewählte Zeilen.
- **Halbtransparenter Container.** Die Markierung im Farnton der Rolle – Farbton 50 – wurde durch die Oberfläche gegangen, weshalb sie auf einem weißen Blatt, auf einem grauen Hintergrund und auf der aufgerückten Leiste gleichermaßen auffällig ist (detailliert – [Transparenz](/de/guide/colour/transparency/)).
- **Dunkle Thema – keine Inversion.** Das helle Element in einem dunklen Thema ist heller (Ton 80), der Text dagegen dunkler (Ton 20). Genau diese Tonalitätsschema macht das dunkle Thema lesbar.

Wie Rollen ein Komponenten verwendet – anhand eines Beispiels: eine Schaltfläche

| Art der Schaltfläche | Hintergrund | Text und Ikone |
| :--- | :--- | :--- |
| Gefüllt (`default`) | `--sf-primary` | `--sf-on-primary` |
| Tonal (`tonal`) | `--sf-primary-container` | `--sf-on-primary-container` |
| Grenzlinie (`outline`), `ghost` | transparenter | `--sf-primary` |
| Ausgeschaltetes, gefülltes oder tonale | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

Die Konfiguration `scheme` des Komponenten (vgl. [Einstellungen: allgemeiner Komponentensprache](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten)) wählt die Rolle-Familie: `scheme="primary"` – die Familie primary, `scheme="on-surface"` – neutrale Inhalte.

Die unten angeführten Beispiele wurden aus Variablen des aktuellen Ausgabesammlungs zusammengestellt. Wechseln Sie die helle und dunkle Thematik in den Dokumenteneinstellungen: Hintergrund und Text jeder Karte ändern sich automatisch, da es Rollen und keine Primitive sind.

:::example {label="Paare"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primary</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondary</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Tertiary</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Info</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Success</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Warning</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Error</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface Container</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Surface Inverse</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## Akzentrollen

- **Primary** — Hauptakzent. Die wichtigste Aktion oder das ausgewählte Zustands. Es wird empfohlen, pro Bildschirm einen bis zwei Akzente *primary* zu verwenden: entweder alles ist ausgewählt, oder nichts ist ausgewählt.
- **Secondary** – vermindeter Abkönnig von *primary* für häufige, wiederholende Elemente: Menüpunkte, Registerkarten, Buttons in Listen.
- **Tertiary** – kontrastierender Akzent zum primary: hebt das hervor, was sich von dem Hauptelement unterscheidet, ohne das Hauptelement in Frage zu stellen. Dieser Farbton wird für besuchte Links und den Code-Hintergrund verwendet.

Drei Schwerpunkte schaffen eine Hierarchie: Hauptaspekt – primary, häufiger – secondary, besonderer – tertiary.

Die Illustration zeigt, wo in der Schnittstelle die Rolle primary und ihre Paarung on-primary steht:

![Die Rolle primary kennzeichnet die Hauptschaltfläche, den ausgewählten Tab und die eigene Chatnachricht](/de/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## Statusrollen

- **Info** — Informationsmeldung.
- **Erfolg** — erfolgreicher Ausgang.
- **Warnung** — Warnung, die Aufmerksamkeit erfordert.
- **Fehler** — Fehler oder gefährliches Handeln.

Statusrollen sind entsprechend der gleichen Struktur wie die Akzentrollen ([System: Rolle, on-Rolle, Container](#grundfarbe-vordergrundfarbe-und-container)). Sie entsprechen den Werten der Konfiguration `status` der Komponenten (`info`, `success`, `warning`, `error`; siehe [Einstellungen: allgemeine Sprache der Komponenten](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten)). Der Statuswert `neutral` wird aus dem neutralen Familien `--sf-neutral`, `--sf-on-neutral`, `--sf-neutral-container` abgeleitet.

Die [Markenfarbe](/de/smart/forms/color/#firmenfarbe) beeinflusst die Akzentpaletten und die neutrale Palette. Die Statuspaletten `info`, `success`, `warning` und `error` bleiben unverändert. Ihre Farben stammen aus der statischen Palette: `info` verwendet etwa den Blauton `--sf-blue-50`. Informationsmeldungen bleiben deshalb bei jeder Markenfarbe blau.

Status ist eine Bedeutung, nicht ein Dekor. Ein Fehler trägt seine volle Funktion: rote Grenze, roter Text der Nachricht und rote Ikone. Eine Ikone des Fehlers in neutralen Grau – ein Defekt – wird durch den Vertrag überprüft.

Die Illustrationen zeigen die statusbasierten Rollen im Interface: die ausgelöste Rolle, ihren Container und die farbige Grenze.

![Die Rolle error erscheint am fehlerhaften Eingabefeld, an der Löschschaltfläche und an der Fehlermeldung](/de/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![Die Rolle warning kennzeichnet einen befristeten Rabatt, eine Warnmeldung und den niedrigen Akkustand](/de/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![Die Rolle success zeigt den Onlinestatus, die bestätigte Zahlung und den erfolgreichen Abschluss eines Updates](/de/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## Oberflächen und ihre Inhalte

**Oberfläche** (`surface`) – neutrale Hintergrundseite der Seite, Bereiche und Paneele. Welcher Hintergrund hier verwendet wird, wird in einer separaten Seite beschrieben [Hintergründe](/de/guide/colour/surfaces/); hier – die jeweiligen Rollen.

| Rolle | Arbeit |
| :--- | :--- |
| `--sf-surface-page`, `--sf-surface-area` | Seite und der Bereich daneben. Die Seite ist in der hellen Thematik weiß und ist in der dunklen Thematik der dunkelste. |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | Stellen oberhalb der Seite: Karte, angehoben, pop-up und eingebetteter pop-up. Bei hellen Themen ist dies die Seite, bei dunklen Themen ist jedes Element ein Schritt heller. |
| `--sf-surface-2` … `--sf-surface-5` | Schritte einer neutralen Farbpalette, aus denen die Bereiche der dunklen Thematik zusammengesetzt sind. Komponenten nehmen Platz ein, nicht Schritte |
| `--sf-surface-container` (+ `-hover`, `-active`) | Halbdurchsichtige neutrale Leiste: gefülltes Feld, tonale Schaltfläche ohne Akzent |
| `--sf-surface-inverse` | Umgekehrte Oberfläche: dunkel in hellen Themen, hell in dunklen Themen (Tipps, Toasts) |
| `--sf-surface-veil` | Leichte Vorhängen: schwarz oder weiß 8 %. Vor dem Fenster und der Vorhänge befindet sich eine Dämmerung `--sf-scrim-color` |
| `--sf-on-surface` | Haupttext und Ikone |
| `--sf-on-surface-hover` / `-active` | Haupttext beim Hinzufügen oder Anklicken |
| `--sf-on-surface-variant` | Hilfstexte und Hilfsikonen |
| `--sf-on-surface-container-variant` | Hilfstext auf der Schaltfläche `--sf-surface-container`. Komponenten mit der Schaltfläche stellen sie selbst ein. |
| `--sf-on-surface-muted` | Noch schwächere Stufe – ausschließlich für deaktiviertes und dekoratives |
| `--sf-on-surface-inverse` | Text auf der invertierten Fläche |

Rollen mit Ende `-fixed` (`--sf-on-surface-fixed`, `--sf-surface-inverse-fixed`, `--sf-on-surface-inverse-fixed`) ändern sich nicht mit der Theme. Sie werden für ein Element benötigt, das bewusst in beiden Themen gleich aussieht.

Die Oberflächenstufen erfüllen zwei unterschiedliche Aufgaben.

*Bereichsfläche* wird bei der Layout-Entwicklung festgelegt und ändert sich nicht. Regel: **Je näher ein Bereich dem Hauptinhalt der Seite liegt, desto näher liegt seine Oberfläche der Seite.**

| Bereich | Oberfläche |
| :--- | :--- |
| Arbeitsbereich | `--sf-surface-page` |
| Hilfsleiste: Liste, Seitenleiste | `--sf-surface-area` |
| Servicemantel: Schaltleiste, Rail | `--sf-surface-area` und Linie `--sf-outline-variant` |

Innerhalb der Zone nimmt die Karte `--sf-surface-card` und die Kante `--sf-outline-variant` auf; die Karte des Hintergrundes der Karte erhält keine – nur die Kante. So bleibt ein verschwommener Text auf jeder Tiefe über dem Kontrastgrenzwert.

Der Beispiel zeigt drei Bereiche, Karten auf der Seite und ein Popup-Menü darüber:

:::example {id="guide/fundamentals/surfaces" label="Flächen im Modell"}
:::

Seite in dunkler Farbe – die dunkelste, Bereich – eine Stufe heller, alles, was über der Seite liegt, wird mit zunehmender Höhe heller.

Die *Höhenebene* ändert sich mit dem Zustand, etwa wenn ein Menü eingeblendet oder ein Dialog geöffnet wird. Jeder Ebene ist eine Kombination aus [Oberfläche und Schatten](/de/guide/colour/elevation/) zugeordnet. Weisen Sie einzelnen Bereichen nicht direkt die Stufen `--sf-surface-2` bis `--sf-surface-5` zu. Daraus setzt das dunkle Farbschema seine Oberflächen zusammen.

![Oberflächen für den Seitenhintergrund, die Produktkarte, die Bildschirmtastatur und die Suchergebnisse](/de/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**Inhalt: drei Arten von Text.** `on-surface` – das, was gelesen wird; `variant` – das, was erläutert; `muted` – das, was ausgeschaltet oder rein dekorativ ist. `muted` erzielt etwa ein Verhältnis von 3,2 : 1 in hellen und 2,9 : 1 in dunklen Themen – dies ist zu gering, sowohl für Text als auch für signifikante Grafiken; daher ist der Einsatz für Beschriftungen, Hinweise, Platzhalter und Ikonen nicht geeignet; dies prüft den Vertrag. Farbtools für `muted` existieren nicht: für Text werden `color-on-surface` und `color-on-surface-variant` verwendet ([Farbtext](/de/utilities/text-formatting/text-color/)).

**Verdunkelter Text auf der Schaltfläche.** Die Schaltfläche `--sf-surface-container` ist halbdurchsichtig und hat im dunklen Hintergrund einen helleren Hintergrund, weshalb der übliche Hilfstext darauf unter dem Grenzwert von 4,5 : 1 schlechter lesbar ist. Für den Text auf der Schaltfläche gibt es eine spezielle Rolle – `--sf-on-surface-container-variant`. Komponenten, die die Schaltfläche unter den Inhalt legen (z. B. Tag, Avatar mit Initialen, Benachrichtigung, Akkordeon, Eingabefeld, Taste, Toast und andere), setzen sie selbst ein: innerhalb dieser Komponenten liefert `var(--sf-on-surface-variant)` bereits das richtige Wert. Die Hilfsfunktion `bg-surface-container` weist die Rolle genauso zu, wie die Platzklasse `bg-surface-card` / `bg-surface-popup`: Der Hilfstext innerhalb eines Elements mit dieser Klasse nimmt sie selbst an. Im CSS der Schaltfläche übernehmen Sie die Rolle genauso wie bei der überlappenden Oberfläche:

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### Papierflächen und vertiefte Bereiche

Zwei Rollen für das Dokument innerhalb des Interfaces – Brief, Seite, Druckvorlage.

| Rolle | Helle Theme | Dunkle Thema | Verwendung |
| :--- | :--- | :--- | :--- |
| `--sf-paper` | weiß | weiß | Blatt, auf dem der Dokument entworfen ist |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | Text auf einem Blatt, der dem Dokument nicht gehört |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | gestreckte Zone um den Canvas oder den Sheet |
| `--sf-paper-primary` | `primary-40` | `primary-40` | Auswahlrahmen und andere Markierungen des Editors auf dem Dokument |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | Kontur beim Überfahren des Dokuments mit dem Zeiger |
| `--sf-paper-hover` | `primary-50`, 4 % | `primary-50`, 4 % | Hervorhebung des Blocks unter dem Zeiger |
| `--sf-paper-select` | `primary-50`, 8 % | `primary-50`, 8 % | Hervorhebung des ausgewählten Blocks |

**Der Druck wird nicht thematisch angepasst.** Der Dokument enthält Farbwerte, die für einen weißen Hintergrund ausgelegt sind, weshalb der Hintergrund bleibt weiß und der Text dunkel ist und in der dunklen Thematik: `--sf-on-paper` auf `--sf-paper` ergibt 17,2 : 1 in beiden Themen. Der Druck ist keine Oberfläche des Interfaces: Steuerungselemente werden darauf nicht platziert, sondern der Text des Interfaces bleibt auf `--sf-on-surface`.

**Die Grube ist eingebaut.** In der hellen Farbgebung befindet sich die Grube eine Stufe unter dem Bereich `--sf-surface-area` und der weiße Blatt wird durch die Schatten eines angehobenen Platzes `--sf-shadow-raised` von ihm abgegrenzt. In der dunklen Farbgebung ist die Grube die dunkelste Stufe, und der Blatt wird selbst hervorgehoben. Der Text auf der Grube, beispielsweise die Beschriftung der Vorschaubreite, übernimmt die üblichen Rollen `--sf-on-surface` und `--sf-on-surface-variant`.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="Vorschau des Briefes" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

Die Markierungen auf dem Blatt erhalten die Farben der hellen Theme. Der Editor zeichnet über das Blatt eine Rahmen des ausgewählten Blocks, den Kontur beim Mauszeiger und die Hervorhebung. Die Rollen des Interfaces in der dunklen Theme würden auf einem weißen Blatt helle Farben erzeugen, daher entsprechen die vier Rollen `--sf-paper-*` in beiden Themen den Werten der hellen Theme: `--sf-paper-primary` ergibt auf dem Blatt ein Verhältnis von 6,5 : 1, `--sf-paper-outline` ist größer als 3 : 1. Sie können an beliebiger Stelle gelesen werden, einschließlich im Host-Schicht über `iframe`. Innerhalb des eigenen Blatts `class="theme-light"` wechselt alle Rollen, einschließlich der Steuerungselemente, in die helle Theme.

```js
// Die Seite-Host-Schicht markiert den ausgewählten Block auf dem Blatt.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## Farben für Interaktionszustände

Der Zustand eines Elements wird durch die Rolle ausgedrückt. Der Art liegt es an, ob das Element eine eigene Füllung besitzt.

**Das Element hat einen Farbverlauf** – der Farbton des Verlaufs ändert sich: `--sf-primary` → `--sf-primary-hover` → `--sf-primary-active`; der Container hat `-container-hover`, `-container-active`.

**Das Element hat keine Füllung** (Menüpunkt, Tabellezeile, umrandete Schaltfläche) – der Zustand legt eine halbdurchsichtige Schicht auf die Oberfläche:

| Rolle | Status |
| :--- | :--- |
| `--sf-{Rolle}-state-hover` | Ausrichtung |
| `--sf-{Rolle}-state-select` | Gewählter Element im Satz: Zeile mit Häkchen, perziehbarer Element |
| `--sf-{Rolle}-state-active` | Drücken |

Der halbdurchsichtige Schicht ist unabhängig von der darunter liegenden Oberfläche und ist daher auf jeder Oberfläche korrekt. Für neutrale Elemente ergibt dies das Familienmitglied `--sf-surface-state-*`. Das ausgewählte und aktuelle (Menüpunkt, Registerkarte, ausgewählter Chip) berücksichtigt nicht die Schicht, sondern den `--sf-primary-container` mit dem Text `--sf-on-primary-container` – eine Rolle in allen Komponenten ([Hintergrund](/de/guide/colour/surfaces/#ausgewählter-und-aktueller-eintrag)).

## Rahmen

An den neutralen Grenzen gibt es zwei Rollen, und jeder hat ihre eigene Aufgabe.

- **`--sf-outline`** – Grenze dessen, was der Benutzer finden muss: Feld, Mehrzeiliges Feld, Dropdown-Liste, Kontrollkästchen, Radio-Button, Schaltfläche. Sie muss einen Kontrastverhältnis von **3 : 1** zur Oberfläche aufweisen (siehe [Kontrast](/de/guide/colour/contrast/)).
- **`--sf-outline-variant`** – Rand der **Gebiet** und der Linie innerhalb desselben: Panel, Karte, Tabelle, Zeile. Solche Linien teilen den Raum, sie werden nicht gesucht. Die Rolle ist leise (ca. 1,3 : 1 und 1,9 : 1) und eignet sich nicht als Grenze eines Kontrollbereichs.

Das Zustandsfeld der Grenze des Kontrolls wird durch **Farbe, nicht durch einen dunkleren Grau** dargestellt: Mausaufhoben aktiviert `--sf-primary`, Fokus wird als Ring `--sf-focus` (vgl. [Fokus](/de/guide/size-and-type/focus/)), Fehler als `--sf-error`, Deaktivierung als `--sf-outline-disabled`. Der Beispiel zeigt, wie dies beim Eingabefeld umgesetzt wird:

```css
--sf-input-field--border-color: var(--sf-outline);          /* im Ruhezustand */
--sf-input-field--border-color: var(--sf-primary);          /* Ausrichtung */
--sf-input-field--border-color: var(--sf-error);            /* Fehler */
--sf-input-field--border-color: var(--sf-outline-disabled);  /* deaktiviert */
```

Farbige Grenzen `--sf-{Rolle}-outline` (`--sf-primary-outline`, `--sf-error-outline` usw.) nehmen den Farbton 50 in der hellen und 60 in der dunklen Thematik an.

Gefüllte Steuerelemente (Tonalknopf, gefüllter Bereich) haben keine Grenzen: Sie werden anhand der Füllung, der konstanten Beschriftung und des Zustands erkannt.

Die Kontrollgrenze liegt bei dem Verhältnis 3:1 (3,1:1 in hellen, 4,1:1 in dunklen Themen). Falls dem Produkt eine kontrastreichere Linie nötig ist, wird diese durch eine CSS-Rolle definiert und gilt für alle Steuerungselemente gleichzeitig:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## Deaktivierter Zustand

| Rolle | Arbeit |
| :--- | :--- |
| `--sf-surface-disabled` | Auffüllung eines deaktivierten Elements |
| `--sf-on-surface-disabled` | Text und Icon des deaktivierten Elements |
| `--sf-outline-disabled` | Grenze des deaktivierten Elements |

Der Übergang aus dem aktiven in den deaktivierten Zustand erfolgt nach folgender Schema: jede Füllung (`primary`, `primary-container`) → `surface-disabled`; jedes Inhalt (`on-primary`, `on-primary-container`) → `on-surface-disabled`; jede Grenze → `outline-disabled`.

Regeln:

1. **Die Deaktivierung ist stärker als die Aktivierung.** Ein gesetzter Flag, ausgewählter Radio-Button, eingeschalteter Schalter – das sind alle Zustände, und jeder färbt den Element in primary. Wenn das Element deaktiviert ist, gewinnt die disable-Option, sonst sieht die blockierte Markierung genauso aus wie die, die entfernt werden kann.
2. **`--sf-surface-disabled` ist ein Hintergrund, kein Textfarbe.** 12 % sind ausreichend, um den Hintergrund zu ersetzen, aber nicht ausreichend, um den Text zu überdecken. Die Beschriftung und der Abwesenheitszeichen nehmen `--sf-on-surface-disabled` auf.
3. **Abgeschlossene Grenze ist schwächer als aktive**, ist jedoch sichtbar. Ein Controller ohne Grenze verliert seine Form, nicht nur die Zugänglichkeit.

![Deaktivierte Elemente im Katalog, im Warenkorb und in einem noch nicht vollständig ausgefüllten Formular](/de/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

Die WCAG-Anforderungen bezüglich des Kontrasts bei deaktivierten Elementen gelten nicht, doch bleibt die deaktivierte Beschriftung im Framework lesbar (ca. 3,1 : 1 in hellen, 4,1 : 1 in dunklen Themen): Andernfalls verschwindet die Markierung des deaktivierten Kontrollfelds – das Wertzeichen wird verschwunden, nicht nur das Zustandszeichen.

## Funktionsfarben

- **Link** — `--sf-link` und seine Zustände `-hover`, `-active`, `-visited`. Der Link nimmt den Primärtyp auf, der besucht wird – den Tertiär.
- **Fokus** — `--sf-focus`, Farbe des Fokusrings. Er verwendet die Farbe primary: `--sf-primary-50` in der hellen und `--sf-primary-90` in der dunklen Thematik, weshalb eine Änderung der Farbpalette `primary` den Ring ebenfalls verändert. Der Ring ist vollständig, nicht halbtransparent: Der Fokusindikator benötigt ein Verhältnis von 3:1, und ein halbtransparenter Ring hält diesen Schwellenwert nicht. Die Dicke, der Abstand und die Zeichnungsregeln für den Ring sind in [Fokus](/de/guide/size-and-type/focus/).
- **Mark** — `--sf-mark`, Auszeichnung eines Textabschnitts (Suchergebnis, Markierung). Halbtransparente gelbe Farbe: Ton 50 der Palette `yellow` mit 24 % (in dunkler Hintergrundfarbe – Ton 90).
- **Code** — `--sf-code`, Hintergrund des Code-Fragments. Halbtransparenter Tonalität tertiary.

![Fokusring am Namensfeld und farblich markierte Suchtreffer im Text und in der Ergebnisliste](/de/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## Drei Rollen für Symbolfarben

Das Symbol wird zusammen mit dem Text in der Nähe angezeigt. Daher entspricht seiner Farbe dem Gewicht des Textes, und es hat genau drei Rollen:

| Rolle | Wenn |
| :--- | :--- |
| `--sf-on-surface` | Das Symbol trägt die Bedeutung ebenso wie der Text: im Header, im Menüpunkt, in der Aktionstaste. |
| `--sf-on-surface-variant` | Assistenzikone: Zeiger für Ziehen, „Schließen“, „Einstellen“, Hinweis, Sortierpfeil |
| `--sf-on-surface-disabled` | Element ist deaktiviert |

Innerhalb eines farblich angefargten Kontrols nimmt die Ikone den Farbton des eigenen Textes an: `--sf-on-primary` in einer gefüllten Schaltfläche, `--sf-error` in einem Feld mit Fehler. Eine akzentuierte oder Statusikone außerhalb des Kontrols nimmt den hohen Farbton (`--sf-primary`, `--sf-error` und andere) an: nach der Tabelle der Rollen entspricht dies der Farbe des akzentuierten Textes und der Ikone.

Es ist nicht erlaubt:

- `--sf-on-surface-muted` — zu blass für signifikante Grafik;
- `--sf-outline`, `--sf-outline-variant`, `--sf-outline-disabled` — dies sind Rolle der Grenzen: das Thema, das Grenzen neu einstellt, würde auch die Schaltflächen verschieben.

Ohne besondere Angaben nimmt die Ikone `currentColor` – die Farbe des Textes um die Ikone herum. In der Projektstruktur wird die Ikone-Farbe durch die Farb-Utility auf der Ikone selbst oder auf dem Vorfahren festgelegt:

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

Die Regel für das Symbol liegt in der Ebene `sf.base`. Deshalb lassen sich die Hilfsklassen `color-*` auf das Symbol anwenden. Innerhalb einer Komponente gibt die interne Variable `--sf-icon--color` die Symbolfarbe weiter. Diese Variable ist nicht zur Anpassung im Projekt vorgesehen.

### Markenlogo und eingebettetes SVG

Das Logo und der Markenzeichen in der Überschrift – kein Icon, sondern ein einfarbiger Zeichen, das nach den gleichen Regeln ausgefüllt wird: Die Ausfüllfarbe wird durch die Hilfsprogramme `fill-*` und `stroke-*` ([Ausfüllfarbe](/de/utilities/svg/svg-fill-color/)) direkt auf `<svg>` oder auf dessen Teilen festgelegt, beispielsweise `fill-primary` für ein hervorhebendes Zeichen und `fill-on-surface` für ein neutrales. So ändert sich das Zeichen mit der Thematik.

```html
<a href="/" aria-label="Zu Startseite">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Ein anderer Ansatz besteht darin, `fill="currentColor"` (oder `stroke="currentColor"`) in SVG und die Farb-Utility `color-*` auf dem Zeichen oder auf dem Link um es herum zu verwenden: Das Zeichen übernimmt die Textfarbe.

Ein mehrfarbiges Logo behält seine Markenfarben. Prüfen Sie den Kontrast auf dem jeweiligen Hintergrund in beiden Farbschemata. Für die Farben sozialer Netzwerke stehen [Hilfsklassen für Markenfarben](/de/utilities/svg/svg-fill-brand/) zur Verfügung.

## Siehe auch

- [Transparenz](/de/guide/colour/transparency/) – Stufen der Transparenz von Rollen;
- [Alle Variablen](/de/guide/colour/all-tokens/) – Werte der Rollen in beiden Themen;
- [Kontrast ](/de/guide/colour/contrast/) – Kontrast von Rollen;
- [Fokus](/de/guide/size-and-type/focus/) – Fokusring;
- [Gemeinsame Komponentenoptionen](/de/guide/components/settings/#gemeinsame-einstellungen-der-komponenten): die Einstellungen `scheme` und `status`.
