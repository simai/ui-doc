---
title: "Formulaire dans une boîte de dialogue"
description: "Intégrez un formulaire de deux ou trois champs dans une boîte de dialogue. Affichez les erreurs près des champs, enregistrez sur place et protégez les modifications en cas de fermeture."
---

# Formulaire dans une boîte de dialogue

Une boîte de dialogue permet de remplir deux ou trois champs sans quitter la liste. Affichez les erreurs près des champs et indiquez l’attente pendant l’enregistrement. Si l’utilisateur ferme la boîte avec des changements en cours, demandez s’il veut les abandonner.

## Exemple

Sélectionnez Nouvelle page et puis Créer une page sans entrer quoi que ce soit. Le champ Titre affiche une erreur et reçoit un focus. Saisissez une espace dans Adresse pour déclencher une seconde erreur. Un résumé au-dessus des champs se connecte maintenant aux deux. Commencez à taper et appuyez sur Échap pour voir la confirmation de rejet. Activez l’option d’erreur du serveur pour essayer une sauvegarde échouée.

:::example {id="recipes/dialog-form/overview" label="Nouvelle page." preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## Quand l’utiliser

| Situation | Présentation conseillée |
|:---|:---|
| Créer ou renommer un enregistrement avec un à cinq champs sans laisser de liste | Cette recette |
| Plus de cinq champs, onglets ou sections | Une page séparée telle que [Formulaire de paramètres](/fr/recipes/edit/settings-form/) ou une page latérale [Panneau latéral](/fr/smart/overlays/drawer/) |
| Une question oui-ou-non sans champs | Une boîte de dialogue de questions ou [Confirmation](/fr/smart/actions/confirm/) |
| Modifier une valeur dans une ligne de liste | Modifier en ligne dans le [Liste](/fr/smart/content/list/) |

## États

Les exemples ci-dessous sont en ligne pour que vous puissiez comparer leurs états. Dans un produit, ce sont des états d’un seul dialogue modal au-dessus de la page.

:::example {id="recipes/dialog-form/states" label="État de la fenêtre" preview=sandbox}
:::

Limitez une boîte de dialogue à cinq champs. Utilisez une page pour les formulaires plus longs.

## Sur téléphone

Ouvrez l’exemple à la largeur du téléphone. Les actions de pied de page partagent la ligne de manière égale, avec l’action primaire en premier. Une boîte de dialogue à un champ apparaît au-dessus de la page, tandis qu’une boîte de dialogue à quatre champs remplit l’écran.

:::example {id="recipes/dialog-form/phone" label="Les écrans de téléphone." preview=sandbox}
:::

## Densité

Dans une interface d’administration compacte, la boîte de dialogue est plus étroite d’une largeur, ses champs et boutons sont plus courts, et les actions de pied de page sont plus rapprochées.

:::example {id="recipes/dialog-form/density" label="Densités normale et compacte" preview=sandbox}
:::

## Libellés

- Nommer la tâche et son objet dans le titre : « Nouvelle page » ou « Section de renom ».
- Nommer le bouton principal après l’action, comme « Créer une page » ou « Enregistrer ».
- Expliquez la correction sous le champ : « Entrez un titre de page » ou « N’utilisez que des lettres latines, des chiffres et des tirets ».
- Donnez le compte dans le résumé, comme « Fix 2 fields » et liez-vous aux champs touchés.
- Expliquez que l’entrée a été conservée après une défaillance du serveur : « Le serveur n’a pas répondu. Vos entrées sont toujours ici. Sélectionnez Créer la page pour essayer à nouveau. »
- Demandez « Fermer sans enregistrer ? » et offrez Disard et continuez à éditer.
- Omettre un avis séparé de changement non enregistré. La confirmation à la fermeture protège déjà les modifications.

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Fenêtre | [Boîte de dialogue](/fr/smart/overlays/modal/) | Définir `heading` à la tâche et `initial-focus="first"`. Utilisez `close-on-overlay="false"` pour garder une boîte de dialogue de formulaire ouverte lorsque son fond est cliqué. |
| Résumé des erreurs | [Alerte](/fr/smart/feedback/alert/) | Utilisez `status="error"` avec les liens de champ. Concentrez l’enveloppeur avec `tabindex="-1"`. Affichez-le pour deux erreurs ou plus. |
| Champs | [Champ de texte](/fr/smart/forms/inputs/), [Liste déroulante](/fr/smart/navigation/dropdown/), [Case à cocher](/fr/smart/forms/checkbox/) | Une colonne avec des étiquettes au-dessus des champs. Utilisez `required` et `error-message` pour un champ obligatoire. |
| Actions | [Bouton](/fr/smart/actions/buttons/) | Mettre l’action primaire en premier au début, avec `native-type="submit"` et `form`. Mettre Annuler en dernier, avec `appearance="ghost"` et `scheme="on-surface"`. Séparer avec `gap-1/3`. |
| Enregistrement | [Bouton](/fr/smart/actions/buttons/) | Définir `loading` sur l’action primaire, faire les champs `readonly`, désactiver Annuler et garder la boîte de dialogue ouverte. |
| Presque sans économiser ? | [Boîte de dialogue](/fr/smart/overlays/modal/) | Utilisez une seconde boîte de dialogue avec `size="question"`. Sur `sf-modal-close` avec les modifications en cours, appelez `preventDefault()` et demandez confirmation. Mettez Disparu d’abord avec `status="danger"`. Donnez l’accent bas Continuer l’action de l’édition. |

## Accessibilité

Navigation au clavier

1. Tab vers « Nouvelle page », Entrée – une fenêtre s’ouvre, le curseur se place dans « Titre », mais le focus ne sort pas de la fenêtre.
2. Tab dans l’ordre : « Champ », « Créer une page », « Annuler », croix.
3. Lorsque l’utilisateur saisit quelque chose dans un champ, le formulaire est soumis. Une erreur se concentre sur le champ ; deux erreurs ou plus, elles sont affichées dans un résumé, et les liens associés mènent aux champs concernés.
4. Escape ferme la fenêtre. Avec les modifications, cela ouvre une question, en se concentrant sur « Continuer la modification ». Après la fermeture, le focus revient sur le bouton qui a ouvert la fenêtre.

| Élément | Annonce du lecteur d’écran | Source |
|:---|:---|:---|
| Fenêtre | « Nouvelle page », boîte de dialogue | `heading` |
| Bouton de fermeture | « Fermer » | Boîte de dialogue, dans la langue de la page |
| Champ en erreur | « Titre, obligatoire, entrée invalide, Entrez un titre de page » | `required`, `invalid`, `error-message` |
| Enregistrement | « Créer une page, occupée » | `loading` |
| Résultat | « Page ‘Pompes de jardin’ créée » | Ligne d’état avec `role="status"` sur la page |

## Bonnes pratiques

:::example {id="recipes/dialog-form/do-dont" label="Bonnes pratiques" preview=sandbox}
:::

- Le bouton principal ne peut pas être désactivé. Lorsqu’il est appuyé en cas d’erreur, il indique un problème et positionne le curseur dans le champ. Un bouton désactivé est silencieux, et l’utilisateur ne comprend pas ce qu’il est censé faire.
- La fenêtre avec un champ ne se ferme pas par le masquage. Un clic aléatoire en dehors de la fenêtre ne doit pas perdre les caractères saisis.
- Une erreur dans le champ. L’indicateur au-dessus des champs apparaît seulement après deux erreurs et permet de les référencer.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Formulaire dans une boîte de dialogue », version ui-1ed6b6c9a040.
Règles
1. Utilisez sf-modal avec un titre qui nomme l’action, initial-focus="first" et close-on-overlay="false". Limitez le formulaire à cinq champs disposés sur une colonne, chacun précédé d’un libellé.
2. Utilisez <form slot="content" novalidate>. Dans le pied de page, reliez le bouton principal sf-button au formulaire avec native-type="submit" et form="<identifiant-formulaire>". Dans un champ à une ligne, Entrée soumet aussi le formulaire.
3. Placez l’action principale au début du pied de page, suivie de « Annuler » avec appearance="ghost" et scheme="on-surface". Espacez les actions avec gap-1/3. À l’autre extrémité, placez les actions distinctes comme « Supprimer le produit ».
4. Sur les champs concernés, définissez invalid et error-message. Pour une seule erreur, placez le focus sur le champ. À partir de deux erreurs, affichez au-dessus des champs sf-alert status="error" avec des liens et placez le focus sur son conteneur tabindex="-1". Laissez le bouton principal actif.
5. Pendant la requête, appliquez loading au bouton principal, readonly aux champs et disabled à « Annuler ». Annulez l’événement sf-modal-close. En cas d’échec, affichez sf-alert status="error" dans la boîte de dialogue et conservez les valeurs saisies.
6. Appliquez unsaved après une modification. À réception de sf-modal-close, si des modifications sont en attente, appelez preventDefault() et ouvrez une seconde boîte de dialogue avec size="question". Placez « Abandonner les modifications » en premier avec status="danger". Donnez moins de poids visuel à « Continuer la saisie » et placez-y le focus avec data-sf-safe et initial-focus="safe".
7. N’ajoutez pas de message « Modifications non enregistrées » dans la boîte de dialogue. -->
<sf-modal id="new-page" heading="Nouvelle page." initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="Nom" required error-message="Saisissez le titre de la page."></sf-input>
    <sf-input name="slug" label="Adresse" hint="Comme prévu.: boutique.example/catalog/adresse"></sf-input>
    <sf-dropdown name="parent" label="Rubrique" options='[{"text":"Catalogue","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="Afficher dans le menu du site."></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Créer une page." native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="Annuler" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="Fermer sans sauvegarder.?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">Le titre et l’adresse de la nouvelle page seront perdus..</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Ne pas sauvegarder." status="danger"></sf-button>
    <sf-button text="Continuer la révision." appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## Cas d’utilisation

| Produit | Écran |
|:---|:---|
| Administration de Larena | Créer une section page ou catalogue, ou renommer un élément |
| SIMAI Pro | Créer un dossier ou modifier des propriétés d’enregistrement |
| Portail simai.io | Créer un site ou inviter quelqu’un à un projet |

## Points à retenir

Assemblez le formulaire à partir des champs. La page gère la confirmation de rejet et la mise en page du téléphone, comme dans les exemples ci-dessus.

## Voir aussi

- [Boîte de dialogue](/fr/smart/overlays/modal/) — Paramètres de dialogue
- [Formulaire de paramètres](/fr/recipes/edit/settings-form/) — formulaires comportant plus de cinq champs
- [Suppression](/fr/recipes/remove/delete/) — un dialogue confirmant une action destructrice
