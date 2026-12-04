---
title: "Utilità e componenti"
description: "Quando usare le utilità, quando creare un componente e come i livelli della cascata determinano il risultato."
---

# Utilità e componenti

Questa pagina spiega come si dividono le responsabilità tra utilità e componenti e raccoglie le regole da tenere presenti quando controlli il markup.

## Ruoli di utilità e componenti

Utilità e componenti si completano. Per scegliere tra un'utilità, un componente o una regola CSS del progetto, considera quali proprietà il componente gestisce già.

### Come la cascata governa geometria e colori

I livelli della cascata sono ordinati così: `sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states`. Il livello geometrico `sf.components` segue `sf.utilities` e prevale sulle utilità indipendentemente dalla specificità del selettore. Riempimento, bordo e colore del componente appartengono invece a `sf.paint`, che precede le utilità. Consulta [Livelli della cascata](/it/guide/colour/cascade-layers/).

In pratica, **un'utilità può cambiare il colore di un componente, mentre le dimensioni definite dal componente hanno la precedenza**. Con `sf-card bg-success-container` ottieni una scheda verde. Se `sf-button` definisce il proprio padding, `p-4` non lo modifica. Per personalizzare il componente usa le impostazioni (`size`, `appearance`, `scheme`) o i token condivisi. Consulta [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design). Non serve aumentare la specificità o aggiungere altre utilità.

Anche dentro `sf-button`, la classe `sr-only` nasconde visivamente l’etichetta. La dichiarazione `position: absolute !important` ha la precedenza su `position: relative` nella regola `.sf-button > *`. Il testo continua a fornire il nome accessibile del pulsante. Se il pulsante è privo di etichetta testuale, assegna un nome con `aria-label`.

Sul componente puoi usare utilità per le proprietà che esso non assegna, come il margine esterno, la larghezza nel layout, la posizione nella griglia o la visibilità ai diversi breakpoint.

```html
<button type="submit" class="sf-button sf-button--default sf-button--primary sf-button--size-1 m-top-2 w-full md:w-fit">
  <span class="sf-button-text-container">Invia</span>
</button>
```

### Quando usare le utilità e quando un componente

Scegli le **utilità** quando:

- devi disporre gli elementi e stabilirne spaziatura e allineamento;
- l'aspetto compare una o due volte e non ha una struttura stabile;
- devi adattare un blocco esistente al suo spazio nella pagina.

Scegli un **componente** quando:

- la stessa struttura con le stesse classi ricorre nel progetto e ogni copia richiederebbe la stessa modifica;
- l'elemento ha varianti come `size`, `appearance` o `status` che devono cambiare in modo coerente;
- occorrono stati non coperti dalle utilità, ad esempio hover solo sui grandi schermi, una parte che segue lo stato del genitore o un'animazione di apertura;
- serve un comportamento interattivo: in questo caso usa un [componente Smart](/it/guide/smart-components/).

Se trovi la stessa sequenza di dieci utilità in tre punti, valuta di estrarre un componente.

### CSS del progetto

Le utilità non coprono tutte le esigenze. Se nessuna fornisce il valore necessario, scrivi una regola del progetto usando i token del sistema. Cerca prima un token semantico adatto, poi un primitivo della scala (ad esempio `--sf-c2`), infine un token del progetto che faccia riferimento a un token di sistema. Vedi [Ordine di scelta](/it/guide/size-and-type/scales/#ordine-di-scelta). Evita valori arbitrari in pixel.

Scrivi le regole in un livello della cascata riservato al progetto (vedi [Come ridefinire gli stili](/it/guide/colour/cascade-layers/#come-sovrascrivere-i-valori)). Per modificare l'aspetto dei componenti del Framework usa i token condivisi anziché sovrascriverne le classi. Consulta [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design).

**Vedi anche:** [Livelli della cascata](/it/guide/colour/cascade-layers/), [Impostazioni condivise dei componenti](/it/guide/components/settings/#impostazioni-comuni-ai-componenti), [Componenti del progetto o utilità](/it/guide/components/examples-and-project/#componente-di-progetto-o-utility) e [Componenti Smart](/it/guide/smart-components/).

## Regole da applicare

Per controllare il markup, ripercorri le regole di questa parte:

1. Ogni utilità assegna una proprietà. Combina più utilità per ottenere l'aspetto desiderato.
2. Le utilità non hanno il prefisso `sf-`; le classi dei componenti lo usano.
3. Leggi il nome da sinistra a destra: condizione, limite, proprietà, parametro e valore. Il segno meno precede l'intera classe.
4. Per padding, margini e intervalli usa la scala `0`, `1/4`, `1/3`, `1/2`, da `1` a `8`. Riserva i valori assoluti da `a0` a `i9` alle dimensioni fisse.
5. Per i colori dell'interfaccia usa i ruoli; riserva la palette agli elementi decorativi.
6. Usa i lati logici `inline-start` e `inline-end` e gli allineamenti `start` e `end`.
7. Definisci prima il layout di base senza condizioni, poi le modifiche per gli schermi più larghi. Usa i breakpoint per i cambiamenti strutturali.
8. Per l'indicatore del focus usa `focus-visible:`, che distingue la navigazione da tastiera dal semplice `focus:`.
9. Per un blocco inserito in regioni diverse, usa le condizioni del contenitore `cq-*` affinché si adatti allo spazio disponibile.
10. Inserisci Flex, la direzione in colonna e l'allineamento nel markup: il componente non definisce da solo la disposizione delle proprie parti.
11. Puoi cambiare il colore di un componente con un'utilità. Per la geometria definita dal componente usa le sue impostazioni o i token del tema.
12. Controlla i nomi nel riferimento delle utilità prima di usarli.

## Vedi anche

- I valori vengono dai token e dalle scale descritti in [Token, colori e temi](/it/guide/colour/) e [Dimensioni, spaziatura, testo e forma](/it/guide/size-and-type/). Vedi [Token di design](/it/guide/colour/design-tokens/), [Livelli proporzionali](/it/guide/size-and-type/scales/#livelli-proporzionali) e [Scala di spaziatura](/it/guide/size-and-type/spacing/#scala-delle-spaziature). Le utilità rendono questi valori disponibili nel markup.
- Per Loader, distribuzione e piano delle risorse bloccato consulta [Come funziona il Loader](/it/guide/connection/loader/).
- Per classi, impostazioni e modificatori consulta [Anatomia di un componente](/it/guide/components/what-is/#anatomia-radice-parti-modificatori-e-stati) e [Impostazioni condivise dei componenti](/it/guide/components/settings/#impostazioni-comuni-ai-componenti).
- [Layout e composizione](/it/guide/layouts/) mostra come assemblare pagine complete da regioni e blocchi usando le utilità di layout.
- Per la verifica dei layout e i criteri di qualità consulta [Principi di qualità del Framework](/it/guide/standards/quality-principles/) e [Come viene verificato il Framework](/it/guide/standards/framework-checks/).
