---
title: "Erste sichtbare Ansicht einer Seite"
description: "Der Server rendert das Menü sofort. Ladeplatzhalter reservieren Platz für Listen und Kacheln. Eine Schaltfläche zeigt den Status ihrer eigenen Aktion."
---

# Erste sichtbare Ansicht einer Seite

Je nach Verbindung und Datenmenge lädt eine Seite im Adminbereich, in Mail oder im Chat in einem Sekundenbruchteil oder erst nach mehreren Sekunden. Der Seitenaufbau sollte sofort erkennbar sein und seine Position beim Laden behalten. Der Server liefert das Menü mit der ersten Ansicht aus. Platzhalter stehen an der Stelle der späteren Listeneinträge und Kacheln. Eine Schaltfläche, die Daten aktualisiert, zeigt ihren eigenen Ladestatus.

## Beispiel

Wählen Sie die Netzwerkgeschwindigkeit. Das Beispiel simuliert das Laden von „Neuigkeiten“. Das Menü ist von Anfang an sichtbar. Daten ersetzen die Platzhalter für Liste und Kacheln an derselben Stelle. „Aktualisieren“ zeigt den Ladestatus direkt auf der Schaltfläche an.

:::example {id="recipes/first-paint/overview" label="Neuigkeiten" preview=sandbox log="sf-menu-navigate sf-empty-state-action" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Aufbau der Daten ist bekannt, etwa Zeilen, Kacheln und Karten | Platzhalter mit denselben Abmessungen verwenden |
| Laden dauert gelegentlich länger als 0,3 Sekunden | Platzhalter mit der ersten Ansicht anzeigen |
| Daten kommen in mehreren Teilen | Jeden Platzhalter ersetzen, sobald seine Daten vorliegen |
| Server rendert Menü und Kopfzeile | Beide Elemente direkt anzeigen |
| Schaltfläche löst eine Aktion aus | Ladestatus mit `loading` auf der Schaltfläche anzeigen |
| Kleiner Bereich ohne feste Struktur, etwa Dateisymbol oder „Datei wird vorbereitet …“ | Spinner mit Beschriftung verwenden |

Bei einer ganzen Seite oder einem Abschnitt sorgen Platzhalter für einen sichtbaren Aufbau und weniger Layoutsprünge. Ergänzen Sie bei langer Wartezeit eine Zeitangabe.

## Zustände

:::example {id="recipes/first-paint/states" label="Zustände" preview=sandbox}
:::

Dauert das Laden länger als 10 Sekunden, erscheint unter dem Platzhalter ein Hinweis wie „12.400 Einträge werden geladen. Das dauert etwa eine Minute“.

## Auf dem Smartphone

Das Menü lässt sich über eine Schaltfläche öffnen und die Liste füllt die Breite aus. Die Platzhalter bleiben erhalten. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/first-paint/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Die Listen im Adminbereich verwenden die kompakte Dichte. Zeilen mit Platzhaltern übernehmen die Höhe der späteren Einträge.

:::example {id="recipes/first-paint/density" label="Dichte" preview=sandbox}
:::

## Texte

- Ladeplatzhalter vermitteln den Aufbau ohne zusätzliche Beschriftung.
- Ein einzelner Spinner erhält eine kleine, dezente Beschriftung wie „Datei wird vorbereitet …“.
- Bei mehr als 10 Sekunden Wartezeit steht unter dem Platzhalter ein konkreter Hinweis wie „12.400 Einträge werden geladen. Das dauert etwa eine Minute“.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Menü | [Menü](/de/smart/navigation/menu/) | Serverseitig in der ersten Ansicht rendern |
| Ladeplatzhalter für die Liste | [Liste](/de/smart/content/list/) | `loading` setzen. Sobald `items` vorliegen, `loading` entfernen |
| Ladeplatzhalter für eine Kachel | [Skeleton](/de/smart/feedback/skeleton/) | `kind="rounded"`, `width="100%"`, `height` entsprechend der Kachelhöhe (`var(--sf-e1)`) |
| Pulsanimation | [Skeleton](/de/smart/feedback/skeleton/) | `animation="pulse"` ist die Voreinstellung |
| Aktion läuft | [Schaltfläche](/de/smart/actions/buttons/) | `loading` |
| Spinner in kleinem Bereich | [Spinner](/de/smart/feedback/spinner/) | `size="1/2"`, `label` und sichtbare Beschriftung |
| Leerer Zustand und Ladefehler | [Leerzustand](/de/smart/feedback/empty-state/) | `kind="first-use"` oder `kind="error"` |

## Barrierefreiheit

- Der Bereich ist beim Laden als beschäftigt markiert. Ladeplatzhalter sind für den Screenreader verborgen.
- Wenn die Daten eintreffen, bleibt der Fokus an seiner Position und eine zusätzliche Ansage entfällt.
- Die Schaltfläche meldet ihren Ladestatus. Ein Spinner bildet einen Statusbereich mit Beschriftung.
- Bei reduzierter Bewegung in den Systemeinstellungen entfällt die Pulsanimation.

## Umsetzung

:::example {id="recipes/first-paint/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Abmessungen der Daten übernehmen.** Anzahl und Höhe der Platzhalter entsprechen den erwarteten Zeilen.
- **Das Menü serverseitig rendern.** Zeilenplatzhalter für das Menü sind sinnvoll, wenn seine Inhalte separat geladen werden.
- **Ladestatus der Schaltfläche nutzen.** Nutzer sehen den Status direkt am Auslöser.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Erste sichtbare Ansicht einer Seite“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Menü und Kopfzeile serverseitig mit der ersten Ansicht rendern.
2. Liste zuerst als sf-list loading anzeigen. Nach dem Setzen von items loading entfernen.
3. Kacheln und Karten mit sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" an ihrer Position abbilden. Ladebereich mit aria-busy="true", Platzhalter mit aria-hidden versehen.
4. Laufende Aktion mit sf-button loading anzeigen. sf-spinner mit Beschriftung nur in kleinen Bereichen ohne feste Struktur verwenden.
5. Bei mehr als 10 Sekunden unter dem Platzhalter Vorgang und Wartezeit angeben. -->
<sf-menu label="Bereiche des Adminbereichs" appearance="navigation" current="news"></sf-menu>
<div id="tiles" aria-busy="true">
  <div class="news-tile" aria-hidden="true">
    <sf-skeleton kind="text" size="2" width="40%"></sf-skeleton>
    <sf-skeleton kind="text" size="1/2" width="70%"></sf-skeleton>
  </div>
</div>
<sf-list id="news" loading label="Neuigkeiten"></sf-list>
<script type="module">
  const news = document.querySelector('#news');
  const answer = await fetch('/api/news').then((response) => response.json());
  news.items = answer.items;
  news.removeAttribute('loading');
</script>
```

## Einsatzorte

- Larena-Adminbereich mit Abschnitten, Listen und Übersichten.
- Posteingang und Unterhaltungen in SIMAI Pro.

## Hinweise

Listenplatzhalter reservieren keinen Platz für Symbole oder eine zweite Textzeile. Dadurch sind sie etwas niedriger als Einträge mit diesen Elementen.

## Siehe auch

- [Skeleton](/de/smart/feedback/skeleton/) und [Spinner](/de/smart/feedback/spinner/)
- [Leerzustand](/de/recipes/progress/empty-state/)
- [Dateiupload mit Fortschrittsanzeige](/de/recipes/progress/file-upload-progress/)
