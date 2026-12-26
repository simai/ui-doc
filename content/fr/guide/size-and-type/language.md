---
title: "Langue de l’interface"
description: "Définissez la langue des messages, des libellés par défaut et des noms accessibles dans le HTML ou avec l’API de langue."
---

# Langue de l’interface

Les composants Framework fournissent des noms accessibles pour les boutons, les étiquettes par défaut, les conseils de clavier et les messages. Cette page explique comment les composants choisissent la langue pour ces chaînes.

## Règle

Les composants utilisent la **langue de page** lorsqu'ils ont une traduction et **l'anglais** comme repli. Cette règle s'applique aux chaînes de composants qui se fournissent eux-mêmes.

Tous les composants déterminent le langage dans le même ordre :

> `lang` le plus proche ci-dessous `<html>` → langue sélectionnée avec `SF.language.use()` → document `lang` → anglais.

La recherche de l’attribut `lang` le plus proche remonte jusqu’aux éléments contenant le composant, même au-delà des limites du DOM fantôme. Une zone ayant son propre `lang` utilise cette langue. Ailleurs, un choix explicite de langue prime sur la langue du document. En l’absence de l’un comme de l’autre, le composant utilise l’anglais. Tous les composants d’une page suivent cette même règle.

```html
<html lang="fr">
  …
  <sf-tag closable text="T3.pdf"></sf-tag>
  <!-- le nom du bouton de suppression est fourni par le dictionnaire français -->
</html>
```

Le `kind` par défaut pour `sf-tag` est `checkbox`. L'attribut `closable` ajoute un bouton de suppression.

Définissez la langue d'une seule région avec son propre attribut :

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- le champ et les noms de pays sont en anglais -->
</section>
```

## Ordre de recherche des messages

Pour chaque message, le composant utilise la première correspondance :

1. Un attribut composant. Une étiquette explicitement fournie apparaît exactement comme écrite, dans n'importe quelle langue.
2. Un message de projet enregistré pour la langue sélectionnée (voir [Enregistrer une langue et la sélectionner explicitement](#enregistrer-une-langue-et-la-sélectionner-explicitement)).
3. Un message du pack de framework pour cette langue, ou le message intégré du composant pour l'anglais. Voir [Format des fichiers de langue](/fr/guide/size-and-type/language-file/).
4. Répéter les étapes 2 et 3 pour la langue de base d'une région régionale, comme `pt` pour `pt-BR`.
5. Répéter les étapes 2 et 3 pour l'anglais.
6. Affiche la clé elle-même afin que les messages manquants soient visibles.

Un message manquant dans les traductions du projet revient donc à l'anglais.

## Enregistrer une langue et la sélectionner explicitement

Ajouter les traductions manquantes dans le code du projet :

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // sélectionnez explicitement la langue pour toute la page
SF.language.use(null);   // effacer le choix explicite et suivre de nouveau l’attribut lang
```

- `SF.language.register(component, code, words)` ajoute des messages pour un composant. `registerAll(code, byComponent)` les ajoute pour plusieurs. Les nouvelles entrées fusionnent avec les entrées existantes. Passez `null` pour `words` pour supprimer les entrées enregistrées de ce composant pour la langue. Utilisez les clés du fichier de langue composant, comme `show-more-text` ou `pages-label`. Voir [Composants et clés](/fr/guide/size-and-type/language-file/#composants-et-clés).
- `SF.language.use(code)` change de langue sans recharger la page. Les composants intelligents s’affichent de nouveau et Core met à jour `lang` sur `<html>`. Le navigateur, les technologies d’assistance et les styles `:lang()` voient ainsi la même langue. Le premier rendu dépend du balisage initial. Le code choisi, région comprise, détermine aussi les formats. Par exemple, le calendrier de `sf-input-date` obtient les noms des mois et des jours auprès de `Intl`. Selon les données linguistiques du navigateur, `ar` peut afficher l’année en chiffres latins et `ar-EG` en chiffres arabo-indiens. Pour un code sans région, `Intl` détermine les paramètres régionaux par défaut, par exemple `en-US` pour `en`. L’attribut `locale` propre au composant reste prioritaire.
- `SF.language.use(null)` efface la sélection explicite, restaure le document original `lang` et rend les composants en utilisant le `lang` le plus proche applicable.
- `SF.language.current(node)` renvoie la langue active avec sa région, par exemple `ru-ru`. Sans argument, la fonction renvoie la langue du document. `known(component)` énumère les langues enregistrées par le projet pour un composant et `components()` les composants disposant de messages enregistrés. `onChange(listener)` abonne une fonction d’écoute aux changements de langue ou de messages et renvoie une fonction de désabonnement.
- `SF.language.forget()` supprime tous les messages enregistrés et supprime la sélection explicite de la langue.

Les éléments du projet peuvent appliquer les mêmes règles. `SF.pageLanguage(node)` renvoie la langue du nœud sans sa région. `SF.pageText(dictionary, key, node, component?)` recherche le message dans un dictionnaire tel que `{ en: { key: '…' }, ru: { key: '…' } }`. Si l’entrée manque, la recherche passe à la langue de base puis à l’anglais, et affiche enfin la clé elle-même. Pour les messages enregistrés avec `SF.language`, `pageText` identifie le composant par son nom de balise. Le quatrième argument facultatif, `component`, permet d’indiquer ce nom explicitement.

Un sélecteur de langue de page appelle `SF.language.use()` pour sélectionner la langue et mettre à jour le `lang` du document. Définissez `dir` séparément pour la direction d'écriture :

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // libellés, formats et attribut lang du document
  document.documentElement.dir = direction;   // direction d'écriture
}

switchLanguage('ar', 'rtl');
```

Le framework ne persiste pas la sélection de langue dans un cookie ou un stockage de navigateur comme il le fait pour le thème (`sf-theme`). Pour conserver le choix, enregistrez-le dans votre projet et restaurez-le avant que `core.js` ne fonctionne. Un script en ligne peut définir `lang` et `dir` sur `<html>` de sorte que le premier rendu utilise déjà la langue sauvegardée.

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

Enregistrez la sélection du commutateur dans le même format avec `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))`. Après la restauration, appelez `SF.language.use()` si une sélection spécifique à une région est nécessaire pour le formatage du calendrier ou des numéros. L'API est disponible dès que `core.js` termine son exécution.

Un attribut explicite gagne dans le [ordre de recherche de message](#ordre-de-recherche-des-messages). Mise à jour des valeurs `aria-label` fournies par l'auteur et d'autres étiquettes vous attribuent lors de la commutation de langues.

### Exemple de changement de langue

Le [Choix de langue](/fr/smart/navigation/language/) (`sf-language`) affiche le code actif dans un bouton. Son menu présente le nom de chaque langue dans sa propre écriture, une URL par langue et un indicateur des pages à traduire. Il mémorise le choix, appelle `SF.language.use()` et règle `dir` pour les langues écrites de droite à gauche. L’exemple suivant construit un sélecteur à la main pour illustrer ces opérations.

Changer entre les trois langues. Pour l'arabe, l'exemple enregistre les messages pour la pagination et les balises et définit `dir="rtl"`. Les messages non traduits restent en anglais. La dernière ligne montre la langue active et le nom accessible du bouton de suppression de l'étiquette.

:::example {id="guide/language-switch" label="Changer le langage de l'interface"}
:::

Observez le comportement suivant :

- **Core fournit `SF.language`, `SF.pageLanguage`, et `SF.pageText`.** Tous les trois fonctionnent immédiatement après que `core.js` exécute, y compris sur une page sans éléments intelligents. Voir [Événements Loader](/fr/guide/connection/loader/#événements-du-chargeur). Enregistrer les messages après le premier rendu met également à jour les composants.
- **Tous les éléments intelligents répondent aux changements de langue.** Cela inclut des composants de projet étendant `SF.smart.SfBaseElement`. La classe de base les abonne à `SF.language.onChange`.
- **Les composants observent `lang`.** L’appel à `use()` définit l’attribut sur `<html>`. Une modification de `lang` sur le document ou sur une zone entraîne un nouveau rendu de ses composants, sans rechargement. L’attribut `lang` propre à la zone prime sur le choix explicite de la page. `SF.pageLanguage()` et `SF.pageText()` respectent ce choix.
- **Définir séparément la direction d'écriture** en utilisant `dir`. Voir [Début et fin de ligne](/fr/guide/size-and-type/directions/#début-et-fin-de-ligne).
- **Recherchez la clé de dictionnaire séparément du nom de l'attribut.** Le bouton de suppression `sf-tag` utilise l'attribut `close-label`, mais sa clé de dictionnaire est `remove`. Une clé non reconnue n'a aucun effet, et le composant suit la [ordre de recherche normal](#ordre-de-recherche-des-messages).

**Clés de dictionnaire de composants.** Enregistrer les messages sous le nom de tag. Le [modal en classe](/fr/components/overlays-media/modal/) partage le dictionnaire `sf-modal` avec `<sf-modal>`, donc un enregistrement traduit les deux.

| Composant | Clé | Message intégré (`en`) | Message du dictionnaire français |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | Fermer l’alerte |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | Fil d’Ariane |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | Afficher les niveaux masqués |
| `sf-drawer` | `close-label` | Close drawer | Fermer le panneau |
| `sf-drawer` | `handle-label` | Resize the panel | Redimensionner le panneau |
| `sf-drawer` | `back-label` | Back | Retour |
| `sf-file-preview` | `aria-label` | File | Fichier |
| `sf-file-preview` | `error-text` | Not uploaded | Non envoyé |
| `sf-file-preview` | `retry-text` | Retry | Réessayer |
| `sf-file-preview` | `delete-text` | Delete | Supprimer |
| `sf-file-preview` | `viewer-previous` | Previous file | Fichier précédent |
| `sf-file-preview` | `viewer-next` | Next file | Fichier suivant |
| `sf-modal` | `close` | Close | Fermer |
| `sf-modal` | `loading` | Loading… | Chargement… |
| `sf-modal` | `minimize` | Minimize | Réduire |
| `sf-modal` | `title` | Dialog | Boîte de dialogue |
| `sf-pagination` | `aria-label` | Result pages | Pages de résultats |
| `sf-pagination` | `next-label` | Next page | Page suivante |
| `sf-pagination` | `pages-label` | Pages: | Pages : |
| `sf-pagination` | `previous-label` | Previous page | Page précédente |
| `sf-pagination` | `show-more-text` | Show more | Afficher plus |
| `sf-pagination` | `total-label` | Total: | Total : |
| `sf-spinner` | `label` | Loading… | Chargement… |
| `sf-tag` | `remove` | Remove | Retirer |
| `sf-toast` | `close-label` | Close message | Fermer le message |

Le tableau montre les messages sélectionnés. Pour l'ensemble complet des clés, voir la section `runtime` dans le `lang/en.json` anglais du composant. Voir [Composants et clés](/fr/guide/size-and-type/language-file/#composants-et-clés).

L'exemple suivant ajoute des messages arabes aux balises et à la pagination :

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## Responsabilités du projet

Le framework traduit les messages fournis par ses composants.

- Les données, y compris les noms des enregistrements, les titres des sections et les étiquettes des options.
- Formats de nombre et de date pour les valeurs fournies par l'application. Les composants qui affichent leurs propres valeurs gèrent leur propre formatage. Par exemple, `sf-input-date` utilise des chiffres latins et son masque `format` (tel que `DD.MM.YYYY`) pour la date, et obtient des noms de mois et de semaine localisés de `Intl`.
- Formes plurielles dans des messages spécifiques à un projet.

## Règles applicables aux nouveaux composants

- Lisez les messages par le biais de `pageText`. Fournissez un message anglais sous la rubrique `en` du dictionnaire.
- Par exemple, utilisez `this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`. Si la propriété par défaut est `'Remove'`, le composant ne peut pas distinguer un attribut manquant d'une étiquette anglaise explicitement fournie et peut afficher l'anglais dans une autre localité. Utilisez une chaîne vide comme propriété par défaut.
- Suivez la sélection de la langue de la page. Si la page ne précise pas une langue, utilisez l'anglais sans consulter la langue de préférence du navigateur.
- Formater les dates et les numéros en utilisant les mêmes règles de résolution de langue, y compris la région et toute sélection explicite de `SF.language.use()`.

## Voir aussi

- [Sens de l’écriture](/fr/guide/size-and-type/directions/) — mise en page consciente de la direction.
- [Format des fichiers de langue](/fr/guide/size-and-type/language-file/) — le format d'un pack de langue personnalisé.
- [Composants intelligents](/fr/smart/) — comportement du langage pour les composants individuels.
