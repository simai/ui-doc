---
title: "Seitennavigation am Listenende"
description: "Eintragsbereich, Seitengröße und Navigation per Seitenzahl, Eingabefeld, „Weiter“ oder „Mehr anzeigen“."
---

# Seitennavigation am Listenende

Unter einer Liste sehen Nutzer den aktuellen Eintragsbereich und können weitere Einträge aufrufen. Im Adminbereich geben sie eine Seitenzahl ein. Im Katalog verlinken Seitenzahlen auf die jeweilige Seite. Ein Feed bietet „Mehr anzeigen“.

## Beispiel

Wechseln Sie in der Bestellliste mit den Pfeilen oder über das Seitenfeld auf eine andere Seite. Über „Je 20“ ändern Sie die Seitengröße und kehren zur ersten Seite zurück. Mit dem Umschalter über der Liste können Sie die Seitennavigation in Katalog und Feed vergleichen.

:::example {id="recipes/list-bottom/overview" label="Bestellungen" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## Wann einsetzen?

| Liste | Navigation am Listenende |
|:---|:---|
| Tabelle oder Liste im Adminbereich mit bekannter Eintragszahl | Eine Zeile „41–60 von 240 · Je 20 ▾ · ‹ [3] von 12 ›“ mit `field` |
| Katalog, Website-Suche | Verlinkte Seitenzahlen mit `numbers`. Die vom Server erzeugten Links `?page=` funktionieren auch ohne Skript. Bis zu sieben Positionen, auf dem Smartphone fünf |
| Anzahl der Seiten unbekannt | „Zurück / Weiter“ mit `arrows`, `count-known="false"` und `has-next` |
| Der Server liefert Seiten per Cursor ohne letzte Seite | „Zum Anfang · Weiter“ mit `cursor` |
| Feed, E-Mails, Kommentare | „Mehr anzeigen“ mit `more`, mittig in einer eigenen Zeile |
| Detailseite oder Artikel | [Navigation zwischen Dokumenten](/de/smart/navigation/pager/) mit „‹ 3 von 240 ›“ oder „Zurück / Weiter“ |

## Zustände

:::example {id="recipes/list-bottom/states" label="Zustände der Seitennavigation" preview=sandbox}
:::

## Auf dem Smartphone

Öffnen Sie das Beispiel in Smartphone-Breite. Im Adminbereich bilden Eintragsbereich („1–20 von 340“) und Seitengröße („Je 20“) die erste Zeile. Die Seitennavigation steht mittig darunter. Im Katalog bleiben fünf Positionen für Seitenzahlen. „Mehr anzeigen“ steht mittig.

:::example {id="recipes/list-bottom/phone" label="Seitennavigation auf dem Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verwenden Schaltflächen und Seitenfeld die kompakte Stufe 1/2 mit kleineren Abständen. Auf öffentlichen Webseiten bleibt die Standarddichte.

:::example {id="recipes/list-bottom/density" label="Standard und kompakte Dichte" preview=sandbox}
:::

## Texte

- Den Bereich als „41–60 von 240“ angeben.
- Eine Schätzung mit Tilde kennzeichnen, etwa „~12.000“. Über „Anzahl anzeigen“ lässt sich die genaue Zahl abrufen.
- Die Seitengröße als „Je 20“ anzeigen. Das Menü bietet „Je 10“, „Je 20“, „Je 50“ und „Je 100“ an.
- Bei einem Ladefehler die betroffenen Einträge nennen, etwa „20 weitere E-Mails konnten nicht geladen werden“, und „Erneut versuchen“ anbieten.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Eintragsbereich | Text in der Seitenzeile | „41–60 von 240“ in dezenter Farbe mit gleich breiten Ziffern |
| Seitengröße | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="ghost"` und `scheme="on-surface"` mit `menu`. Bei `sf-button-select` zur ersten Seite zurückkehren |
| Seitennavigation | [Pagination](/de/smart/navigation/pagination/) | `appearance` nach Listentyp, dazu `total`, `page-size` und `current`. Bei gesetztem `appearance` zeigt die Komponente den Seitenwechsel. Eintragsbereich und Seitengröße stehen daneben |
| Mehr anzeigen | [Pagination](/de/smart/navigation/pagination/) | `appearance="more"`. Beim Laden `show-more-busy` setzen. Ereignis `sf-pagination-load-more` |
| Keine Treffer | [Leerzustand](/de/smart/feedback/empty-state/) | `kind="nothing-found"`. Die Seitennavigation entfällt |
| Zeile auf dem Smartphone | Seitenlayout | Seitennavigation mittig in einer eigenen Zeile mit `flex-basis: 100%` |

## Barrierefreiheit

Bedienung per Tastatur:

1. Nach dem letzten Eintrag öffnet Enter das Menü „Je 20“. Mit den Pfeiltasten und Enter wählen Nutzer die Seitengröße. Danach folgen „Zum Anfang“, „Zurück“, das Seitenfeld, „Weiter“ und „Zum Ende“.
2. Im Seitenfeld bestätigen Nutzer die Seitenzahl mit Enter. Bei einer ungültigen Zahl übernimmt das Feld wieder die aktuelle Seite.
3. Nach dem Seitenwechsel bleibt der Fokus auf der betätigten Schaltfläche. Nach „Mehr anzeigen“ wechselt er auf die erste neue Zeile.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Seitennavigation | Navigation „Bestellseiten“ | `aria-label` |
| Seitenzahl | „Seite 5, aktuell“ | Pagination |
| Deaktivierte Schaltfläche „Zurück“ | „Vorherige Seite, nicht verfügbar“ | Pagination |
| Seitengröße | „Je 20, Menü“ | Schaltfläche mit `menu` |

## Umsetzung

:::example {id="recipes/list-bottom/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Äußere Schaltflächen deaktivieren.** Die Zeile behält ihre Breite und die Schaltflächen behalten ihre Position.
- **Bei leeren Listen den Leerzustand anzeigen.** Er nennt den nächsten Schritt. „0 von 0“ und deaktivierte Pfeile können entfallen.
- **Katalogseiten verlinken.** Suchmaschinen und Nutzer ohne JavaScript folgen den Links `?page=`.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Seitennavigation am Listenende“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Seitennavigation nach Listentyp wählen: sf-pagination appearance="field" im Adminbereich, "numbers" mit serverseitigen ?page=-Links im Katalog, "arrows" bei unbekannter Anzahl (count-known="false", has-next), "cursor" für Cursor-Pagination, "more" mittig in eigener Zeile für Feeds.
2. Im Adminbereich eine Zeile mit Eintragsbereich („41–60 von 240“), sf-button „Je 20“ (appearance="ghost" scheme="on-surface" und menu) und sf-pagination am Zeilenende verwenden. Die Komponente zeigt bei gesetztem appearance den Seitenwechsel. gap-1/3 für die Abstände verwenden.
3. Auf dem Smartphone Eintragsbereich und „Je 20“ in der ersten Zeile belassen. Seitennavigation mittig darunter setzen (flex-basis: 100%).
4. Bei Änderung der Seitengröße zur ersten Seite zurückkehren. Die äußeren Schaltflächen bei Bedarf deaktivieren.
5. Bei leeren Listen sf-empty-state anzeigen und die Seitennavigation ausblenden. Beim Nachladen show-more-busy setzen. Bei Ladefehlern den betroffenen Inhalt nennen und „Erneut versuchen“ anbieten.
6. Kompakte Dichte im Adminbereich mit data-sf-density="compact" und size="1/2" umsetzen. -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 von 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="Je 20" icon-end="expand_more" menu='[{"id":"20","text":"Je 20"},{"id":"50","text":"Je 50"},{"id":"100","text":"Je 100"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="Bestellseiten"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Larena-Adminbereich | Bestellungen, Seiten und Nutzer mit Seitenfeld oder Cursor-Pagination |
| Websites und Shops mit Larena und Bitrix | Katalog und Suche mit verlinkten Seitenzahlen |
| SIMAI Pro, E-Mail und Chat | E-Mail-Liste mit „Mehr anzeigen“ |

## Hinweise

Die [Datenansicht](/de/sets/view/table/) rendert den Eintragsbereich, die Seitengröße und die Seitennavigation als gemeinsame Zeile. In einer einfachen Liste setzt die Seite diese Teile zusammen. Pagination übernimmt dort den Seitenwechsel.

## Siehe auch

- [Pagination](/de/smart/navigation/pagination/) zu Darstellungen und Einstellungen
- [Navigation zwischen Dokumenten](/de/smart/navigation/pager/) zum Wechsel zwischen Einträgen und Artikeln
- [Datensatzliste](/de/recipes/find/resource-list/) zum Aufbau der gesamten Listenansicht
