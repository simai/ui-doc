---
title: "Motore di scorrimento delle diapositive"
description: "Gestisce il passaggio da una diapositiva all’altra con pulsanti, tastiera o trascinamento. È il motore usato da slider e gallerie."
profile: reference
---

# Motore di scorrimento delle diapositive

Swiper è il motore di scorrimento integrato in SIMAI Framework. Sposta una sequenza di diapositive tramite pulsanti, tastiera, trascinamento o chiamate JavaScript. È alla base della galleria del Framework. Il progetto definisce lo stile delle diapositive e il comportamento desiderato. Per una soluzione completa con frecce, punti e avanzamento automatico, usa la [galleria di diapositive](/it/components/overlays-media/slider/).

## Esempio

:::example {id="components/swiper/overview" label="Diapositive"}
:::

## Markup

L’esempio mostra la struttura minima. La radice `swiper` contiene la sequenza `swiper-wrapper`, che a sua volta contiene le diapositive `swiper-slide`.

- `swiper` mostra solo la porzione della sequenza che rientra nella sua larghezza. `swiper-wrapper` dispone le diapositive in fila e si sposta al cambio di diapositiva. Per impostazione predefinita ogni `swiper-slide` occupa l’intera larghezza della radice.
- I controlli di navigazione sono normali pulsanti del Framework. Posizionali dove vuoi nella pagina e passali al motore tramite i parametri. Quando il pulsante non può portare a un’altra diapositiva, riceve `disabled` e la classe `swiper-button-disabled`, assume l’aspetto disabilitato ed esce dall’ordine di tabulazione. Se aveva il focus, questo passa all’altro pulsante.
- Imposta la distanza tra le diapositive in pixel con `spaceBetween`. I margini interni di una diapositiva regolano soltanto lo spazio per il suo contenuto.
- Per attivare lo scorrimento inizializza esplicitamente ogni radice con `new Swiper(root, options)`.

## Varianti

### Numero di diapositive visibili

`slidesPerView` stabilisce quante diapositive mostrare insieme. Con un valore frazionario come 2.2 resta visibile anche un bordo della diapositiva successiva. `breakpoints` modifica i parametri in base alla larghezza minima in pixel indicata da ciascuna chiave. Per impostazione predefinita la larghezza è quella della sequenza (`breakpointsBase: 'container'`). Con `breakpointsBase: 'window'` si misura invece la finestra. Quando la larghezza cambia, il motore rilegge `breakpoints` ed emette gli eventi `breakpoint` e `resize`.

:::example {id="components/swiper/responsive" label="Adattamento alla larghezza"}
:::

## Accessibilità

- Assegna alla radice `role="region"` e un nome accessibile tramite `aria-label`. Aggiungi `tabindex="0"` se attivi il controllo da tastiera.
- Il motore assegna alle diapositive `role="group"` e un nome come «1 / 3». Per personalizzare le etichette usa `a11y.slideLabelMessage` (`{{index}}`, `{{slidesLength}}`), `a11y.itemRoleDescriptionMessage` e `a11y.slideRole`. `update()` ricalcola i nomi alla modifica dell’elenco. Ad esempio, una terza diapositiva appena aggiunta riceve «3 / 3». I nomi assegnati dalla pagina vengono conservati.
- Il motore rende `inert` le diapositive fuori dall’area visibile per escludere collegamenti e pulsanti dall’ordine di tabulazione. Con `a11y: false` la gestione passa interamente al codice chiamante.
- Assegna ai pulsanti nomi accessibili come «Diapositiva precedente» e «Diapositiva successiva».
- Con `keyboard: true`, le frecce sinistra e destra cambiano diapositiva rispettando la direzione di scrittura. `keyboard.el` identifica l’elemento che riceve gli eventi da tastiera, normalmente la sequenza. Quando il focus è in un campo, il campo continua a gestire i tasti.
- Trascina con il mouse, il dito o la penna. Se superi il 15% della larghezza di una diapositiva o fai un gesto rapido, il motore passa alla diapositiva adiacente. Altrimenti torna al punto di partenza. Un gesto verticale fa scorrere la pagina. Dopo il trascinamento il clic viene ignorato. I campi e `.swiper-no-swiping` non avviano il trascinamento.
- Se il sistema richiede di ridurre il movimento, la sequenza raggiunge subito la posizione finale e lo scorrimento automatico rimane fermo.

## JavaScript

`window.Swiper` è il costruttore del motore e diventa disponibile dopo l’esecuzione dello script del componente. Il carosello del Framework ne attende automaticamente il caricamento.

Parametri disponibili

| Parametro | Cosa imposta |
| :--- | :--- |
| `slidesPerView` | Numero di diapositive visibili, 1 per impostazione predefinita. Un valore frazionario mostra parte della diapositiva successiva |
| `spaceBetween` | Spazio tra le diapositive in pixel |
| `breakpoints` | Parametri per larghezza minima della sequenza o della finestra con `breakpointsBase: 'window'` |
| `breakpointsBase` | `container` (predefinito) oppure `window` |
| `allowTouchMove` | `false` disattiva il trascinamento |
| `simulateTouch` | Con `false` puoi trascinare con il dito e la penna, ma il mouse è disattivato |
| `initialSlide` | Indice della prima diapositiva da mostrare, a partire da zero |
| `speed` | Durata della transizione in millisecondi. Il valore predefinito è 300 |
| `loop` | Torna alla prima diapositiva dopo l’ultima |
| `keyboard` | `true` abilita le frecce. `{el}` indica dove ascoltare gli eventi da tastiera |
| `a11y` | Etichette accessibili delle diapositive. Con `false` il motore lascia la gestione dell’accessibilità al chiamante |
| `navigation` | `prevEl`, `nextEl` (elemento o selettore) e `disabledClass` |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass` e `bulletActiveClass` generano un punto per ogni diapositiva. Applica le classi per definire l’aspetto dei punti. `type: 'fraction'` mostra un contatore come «2 / 12». `keyboard: true` rende il gruppo una sola tappa di tabulazione con navigazione tramite frecce, `Home` e `End`. |
| `autoplay` | `{delay}` avanza automaticamente ogni `delay` millisecondi |

L’istanza espone `slideNext()`, `slidePrev()` e `slideTo(index)`. Chiama `update()` dopo aver aggiunto o rimosso diapositive. Offre anche `enable()` e `disable()`, `autoplay.start()` e `autoplay.stop()`. `destroy()` rimuove i gestori e gli stili. Le proprietà `activeIndex` e `slides` restituiscono rispettivamente la diapositiva corrente e l’elenco. `previousIndex` indica la diapositiva visibile prima dell’ultimo cambio. Registra i gestori con `on(name, listener)` per gli eventi `init`, `slideChange`, `transitionEnd`, `autoplayStart`, `autoplayStop`, `breakpoint`, `resize`, `update` e `destroy`. Ogni gestore riceve l’istanza.

Dopo aver modificato l’elenco delle diapositive, chiama `update()` sull’istanza esistente. In questo modo eviti di inizializzare due volte la stessa sequenza.

:::example {id="components/swiper/lifecycle" label="Aggiunta di una diapositiva"}
:::

Come creare un motore con pulsanti di navigazione, spaziatura e numero di diapositive adattato alla larghezza della sequenza

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `swiper` |
| Parti | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Vedi anche

- [Carosello](/it/components/overlays-media/carousel/)
- [Slider di contenuti](/it/components/overlays-media/slider/)
