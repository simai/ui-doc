---
title: "Langue de la page"
description: "Choisissez la langue de la page et ajoutez ou remplacez un libellé de composant avec SF.language."
---

# Langue de la page

Les composants Framework utilisent la langue de la page. Appelez `SF.language` à partir d'un script pour le modifier, comme le fait le [Sélecteur de langue](/fr/smart/navigation/language/). Vous pouvez également enregistrer des chaînes pour une nouvelle langue ou surpasser une étiquette tout en gardant le reste. Les composants sur la page se rendent automatiquement.

## Utilisation

```js
SF.language.use('en');                                     // langue de toute la page
SF.language.register('sf-pager', 'fr', {next: 'Suivant'});  // surcharger un mot
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| Membre | Comportement |
|:---|:---|
| `current(node)` | Retourne la localité, y compris sa région, en vigueur pour un noeud. Par défaut, `<html>`. |
| `use(language)` | Sélectionne la langue de la page et l'écrit sur `<html lang>`. Appelez `use(null)` pour restaurer la langue à partir du balisage. Retourne la langue sélectionnée. |
| `register(component, language, words)` | Ajoute ou remplace des chaînes pour un composant dans une langue. Les nouvelles entrées fusionnent avec celles existantes. Passez `null` pour `words` pour supprimer les ajouts enregistrés. |
| `registerAll(language, {component: words})` | Enregistre des chaînes pour plusieurs composants à la fois. |
| `known(component)` | Liste des langues avec chaînes enregistrées pour le composant. |
| `components()` | Liste des composants avec des chaînes enregistrées. |
| `onChange(listener)` | Appelle `listener` lorsque la langue ou les chaînes changent. Renvoie une fonction qui se désabonne. |
| `forget()` | Efface les chaînes enregistrées et la sélection linguistique. |

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

Les boutons changent la langue de la page. Le troisième bouton fournit une étiquette personnalisée pour le pager. Le pager rerenders, et le journal montre la langue après chaque changement.

:::example {id="guide/functions/language" label="Langue de la page" preview=sandbox log_console=true}
:::

## Cas particuliers

- Une région avec son propre `lang` conserve ce langage après que `use()` change la langue de la page.
- Une étiquette placée directement sur un élément, comme le pager `next-label`, reste en vigueur lorsque le langage change ou `register` fournit de nouvelles chaînes.
- Appeler `register` sans composant ou langue lance un `TypeError`.

## Voir aussi

- [Langue d'interface](/fr/guide/size-and-type/language/) explique comment les composants résolvent les langues et les chaînes.
- [Sélecteur de langue](/fr/smart/navigation/language/) fournit un sélecteur de langue du site prêt à l’emploi.
- [Libellés des composants](/fr/guide/functions/text/page-text/) récupère le texte dans un noeud pour le code du projet.
