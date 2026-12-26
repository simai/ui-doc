---
title: "Composants Smart dans une mise en page"
description: "Grâce à un contrat déclaratif, un composant Smart peut fournir un type de nœud utilisable dans une mise en page."
---

# Composants Smart dans une mise en page

Un composant Smart peut devenir un nœud dans une mise en page. Son contrat détermine les paramètres que le nœud accepte et ce que le moteur de rendu émet.

## Composants intelligents et composites dans une disposition

Les composants Smart exposent les types de nœuds de mise en page par un contrat déclaratif. Pour leur comportement, leurs événements, leurs états et leurs ports hôtes, voir [Assemblées](/fr/guide/smart-components/assemblies/) et [Données du serveur](/fr/guide/smart-components/data/).

Avant d'utiliser un composant du catalogue dans un emplacement de mise en page, vérifiez qu'il a un contrat déclaratif publié et vérifié.

## Contrat déclaratif

Un composant Smart doit **publier un contrat déclaratif** avant de pouvoir l'insérer dans une mise en page. La section `composition.declarative` de son manifeste déclare le nom de type, les paramètres acceptés, les emplacements, le moteur de rendu et les ressources. Le framework tire le type de composition manifeste de cette section avec `compositionTypeFromSmartManifest`.

Les champs requis sont `standard`, `type`, `mode`, `profiles`, `props`, `slots`, `renderer`, et `assets`. Les champs optionnels sont `presentation`, `data`, `events`, `persistence`, et `host_port`. Le port hôte relie le composant à l'application. Voir [Ports et suites d'essai](/fr/guide/standards/ports/).

Les règles suivantes s'appliquent:

- `props` d'un nœud ne peut contenir que les paramètres listés dans `composition.declarative.props`. Chacun doit également apparaître dans la section `inputs` du manifeste du composant. Tout autre paramètre produit `schema_additional_property`, même si le composant l'accepte en HTML.
- Utilisez le type déclaré pour l'attribut dans le manifeste. Pour un réglage de chaîne, écrivez `"size": "1"`. Le nombre `1` produit `schema_enum`. Pour les booleans, utilisez `true` ou `false`.
- Les contrats de données du composant décrivent les données fournies par les applications, comme les lignes de table et les colonnes. Passez-les comme des données, en dehors de la liste des attributs.
- Déclarez explicitement les événements en utilisant des noms de la section `events` du manifeste.

Dans la distribution de framework, le bouton publie un contrat déclaratif pour `smart.button`. Les composants de paquets de produits publient des contrats dans leurs propres manifestes. Par exemple, la table `pro` expose `smart.data-view` avec les données `columns` et `rows`. Pour la liste actuelle, vérifiez `composition.declarative` dans les manifestes de `distr/smart/<folder>/smart.manifest.json` dans la distribution `ui` ou `src/smart/<folder>/smart.manifest.json` dans un paquet.

Un nœud `smart.button` accepte `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle` et `aria-label`. Les valeurs correspondent à [attributs de bouton](/fr/smart/actions/buttons/). Utilisez `appearance` pour définir le style du bouton. L’ancien nom `type` est invalide dans un document de mise en page.

## Comment un nœud intelligent se transforme en HTML

L'exemple suivant définit un nœud de bouton :

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "Contactez-nous", "native-type": "button"}
}
```

Le render `custom-element` génère une balise `<sf-button>` avec `native-type="button"` et le `text` spécifié. Il échappe les valeurs de réglage avant de les écrire comme attributs. Le résultat `render()` liste la ressource `smart/button` déclaré et ajoute une entrée dans `hydration` identifiant le nœud qui doit devenir interactif dans le navigateur. Loader initialise comme tout autre composant Smart sur la page.

Pour utiliser `smart.button`, étendre le registre intégré avec son type. La distribution comprend le manifeste de boutons à côté du code composant. Utilisez `extendRegistry` pour le combiner avec les types intégrés :

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

Ici, le Document `doc` contient une section avec un titre et deux colonnes. La première colonne contient un paragraphe. La seconde contient le nœud de bouton montré ci-dessus.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "À propos"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Nous créons des interfaces."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "Contactez-nous", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

Pour ce document, `result.html` contient :

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">À propos de nous</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">Nous construisons des interfaces.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="Contactez-nous"></sf-button></div></div></div></div></section></main>
```

Le render émet des attributs smart node dans l'ordre alphabétique parce que la normalisation trie les clés de propriété. Par exemple, `native-type` précède toujours `text` indépendamment de leur ordre d'entrée. Une propriété explicitement fournie reste un attribut même si elle correspond à la valeur par défaut.

`result.assets` est `["composition/layout", "smart/button"]`. La valeur de `result.hydration` est `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

Après avoir inséré `result.html` dans la page, Loader trouve `<sf-button>` et charge le bouton. Les types intégrés n'ont pas de render de boutons basés sur la classe, donc une page contenant ce noeud intelligent a besoin de Loader . Pour rendre un bouton basé sur la classe comme `<button class="sf-button …">`, fournir un render [type personnalisé](/fr/guide/layouts/reference/custom-type/). Code qui a besoin de la définition d'élément peut attendre pour `SF.whenDefined('sf-button')` ou `customElements.whenDefined('sf-button')`. Voir [Événements Loader](/fr/guide/connection/loader/#événements-du-chargeur). Le bouton utilise l'événement standard `click` pour l'activation de souris et de clavier. Vous pouvez déléguer la manipulation à un parent commun.

`createRegistry(list)` utilise la liste fournie comme l'ensemble du registre. Un registre contenant uniquement le type de bouton rejette un document avec `layout.page` comme `type_unknown`. Pour ajouter un type personnalisé tout en conservant les types intégrés, utilisez `extendRegistry`.

Le document ne contient aucun gestionnaire JavaScript. Le composant signale les actions par des événements et le projet décide comment répondre. Voir [Composants intelligents](/fr/guide/smart-components/).

## Voir aussi

- [Assemblées](/fr/guide/smart-components/assemblies/) et [Données du serveur](/fr/guide/smart-components/data/) couvrent les composants composites, les itinéraires et les ports hôtes.
- [Types intégrés](/fr/guide/layouts/introduction/levels/#types-intégrés) décrit `layout.scope`.
- [Où trouver la spécification](/fr/guide/layouts/reference/specification/) décrit le paquet Composition Routing.
