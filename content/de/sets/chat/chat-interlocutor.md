---
title: "Gesprächspartnerwahl"
description: "Eine Schaltfläche zeigt den Namen des aktuellen Gesprächspartners. Wählen Sie im Menü eine andere Person, um ein neues Gespräch zu beginnen."
---

# Gesprächspartnerwahl

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

Die Auswahl zeigt den aktuellen Gesprächspartner und ermöglicht einen Wechsel. Die Anwendung liefert die Liste. Die Komponente meldet die Auswahl. Jedes Gespräch gehört zu einem Gesprächspartner. Wenn jemand einen anderen auswählt, bittet die Komponente die Anwendung, ein neues Gespräch zu starten. Platzieren Sie die Auswahl über dem Nachrichtenverlauf, wenn mehrere Gesprächspartner zur Verfügung stehen.

**Komponente aus dem Paket `chat`.** Sie gehört zu [SIMAI Chat](/de/sets/chat/)
(`simai/ui-chat`, npm `@simai-studio/chat)) und steht unter der
[Pro-Lizenz](/de/sets/licence/). Beispiel und Referenz verwenden die Paketausgabe
dieser Website. Das Kennzeichen oben zeigt die Komponentenversion. Alle
Komponentenversionen stehen unter [Paketausgabe](/de/sets/chat/#paketausgabe).

## Beispiel

:::example {id="smart-components/chat-interlocutor/overview" label="Eigene Assistenten und Wissensdatenbanken"}
:::

## Markup

Setzen Sie den aktuellen Gesprächspartner im Tag:
`<sf-chat-interlocutor value="…">`. Die Anwendung übergibt die Liste in
`options`, oder der Server liefert sie als eingebetteten Einstellungsblock
(siehe [Auswahl und neues Gespräch](#auswahl-und-neues-gespräch)).

- `options` enthält die Einträge `[{id, title, kind?}]`. `kind: "knowledge"` kennzeichnet einen Assistenten für eine Wissensdatenbank. `title` ist reiner Text.
- `value` ist die ID des aktuellen Gesprächspartners. Die Anwendung legt den Wert fest, sobald das neue Gespräch bereit ist.

## Varianten

### Assistenten und Wissensdatenbanken

Eigene Assistenten erscheinen zuerst. Wenn beide Gruppen vertreten sind,
stehen die Assistenten für Wissensdatenbanken unter einer eigenen
Überschrift. Ab acht Gesprächspartnern bietet das Menü eine Suche.

:::example {id="smart-components/chat-interlocutor/knowledge" label="Menü mit zwei Gruppen"}
:::

## Zustände

### Nur ein Gesprächspartner

Bei einem einzigen Gesprächspartner zeigt die Schaltfläche nur dessen
Namen. Sie ist inaktiv, hat weder `aria-haspopup` noch `aria-expanded`
und zeigt keinen Pfeil. `open` wird mit dem Grund `single` abgelehnt.

:::example {id="smart-components/chat-interlocutor/single" label="Nur ein Gesprächspartner"}
:::

## Verwendung

### Auswahl und neues Gespräch

Die erneute Auswahl des aktuellen Gesprächspartners löst kein Ereignis
aus. Nach `sf-chat-interlocutor-select` beginnt die Anwendung das neue
Gespräch und setzt `value`.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "Mein Assistent"},
                 {"id": "shop", "title": "Shop-Support", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

Wenn der Server den bisherigen Gesprächspartner nicht mehr auflistet,
erscheint der Ersatzname „Assistent“. `setOptions(options)` entspricht der
Eigenschaft `options`, `open()` dem Öffnen über die Schaltfläche.

### Aussehen

Die öffentlichen Variablen sind `--sf-chat-interlocutor-color`,
`--sf-chat-interlocutor-icon-color`,
`--sf-chat-interlocutor-hover-background-color`,
`--sf-chat-interlocutor-radius` und `--sf-chat-interlocutor-height`.

## Barrierefreiheit

- Die Schaltfläche trägt von Anfang an `aria-haspopup="menu"` und `aria-expanded`. Ihr Name lautet „Assistent: &lt;Name&gt;“. Eine ausgeblendete Beschreibung erläutert, dass der Wechsel ein neues Gespräch beginnt.
- Die Menüeinträge sind Auswahloptionen, von denen jeweils eine aktiv ist. Das [Kontextmenü](/de/smart/navigation/context-menu/) unterstützt Pfeiltasten, Pos1, Ende und Buchstabeneingabe. Escape bringt den Fokus zurück zur Schaltfläche.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente in `chat-1b76c55e12c8`
für Framework `ui-22467e65a6a9`. Er wird mit der Paketausgabe aktualisiert.
Ändern Sie Beschreibungen im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-interlocutor>` |
| Zweck | Zeigt die vom Server bereitgestellten Gesprächspartner im Kontextmenü von SIMAI Framework. Der aktuelle Eintrag ist markiert. Bei einem Wechsel beginnt die Anwendung ein neues Gespräch. Ist nur ein Eintrag vorhanden, ist die Auswahl inaktiv. |
| Vertrag | `smart.chat-interlocutor`, Version `1.0.9` |
| Paket | `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |

### Attribute

- `template` — `string`, Standard und einziger Wert `default`. Name der integrierten Rendervorlage.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen am gerenderten Element.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `value` — `string`, standardmäßig leer. Aktueller Gesprächspartner. Bei der Wahl eines anderen Eintrags sendet die Komponente `select {id}`. Die Anwendung setzt den zurückgemeldeten Wert, wenn das neue Gespräch bereit ist.
- `options` — `array` aus `object`, Standard `[]`. Gesprächspartner aus `bootstrap.interlocutors` als Eigenschaft oder eingebetteter JSON-Block. Ab acht Einträgen erscheint eine Suche.

### Methoden

- `setOptions(args: object)` — gibt `object` zurück. Setzt die Gesprächspartner wie die Eigenschaft `options` (Aktion `set-options`). Einträge mit `kind: knowledge` erscheinen unter einer eigenen Überschrift. Ab acht Einträgen erscheint eine Suche.
- `open()` — gibt `object` zurück. Öffnet das Menü wie ein Klick auf die Schaltfläche. Bei weniger als zwei Gesprächspartnern wird `single` zurückgegeben.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-chat-interlocutor-select` — `detail`: `{ id: any }`. Ein anderer Gesprächspartner wurde ausgewählt. Die Anwendung beginnt ein neues Gespräch und setzt `value`.

### Barrierefreiheit

- Rolle: Schaltfläche (`button`).
- Barrierefreier Name: intern vergeben.
- Tasten: `Tab`, `Enter` und `Space`.
- Fokus: Die Schaltfläche trägt `aria-haspopup` und `aria-expanded`. Sie heißt „Assistent: &lt;Name&gt;“. Ihr zugänglicher Hinweis erklärt den Wechsel bereits vor dem Öffnen. Das Menü `sf-menu-context` von SIMAI Framework markiert eine Auswahloption und bietet eine eigene Tastatursteuerung. Bei nur einem Gesprächspartner ist die Schaltfläche inaktiv und hat weder `aria-haspopup` noch `aria-expanded` oder die Beschreibung.

### Minimales Markup

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### Quelle

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## Siehe auch

- [Chatfenster](/de/sets/chat/chat-window/) — enthält die Gesprächspartnerwahl.
- [Gesprächsliste](/de/sets/chat/chat-threads/) — zeigt die Unterhaltungen.
- [Kontextmenü](/de/smart/navigation/context-menu/) — öffnet die Auswahl.
