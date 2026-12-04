---
title: "Einstiegsbereich und Werbeaktion"
description: "Ein Einstiegsbereich erklärt die Website und führt zur Hauptaktion. Eine einzelne Werbeleiste ergänzt die Seite. Bildtexte stehen unter dem Bild oder auf einem lesbaren Hintergrund."
---

# Einstiegsbereich und Werbeaktion

Der erste sichtbare Bereich erklärt, worum es auf der Website geht, und führt zur Hauptaktion. Dafür genügen eine große Überschrift, eine klare Aussage, zwei Schaltflächen und ein dezentes Muster. Innerhalb der Seite kann eine einzelne Werbeleiste ein Angebot hervorheben. Dieses Muster ist für Websites gedacht. In Adminbereichen und Formularen gelten die schlichteren Varianten.

## Beispiel

Die Startseite von simai.io mit einer Werbeleiste unter dem Einstiegsbereich. Schalten Sie „Schlichter Stil“ ein. Das Punktmuster und der Farbverlauf im Text verschwinden, Überschrift und Schaltflächen bleiben sichtbar. Das Schließsymbol blendet die Werbeleiste aus.

:::example {id="recipes/hero-and-promo/overview" label="Startseite von simai.io" preview=sandbox log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Startseite oder Produkt-Landingpage | Einstiegsbereich mit der Überschriftengröße `.title-9` |
| Anmeldung, Registrierung oder Unterseite | Flacherer Einstiegsbereich mit `.title-7` |
| Ein einzelnes Angebot auf einer Seite oder im Adminbereich | Werbeleiste mit getönter Fläche, Symbol, Text, Schaltfläche und Schließsymbol |
| Text zu einem Foto | Bildunterschrift unter dem Foto. Für Text auf dem Foto eignet sich am unteren Rand ein weicher Verlauf oder eine hinterlegte Fläche. |
| Adminbereich, Tabellen und Formulare | Statt der Werbeleiste einen [Hinweis](/de/smart/feedback/alert/) mit `status="info"` verwenden. |

## Varianten

### Anmeldung und Unterseiten

Auf der Anmeldeseite und anderen Unterseiten fällt der Einstiegsbereich flacher aus. Die Überschrift steht zwei Stufen kleiner in `.title-7`.

:::example {id="recipes/hero-and-promo/variants" label="Anmeldung in Larena" preview=sandbox}
:::

### Text auf einem Bild

Die Bildunterschrift steht in der Regel unter dem Bild. Steht Text direkt auf dem Foto, verbessert ein weicher Verlauf am unteren Rand den Kontrast. Bei einem unruhigen Foto mit langer Beschriftung hilft eine hinterlegte Fläche.

:::example {id="recipes/hero-and-promo/variants-2" label="Bildunterschrift und Text auf dem Foto" preview=sandbox}
:::

## Zustände

:::example {id="recipes/hero-and-promo/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Öffnen Sie das erste Beispiel in Smartphone-Breite. `.title-9` verwendet automatisch die für schmale Bildschirme vorgesehene Größe. Die Schaltflächen stehen untereinander und füllen die verfügbare Breite. In der Werbeleiste rutscht die Schaltfläche unter den Text. Das Schließsymbol bleibt in der Ecke.

## Dichte

Der Einstiegsbereich gehört auf Websites und verwendet die normale Dichte. Eine Werbeleiste kann auch im kompakten Larena-Adminbereich stehen. Dann sind Schaltfläche und Schließsymbol eine Stufe kleiner und der Text nimmt weniger Platz ein.

:::example {id="recipes/hero-and-promo/density" label="Normale und kompakte Dichte" preview=sandbox}
:::

## Texte

- Über der Überschrift steht der Produkt- oder Bereichsname, etwa „SIMAI Framework 5“ oder „Larena“.
- Die Überschrift nennt einen konkreten Nutzen, etwa „Websites und Adminbereiche auf einer gemeinsamen Basis“. Der Farbverlauf betont höchstens ein bis drei Wörter.
- Darunter erläutert ein einzelner Satz das Angebot.
- Schaltflächen sagen, was nach dem Klick passiert, etwa „Loslegen“ oder „Dokumentation“.
- Die Werbeleiste enthält ein Angebot und eine Schaltfläche, etwa „Eigene Domain verbinden“ und „Verbinden“. Das Schließsymbol hat den Namen „Angebot ausblenden“.

## Bestandteile

| Teil | Baustein | Einstellung |
|:---|:---|:---|
| Dezentes Punktmuster | Seitengestaltung | Rasterabstand `--sf-space-1`, Primärfarbe auf der Transparenzstufe 24 (im dunklen Theme 32). Zur Mitte hin und hinter dem Text verblassen die Punkte. |
| Zeile über der Überschrift | Text | Kleine Schrift in der Primärfarbe mit mittlerer Strichstärke |
| Überschrift | `h1` mit [Schriftgrößen-Utility](/de/utilities/) | Startseite und Landingpage: `.title-9`. Anmeldung und Unterseiten: `.title-7`. Auf dem Smartphone wählt die Stufe automatisch eine kleinere Schrift. Zeilenumbruch mit `text-wrap: balance`. |
| Farbverlauf im Text | Seitengestaltung | Von der Primärfarbe zu Violett in Ton 50, im dunklen Theme in Ton 80. Gilt bei `data-sf-style="expressive"`. |
| Stil des Einstiegsbereichs | `data-sf-style` am Abschnitt | `expressive` aktiviert Muster und Verlauf. `strict` verwendet den schlichten Stil des Adminbereichs. |
| Schaltflächen | [Schaltfläche](/de/smart/actions/buttons/) | Die Hauptaktion ist gefüllt, die zweite Aktion hat `appearance="outline"`. Abstand 8. |
| Werbeleiste | Fläche `primary-container`, [Schaltfläche](/de/smart/actions/buttons/), [Schließschaltfläche](/de/smart/actions/close/) | Ein Angebot und eine Schaltfläche. Das Schließsymbol blendet die Leiste aus. |
| Text auf einem Foto | [Utility zum Abdunkeln](/de/utilities/background/gradient/) | `gradient-scrim` erzeugt den Verlauf am unteren Rand. `gradient-scrim gradient-scrim-plate` ergänzt eine Fläche. Der Text wird automatisch weiß. |

## Barrierefreiheit

Bedienung per Tastatur:

1. Die Überschrift des Einstiegsbereichs ist das `h1` der Seite. Sie lässt sich über die Überschriftennavigation anspringen. Das Muster trägt `aria-hidden`.
2. Die Tab-Taste führt zu „Loslegen“, „Dokumentation“, „Verbinden“ und zum Schließsymbol.
3. Wird die Werbeleiste ausgeblendet, wandert der Fokus zurück zur Überschrift.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Überschrift | „Websites und Adminbereiche auf einer gemeinsamen Basis, Überschrift Ebene 1“ | `h1`. Der Verlauf ändert den Text nicht. |
| Werbeleiste | Bereich „Angebot“ | `aria-label` am Element `aside` |
| Schließsymbol | „Angebot ausblenden“ | `aria-label` |
| Foto | „Fichtenwald vor Hügeln“ | `role="img"` und `aria-label` |

## Umsetzung

:::example {id="recipes/hero-and-promo/do-dont" label="Lösung und häufiger Fehler" preview=sandbox}
:::

- **Eine Werbeleiste pro Seite.** Mehrere aufeinanderfolgende Leisten wirken wie Werbung und werden leicht übersehen.
- **Bildunterschriften stehen unter dem Bild.** Wenn Text auf dem Foto nötig ist, braucht er einen abgedunkelten Hintergrund.
- **Muster und Verläufe bleiben der Website vorbehalten.** Der Adminbereich verwendet schlichte Komponenten.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Einstiegsbereich und Werbeaktion“, Release ui-1ed6b6c9a040.
Regeln:
1. Die Hauptüberschrift ist ein h1. Startseite und Landingpage verwenden class="title-9"; Anmeldung, Registrierung und Unterseiten verwenden class="title-7". text-wrap: balance.
2. Über der Überschrift steht der Produktname, darunter ein erläuternder Satz. Eine sf-button ist gefüllt, die zweite verwendet appearance="outline". Abstand gap-1/3; auf dem Smartphone stehen beide untereinander und füllen die verfügbare Breite.
3. Der Abschnitt trägt data-sf-style="expressive" oder "strict". Punktmuster und Farbverlauf über ein bis drei Wörter sind der Variante expressive vorbehalten und verwenden Systemwerte (--sf-space-1, Transparenzstufen, Palettentöne). Das Muster trägt aria-hidden. Im Adminbereich den schlichten Stil verwenden.
4. Eine Werbeleiste pro Seite: aside aria-label="Angebot" mit bg primary-container und color on-primary-container, Symbol, Text, eine sf-button size="1/2" und sf-button-close aria-label="Angebot ausblenden". Nach dem Schließen wandert der Fokus zur Überschrift.
5. Die Bildunterschrift steht unter dem Foto. Für weißen Text auf dem Foto class="gradient-scrim" (weicher Verlauf am unteren Rand) oder "gradient-scrim gradient-scrim-plate" (hinterlegte Fläche) verwenden.
6. Die Beispiele verwenden flache Illustrationen. Solange ein Bild lädt, reserviert surface-container eine Fläche im Format 16:9. -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">Websites und Adminbereiche <span class="hero-accent">auf einer gemeinsamen Basis</span></h1>
    <p class="hero-lead">Komponenten, Themes und Rezepte für Larena-Websites, Portale und Dokumentation.</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="Loslegen" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="Dokumentation" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="Angebot">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">Eigene Domain verbinden</p><p class="m-0 text-1/2">Im Business-Tarif kostenlos.</p></div>
  <sf-button size="1/2" text="Verbinden" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="Angebot ausblenden"></sf-button-close>
</aside>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| simai.io | Startseite und Produktseiten |
| Websites mit Larena | Startseite, Landingpages, Anmeldung |
| Larena-Adminbereich | Werbeleiste „Eigene Domain verbinden“ |

## Hinweise

Das dezente Punktmuster gehört zur Seitengestaltung und nutzt wie im Beispiel die Werte des Designsystems.

## Siehe auch

- [Schaltfläche](/de/smart/actions/buttons/) für die Hauptaktion und die zweite Aktion
- [Hinweis](/de/smart/feedback/alert/) für Meldungen im Adminbereich
- [Karte](/de/components/content/card/) für weitere Angebote im Bereich
