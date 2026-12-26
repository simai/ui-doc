---
title: "Testo strutturato"
description: "Titoli e paragrafi conservano il testo in un piccolo albero di segmenti di testo, interruzioni di riga, collegamenti e componenti in linea."
---

# Testo strutturato

Una voce o un paragrafo conservano il suo contenuto come piccolo albero con queste voci:

- Un' esecuzione di testo, `{"type": "text", "value": "…"}`, con opzionale `marks`: `strong`, `em`, `code`, o `strike`.
- Una rottura di linea all'interno di un paragrafo, `{"type": "break"}`, con lo stesso opzionale `marks`.
- Un collegamento, `{"type": "link", "href": "…", "children": [...]}`, i cui figli possono contenere solo il testo esegue e si rompe la linea.
- Un componente in linea, `{"type": "component", "name": "…", "props": {…}}`, come descritto di seguito.

L'esempio seguente definisce un paragrafo con un link in grassetto:

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "Apri il "},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "catalogo", "marks": ["strong"]}]}
]}}
```

Il renderer incorporato produce questo HTML:

```html
<p data-sf-composition-id="lead">Apri il <a href="/catalog/"><strong>catalogo</strong></a></p>
```

- Le marcature producono i tag `<strong>`, `<em>`, `<code>` e `<s>`. Un’interruzione di riga produce `<br>`. I tag si annidano nell’ordine dell’elenco, con la prima marcatura all’interno. Per esempio, `"marks": ["strong", "code"]` produce `<code><strong>…</strong></code>`.
- Un link si rende `<a href="…">` senza classi o attributi aggiuntivi.
- Per impostazione predefinita titoli e paragrafi usano gli stili di testo della pagina senza classi aggiuntive. Soltanto le impostazioni `align` e `hidden` e i modificatori di paragrafo `lead` e `muted` aggiungono classi di utilità. Vedi [Tipi integrati](/it/guide/layouts/introduction/levels/#tipi-integrati).

Il framework sfugge al testo prima del rendering, quindi l'editor non deve accettare HTML arbitrario.

Per gli URL dei collegamenti valgono queste regole.

- Le forme ammesse sono `http`, `https`, `mailto`, `tel`, percorsi relativi e relativi (`/`, `./`, `../`) e identificatori di frammenti a partire da `#`.
- Altre forme producono `unsafe_url`.

La validazione respinge schemi eseguibili e file, riferimenti per network-path come `//host` e URL contenenti backslashe.

Utilizzare il testo strutturato per i capitoli e i paragrafi editi da un autore, un CMS o uno strumento di IA. Il render genera HTML da quella fonte.

## Componenti in linea

A partire da Core 1.10, il testo può contenere componenti in linea: `{"type": "component", "name": "…", "props": {…}}`. Scegliere uno dei quattro nomi supportati e fornire solo i suoi prop dichiarati:

- `badge` accetta `text`, `icon`, `appearance`, `scheme`, `status`, `size` e `compact`.
- `kbd` richiede `text`.
- `icon` richiede `icon` e accetta anche `label`, `size` e `filled`.
- `button` accetta `text`, `icon`, `appearance`, `scheme` e `size`.

```json
{"type": "text", "value": "Premi "},
{"type": "component", "name": "kbd", "props": {"text": "Enter"}}
```

Ogni componente genera l’elemento corrispondente (`<sf-badge>`, `<kbd>`, `<sf-icon>` o `<sf-button>`). I valori delle proprietà vengono sottoposti a escape come testo, così non possono diventare markup o gestori di eventi. La validazione del Document rifiuta le marcature sui componenti, i componenti nei collegamenti, i nomi di componente non supportati, le proprietà non dichiarate e i valori del tipo sbagliato.

Durante la modifica sul posto un componente occupa una sola posizione del cursore. Le frecce lo scavalcano, mentre Backspace o Canc lo eliminano per intero. Il contenuto non è modificabile sul posto. Se incontra una voce sconosciuta, per esempio proveniente da una versione più recente, l’editor la conserva intatta durante le modifiche. La validazione del Document la segnala al salvataggio.

## Contenuti estesi

Il testo strutturato fornisce esempi di testo, link e componenti in linea. Per l'autoria di documenti più lunghi con elenchi, tabelle e note, assemblare [blocchi di contenuto](/it/guide/layouts/content-and-data/content-types/) nella [editor di pagina](/it/sets/editor/editor/).
