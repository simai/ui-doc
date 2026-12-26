---
title: "Componenti"
description: "Ruolo e comandi da tastiera dei componenti smart di SIMAI Framework, con un collegamento alla documentazione sull’accessibilità di ciascuno."
---

# Componenti

Ogni componente smart assegna ruolo, nome accessibile e stati e gestisce l’interazione da tastiera. La tabella riporta le informazioni dichiarate nei descrittori dei componenti della release: il ruolo dell’elemento principale e i tasti a cui risponde. Il nome del componente rimanda alla sezione sull’accessibilità della sua scheda, in inglese, dove trovi anche i dettagli sul nome accessibile, sugli annunci e sulla gestione del focus.

Un trattino nella colonna «Ruolo» indica che il componente si affida alla semantica dei pulsanti, dei campi o degli elenchi che lo compongono.

| Componente | Ruolo | Tasti |
|:---|:---|:---|
| [Editor in linea](/it/smart/editor/inline-editor/#accessibilità) | — | Enter, Escape, Shift+Enter, Mod+B, Mod+I … |
| [Avatar](/it/smart/content/avatar/#accessibilità) | `img` | Tab |
| [Gruppo di avatar](/it/smart/content/avatars/#accessibilità) | `group` | — |
| [Fisarmonica](/it/smart/content/accordion/#accessibilità) | — | Tab, Enter, Space, ArrowUp, ArrowDown, Home, End |
| [Badge](/it/smart/feedback/badges/#accessibilità) | — | — |
| [Pannello laterale](/it/smart/overlays/drawer/#accessibilità) | `dialog` | Tab, Shift+Tab, Escape |
| [Schede](/it/smart/navigation/tabs/#accessibilità) | `tablist` | Tab, Enter, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Ora](/it/smart/content/time/#accessibilità) | `time` | Tab, Escape |
| [Pannello a comparsa](/it/smart/overlays/popover/#accessibilità) | `dialog` | Tab, Enter, Space, Escape |
| [Notifiche temporanee](/it/smart/feedback/toast/#accessibilità) | `status` | Tab |
| [Campo di ricerca con selezione](/it/smart/forms/lookup/#accessibilità) | `combobox` | Tab, Enter, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, Backspace, Delete |
| [Selezione tramite schede](/it/smart/forms/input-choice/#accessibilità) | `radiogroup` | Tab, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight |
| [Selettore del profilo](/it/smart/composite/profile-picker/#accessibilità) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End |
| [Selettore della lingua](/it/smart/navigation/language/#accessibilità) | `radiogroup` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Elenco a discesa](/it/smart/navigation/dropdown/#accessibilità) | `combobox` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End, PageUp, PageDown |
| [Galleria](/it/smart/content/gallery/#accessibilità) | `list` | Tab, Enter, Space |
| [Vista ad albero](/it/smart/navigation/tree/#accessibilità) | `tree` | Tab, Enter, Space, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Caricamento di file](/it/smart/forms/file-upload/#accessibilità) | `button` | Tab, Enter, Space |
| [Modifica](/it/smart/content/change/#accessibilità) | — | Tab, Enter, Space |
| [Controllo di ridimensionamento](/it/smart/overlays/resizer/#accessibilità) | `separator` | Tab, Enter, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown |
| [Icone](/it/smart/content/icons/#accessibilità) | `img` | — |
| [Selettore di data](/it/smart/forms/datepicker/#accessibilità) | `dialog` | Tab, Shift+Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown, Shift+PageUp, Shift+PageDown |
| [Pulsante di chiusura](/it/smart/actions/close/#accessibilità) | `button` | Tab, Enter, Space |
| [Pulsante di copia](/it/smart/actions/copy-button/#accessibilità) | `button` | Tab, Enter, Space |
| [Pulsanti](/it/smart/actions/buttons/#accessibilità) | `button` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown |
| [Pulsanti con icona](/it/smart/actions/icon-buttons/#accessibilità) | `button` | Tab, Enter, Space |
| [Codice di verifica](/it/smart/forms/code-input/#accessibilità) | `group` | Tab, ArrowLeft, ArrowRight, Home, End, Backspace |
| [Prefisso internazionale](/it/smart/forms/country-code/#accessibilità) | `textbox` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, Home, End |
| [Quantità](/it/smart/forms/quantity/#accessibilità) | `spinbutton` | Tab, Enter, Escape, ArrowUp, ArrowDown, Home, End, PageUp, PageDown |
| [Indicatore circolare di avanzamento](/it/smart/feedback/progress-ring/#accessibilità) | `meter` | — |
| [Menu contestuale](/it/smart/navigation/context-menu/#accessibilità) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Flusso di aggiornamenti](/it/smart/content/list-feed/#accessibilità) | `region` | Tab, ArrowUp, ArrowDown, Home, End |
| [Navigazione tra pagine](/it/smart/navigation/pager/#accessibilità) | `navigation` | Tab, Enter, Space, ArrowLeft, ArrowRight, BracketLeft, BracketRight |
| [Procedura guidata](/it/smart/composite/wizard/#accessibilità) | `region` | Tab, Enter, Space, Escape |
| [Menu](/it/smart/navigation/menu/#accessibilità) | `navigation` | Tab, Enter, Space, Escape |
| [Campo di testo multilinea](/it/smart/forms/textarea/#accessibilità) | `textbox` | Tab |
| [Finestra di dialogo modale](/it/smart/overlays/modal/#accessibilità) | `dialog` | Tab, Shift+Tab, Escape |
| [Impostazioni](/it/smart/navigation/settings/#accessibilità) | `menu` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Strumenti di modifica sovrapposti](/it/smart/editor/composition-overlay/#accessibilità) | `tree` | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Sommario](/it/smart/navigation/contents/#accessibilità) | `navigation` | Tab, Enter, Space, Escape |
| [Paginazione](/it/smart/navigation/pagination/#accessibilità) | `navigation` | Tab, Enter, Space |
| [Interruttore](/it/smart/forms/switch/#accessibilità) | `switch` | Tab, Space |
| [Elementi riordinabili](/it/smart/editor/sortable/#accessibilità) | — | Tab, Enter, Space, Escape, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Barra degli avvisi](/it/smart/feedback/alert-bar/#accessibilità) | `region` | Tab, Enter, Space, Escape |
| [Riquadro di un indicatore](/it/smart/content/tile-metric/#accessibilità) | `group` | Tab, Enter, Space |
| [Descrizione a comparsa](/it/smart/feedback/tooltip/#accessibilità) | `tooltip` | — |
| [Pulsante di aiuto](/it/smart/feedback/help-mark/#accessibilità) | `button` | Tab, Enter, Space, Escape |
| [Conferma](/it/smart/actions/confirm/#accessibilità) | `group` | Tab, Enter, Space, Escape |
| [Conferma della modifica](/it/smart/actions/confirm-change/#accessibilità) | `region` | Tab, Enter, Space |
| [Ricerca nel sito](/it/smart/composite/search/#accessibilità) | `dialog` | Tab, Enter, Escape, ArrowUp, ArrowDown, ArrowRight, Mod+K, Mod+Enter, Backspace |
| [Campo immagine](/it/smart/forms/image-field/#accessibilità) | `group` | Tab, Enter, Space |
| [Anteprima di un file](/it/smart/content/file-preview/#accessibilità) | `group` | Tab |
| [Barra di avanzamento](/it/smart/feedback/progress-bar/#accessibilità) | `progressbar` | — |
| [Stato vuoto](/it/smart/feedback/empty-state/#accessibilità) | `status` | Tab |
| [Pulsanti di opzione](/it/smart/forms/radio/#accessibilità) | `radio` | Tab, Space, ArrowUp, ArrowDown |
| [Controllo segmentato](/it/smart/actions/segmented/#accessibilità) | `radiogroup` | Tab, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End |
| [Download di un file](/it/smart/actions/download-file/#accessibilità) | `link` | Tab, Enter, Space |
| [Segnaposto di caricamento](/it/smart/feedback/skeleton/#accessibilità) | — | — |
| [Cursore di intervallo](/it/smart/forms/range-slider/#accessibilità) | `slider` | Tab, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Home, End, PageUp, PageDown |
| [Scorrimento dei contenuti](/it/smart/content/slider/#accessibilità) | `region` | Tab |
| [Indicatore di caricamento](/it/smart/feedback/spinner/#accessibilità) | `status` | — |
| [Elenco](/it/smart/content/list/#accessibilità) | `list` | Tab, Enter, ArrowUp, ArrowDown, Home, End, F2, Shift+F10, ContextMenu |
| [Elenco di descrizioni](/it/smart/content/list-description/#accessibilità) | `group` | Tab, Enter |
| [Link di riferimento](/it/smart/content/reference-link/#accessibilità) | `link` | Tab |
| [Voce di elenco](/it/smart/content/list-item/#accessibilità) | — | Tab, Enter, ArrowUp, ArrowDown, Home, End |
| [Tag](/it/smart/content/tags/#accessibilità) | `button` | Tab, Enter, Space |
| [Campo di testo](/it/smart/forms/inputs/#accessibilità) | `textbox` | Tab |
| [Elementi da esaminare](/it/smart/feedback/list-attention/#accessibilità) | `region` | Tab, Enter, Space |
| [Avviso](/it/smart/feedback/alert/#accessibilità) | `status` | Tab |
| [Casella di controllo](/it/smart/forms/checkbox/#accessibilità) | `checkbox` | Tab, Space |
| [Testo formattato](/it/smart/forms/rich-text/#accessibilità) | `textbox` | Tab, ArrowDown, ArrowLeft, ArrowRight, Home, End, Mod+B, Mod+I, Mod+K … |
| [Percorso di navigazione](/it/smart/navigation/breadcrumbs/#accessibilità) | `navigation` | Tab, Enter |
| [Avanzamento di un’operazione](/it/smart/feedback/progress-run/#accessibilità) | `region` | Tab, Enter, Space |
| [Cronologia](/it/smart/content/list-timeline/#accessibilità) | `list` | Tab, Enter, Space, Escape |
| [Colore](/it/smart/forms/color/#accessibilità) | `group` | Tab, Enter, Space, Escape |
| [Inclusione di un frammento di pagina](/it/smart/content/include/#accessibilità) | — | Tab, Enter, Space |
| [Passaggi](/it/smart/navigation/steps/#accessibilità) | `list` | Tab, Enter, Space |
| [Intestazione del sito](/it/smart/composite/site-header/#accessibilità) | `banner` | Tab, Enter, Space, Escape |
| [Intestazione della pagina](/it/smart/composite/page-header/#accessibilità) | — | Tab, Enter, Space |
| [Scala di avanzamento](/it/smart/feedback/progress-scale/#accessibilità) | `progressbar` | — |

## Significato dei tasti

| Tasto | Azione abituale |
|:---|:---|
| Tab, Shift+Tab | Sposta il focus in avanti o indietro, passando da un componente all’altro. |
| Enter, Space | Attiva, apri o seleziona l’elemento. |
| Escape | Chiude il controllo e riporta il focus sull’elemento che lo aveva aperto. |
| Tasti freccia, Home, End | I tasti freccia spostano il focus all’interno di elenchi, menu e schede. Home ed End portano al primo e all’ultimo elemento. |
| PageUp, PageDown | Avanzano o arretrano di un intervallo più ampio, per esempio un mese nel calendario o una pagina in un elenco. |
| Mod | Indica Cmd su Mac e Ctrl sugli altri sistemi. |
