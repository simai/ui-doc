---
title: "Einstellungsformular"
description: "Einstellungen eines Datensatzes oder einer Anwendung in Karten mit beschrifteten Feldern und einer gemeinsamen Speichern-Schaltfläche."
---

# Einstellungsformular

Auf dieser Seite ändern Nutzer die Einstellungen einer Website, eines Projekts oder ihres Profils. Jeder inhaltliche Abschnitt hat eine Karte mit eigener Überschrift. „Speichern“ und „Abbrechen“ stehen unter dem letzten Abschnitt. Fehler erscheinen am jeweiligen Feld. Eine Meldung in der Ecke bestätigt das Speichern.

## Beispiel

Löschen Sie den Namen und klicken Sie auf „Speichern“. Am Feld erscheint ein Fehler und der Fokus springt dorthin. Geben Sie einen Namen ein und speichern Sie. In der Ecke erscheint die Erfolgsmeldung. „Abbrechen“ stellt die ursprünglichen Werte wieder her.

:::example {id="recipes/settings-form/overview" label="Website-Einstellungen" preview=sandbox log="change" log_console=true log_open=false}
:::

## Wann einsetzen?

- Es gibt mehr als fünf oder sechs Einstellungen, die sich in verständliche Gruppen aufteilen lassen.
- Mehrere Änderungen sollen zusammen über eine Schaltfläche übernommen werden.

Ein oder zwei sofort wirksame Einstellungen passen als Schalter direkt auf die Seite, ohne „Speichern“. Optionen zur Ansicht, etwa Dichte, Spalten und Sortierung, gehören ins [Einstellungsmenü](/de/smart/navigation/settings/). Ein kurzes Formular mit zwei oder drei Feldern passt in einen Dialog.
Wie Website-Werte aus der Ebene „Alle Websites“ übernommen werden, zeigt das Rezept [Einstellungen im Adminbereich](/de/recipes/edit/admin-settings/).

## Zustände

Nach „Speichern“ erklären Feldfehler, was korrigiert werden muss. Während des Speicherns zeigt die Schaltfläche die laufende Verarbeitung und nimmt keine weitere Anfrage an. Bei Erfolg erscheint eine kurze Bestätigung. Wenn das Speichern scheitert, bleiben die Eingaben im Formular und die Meldung bietet „Erneut versuchen“ an.

:::example {id="recipes/settings-form/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Die Abschnitte stehen untereinander, die Felder füllen die Breite und ihre Beschriftungen stehen darüber. „Speichern“ und „Abbrechen“ teilen sich eine Zeile unterhalb des Formulars. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/settings-form/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Einstellungen im Adminbereich verwenden kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert Felder, Kontrollkästchen und Schaltflächen um eine Stufe.

:::example {id="recipes/settings-form/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Titel und Pfad | [Seitenüberschrift](/de/smart/composite/page-header/) | `heading`. Der Pfad führt über den Datensatz, zu dem die Einstellungen gehören. |
| Abschnitt | [Karte](/de/components/content/card/) | `section.sf-card` mit `h2`. Abstand zwischen Karten über `gap-3`. Innenabstände stammen von der Karte. Formularbreite bis `max-w-h0`. |
| Textfelder | [Textfeld](/de/smart/forms/inputs/), [mehrzeiliges Textfeld](/de/smart/forms/textarea/) | `label` oberhalb des Felds, `hint` als Erklärung, `required` und `error-message` für Pflichtfelder. |
| Genau eine Option wählen | [Optionsfelder](/de/smart/forms/radio/) | `fieldset` mit `legend`, je Option eine `description`. |
| Aktivieren und deaktivieren | [Kontrollkästchen](/de/smart/forms/checkbox/) | `label` und `description`. Kontrollkästchen übernehmen Änderungen beim Speichern des Formulars. Schalter wirken sofort. |
| Teile einer Angabe | [Textfeld](/de/smart/forms/inputs/) | Ort und Postleitzahl stehen in einer Zeile mit `flex flex-wrap gap-1`. Die Feldcontainer bestimmen die Breite: Postleitzahl `w-e6`, Ort `flex-auto w-f6`. |
| Formularaktionen | [Schaltfläche](/de/smart/actions/buttons/) | „Speichern“ mit `native-type="submit"` in der Standarddarstellung. „Abbrechen“ mit `native-type="reset"`, `appearance="ghost"` und `scheme="on-surface"`. |
| Ergebnis | [Benachrichtigung](/de/smart/feedback/toast/) | `status="success"`, `duration="5000"` im Container mit `role="status"` in der Ecke. |

## Barrierefreiheit

- Jedes Feld hat eine sichtbare Beschriftung. Hinweise und Fehlertexte sind mit dem Feld verknüpft und werden zusammen mit ihm vorgelesen.
- Bei einem fehlgeschlagenen Speicherversuch wandert der Fokus zum ersten fehlerhaften Feld.
- Die Optionsgruppe „Wer kann die Website sehen?“ ist ein `fieldset` mit `legend`.
- Der Screenreader meldet „Einstellungen gespeichert“.
- Mit Tab erreichen Sie die Felder in der Reihenfolge der Abschnitte, danach „Speichern“ und „Abbrechen“.

## Umsetzung

:::example {id="recipes/settings-form/do-dont" label="Lösung und häufiger Fehler"}
:::

- **„Abbrechen“ zurückhaltend darstellen.** Rot steht für zerstörerische oder nicht umkehrbare Aktionen. „Abbrechen“ kommt ohne Füllung aus.
- **Den Fehler am Feld anzeigen.** Der Text darunter erklärt, was zu tun ist. Ein allgemeiner Hinweis über dem Formular verrät nicht, welches Feld korrigiert werden muss.
- **Beschriftung über das Feld setzen.** Sie bleibt auch während der Eingabe sichtbar. Im Feld steht nur ein Beispiel für das Eingabeformat.
- **Eine Speichern-Schaltfläche pro Formular.** Eine Schaltfläche in jeder Karte lässt offen, welche Änderungen übernommen wurden.
- **Textfelder mit Umrandung verwenden.** Gefüllte Felder sind für Suche und Filter oberhalb von Tabellen vorgesehen. Auf einer grauen Fläche stehen die Felder in einer Abschnittskarte. Siehe [Formulare: Hintergrund und Gruppierung](/de/guide/colour/forms/).

Dieselben Einstellungen benötigen in einem Seitenpanel keine inneren Karten. Überschriften und Trennlinien gliedern die Gruppen, wie im Rezept [Filter in einem Seitenpanel](/de/recipes/find/filter-drawer/). Auf dem Smartphone stehen Ort und Postleitzahl untereinander. Die Schaltflächen folgen am Formularende.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Einstellungsformular“, Release ui-1ed6b6c9a040.
Regeln:
1. Wurzelelement des Adminbereichs mit data-sf-density="compact". sf-header-page nutzen, der Pfad führt über den Datensatz.
2. Formularspalte max-w-h0. Jeder Abschnitt ist section.sf-card mit h2 class="m-0 text-1 weight-medium".
3. label oberhalb des Felds, placeholder für das Eingabeformat, hint für Erklärungen. Standardfelder mit Umrandung statt appearance="filled". Zusammengehörige Felder in flex flex-wrap gap-1. Postleitzahl in div class="w-e6", Ort in div class="flex-auto w-f6".
4. Pflichtfelder mit required und error-message. Bei Fehlern invalid setzen und das Feld fokussieren. Kein allgemeiner Fehlerhinweis über dem Formular.
5. Genau eine Auswahl: sf-radio in fieldset mit legend. Zum Aktivieren und Deaktivieren sf-checkbox mit label und description. sf-switch wirkt sofort und passt nicht zu einem Formular mit „Speichern“.
6. Ein Satz Aktionen unter dem letzten Abschnitt: sf-button native-type="submit" text="Speichern" im Standardstil und sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Abbrechen".
7. Bei Erfolg sf-toast status="success" icon="check_circle" duration="5000" in einem Container mit role="status" in der Ecke anzeigen. -->
<div data-sf-density="compact">
  <sf-header-page heading="Website-Einstellungen">
    <sf-breadcrumbs slot="path" aria-label="Seitenpfad" items='[{"label":"Websites","href":"/sites/"},{"label":"Shop „Nordwind“","href":"/sites/s1/"},{"label":"Einstellungen"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">Allgemein</h2>
      <sf-input id="settings-name" name="name" label="Name der Website" required error-message="Geben Sie einen Namen ein"></sf-input>
      <sf-input name="domain" label="Adresse" input-type="url" placeholder="https://example.de" hint="Unter dieser Adresse erreichen Besucher die Website."></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">Zugriff</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">Wer kann die Website sehen?</legend>
        <sf-radio name="access" value="all" label="Alle Besucher" checked></sf-radio>
        <sf-radio name="access" value="link" label="Nur über den Link" description="Die Website erscheint nicht in Suchmaschinen."></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="In Suchmaschinen anzeigen" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">Postanschrift</h2>
      <sf-input name="street" label="Straße, Hausnummer"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="Ort"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="Postleitzahl" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="Speichern"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Abbrechen"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'Einstellungen gespeichert');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## Siehe auch

- [Datensatzkarte](/de/recipes/edit/record-card/) zum Öffnen der Einstellungen
- [Löschen](/de/recipes/remove/delete/) für kritische Aktionen wie das Löschen der Website oder Zurücksetzen von Daten
