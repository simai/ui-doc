---
title: "Copie dans le presse-papiers"
description: "Copiez une valeur ou un bloc de code et confirmez le résultat sans interrompre l’utilisateur."
---

# Copie dans le presse-papiers

Une clé, une commande, un numéro de commande ou un lien doivent souvent être repris dans une autre application. Placez un bouton de copie au même endroit que la valeur, copiez-la intégralement et confirmez le résultat sur place.

## Exemple

### Champ avec une clé

La clé est plus longue que le champ. Activez le bouton à la fin du champ pour copier la clé entière. L’exemple montre la valeur entière sous le champ.

:::example {id="recipes/copy/key" label="API-clé" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Bloc de code

Le bouton Copier au-dessus du bloc copie tout son texte. Les numéros de ligne, lorsqu’ils sont activés, sont exclus.

:::example {id="recipes/copy/code" label="Équipes" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Ligne du tableau

Séparer les boutons à côté du numéro et copier les valeurs respectives. Le nom accessible de chaque bouton inclut le numéro de commande.

:::example {id="recipes/copy/rows" label="Commandes" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Plusieurs boutons adjacents

L’exemple énumère les noms de boutons distincts qu’un lecteur d’écran annonce.

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Ajouter un attribut à un bouton existant

Pour un bouton dans une ligne d’action ou une ligne de table, conservez son apparence existante. Ajouter `data-sf-copy` avec du texte ou `data-sf-copy-target` avec un élément cible pour obtenir la même copie de retour sans classe supplémentaire.

:::example {id="smart-components/copy-button/attribute" label="Boutons avec attribut de copie" preview=sandbox log_console=true log_open=false}
:::

### Accès au presse-papiers refusé

Une politique de cadre ou de site intégré peut empêcher l’accès au presse-papiers. Cet exemple simule le déni. Activez le bouton pour sélectionner la clé et afficher le raccourci au-dessus du bouton.

:::example {id="recipes/copy/denied" label="Contenu refusé" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## Quand l’utiliser

| Contenu à copier | Mise en œuvre |
|:---|:---|
| Un identifiant de clé, de jeton ou de long dans un champ | Placez `sf-button-copy` dans la fente `end` de `sf-input readonly`. Définissez `value` à la touche complète. |
| Un extrait de commande ou de code | Un bloc de code avec son en-tête fournit un bouton Copier le code. Pour un bloc sans en-tête (`data-chrome="none"`), placez un bouton au-dessus et définissez `target`. |
| Un nombre ou un lien dans une ligne de tableau | Placez un petit bouton à côté de la valeur. Définissez `value` au nombre complet ou au lien. |
| Plusieurs valeurs dans une carte | Donnez à chaque valeur son propre bouton avec un nom distinct. |
| Une action dans un groupe de boutons ou une icône dans une rangée | Utilisez un bouton existant (`sf-button`, `sf-button-icon` ou `<button>`) avec `data-sf-copy="Texte"` ou `data-sf-copy-target="#id"`. |
| Code en ligne dans un paragraphe | Utiliser le clic-à-copie comme décrit au [Copie du code dans le texte](/fr/guide/functions/actions/code-copy/). |

Les valeurs courtes en ligne telles que les nombres, les noms ou les mots simples sont faciles à sélectionner et ne nécessitent aucun bouton.

## États

Si le navigateur refuse l’accès au presse-papiers, le bouton sélectionne le texte et affiche le raccourci au-dessus de lui-même, comme dans l’exemple Access nied. Il n’est pas nécessaire de porter un toast séparé. Pour les valeurs fréquemment copiées, utilisez un champ en lecture seule avec une action de copie à sa fin.

:::example {id="recipes/copy/states" label="États" preview=sandbox}
:::

## Sur téléphone

Sur un téléphone, le champ s’étend sur la largeur disponible et le bouton copie reste à l’intérieur. Une longue valeur tronque avec une ellipse, mais le bouton le copie toujours en entier. Ouvrez l’exemple en plein écran et sélectionnez un port de vue du téléphone.

:::example {id="recipes/copy/phone" label="Téléphone" preview=sandbox}
:::

## Densité

Dans une interface d’administration, définissez `data-sf-density="compact"` pour réduire le champ et le bouton d’une seule étape.

:::example {id="recipes/copy/density" label="Densité" preview=sandbox}
:::

## Composants utilisés

| Élément | Composante | Réglages |
|:---|:---|:---|
| Bouton à côté de la valeur | [Bouton de copie](/fr/smart/actions/copy-button/) | `target="#id"` copie une valeur de champ ou le texte d’un élément. `value` fournit le texte directement. |
| Nom du bouton | [Bouton de copie](/fr/smart/actions/copy-button/) | `label` identifie la valeur, comme « Copier la clé API » ou « Copier le numéro de commande ORD-2026-0042. » |
| Icône | [Bouton de copie](/fr/smart/actions/copy-button/) | Utilisez `icon="link"` pour un lien ou `icon="key"` pour une clé. La valeur par défaut est `content_copy`. |
| Champ avec une clé | [Champ de texte](/fr/smart/forms/inputs/) | `readonly`, `default-value` ; Bouton de copie dans le slot `end` avec `value` – s’active à la fin du champ, sans indication. |
| Bloc de code | [Mise en évidence du code](/fr/components/content/highlight/) | Utilisez `<pre><code data-lang="bash" data-lines>`. Un en-tête de bloc comprend le code Copier. Avec `data-chrome="none"`, placez `sf-button-copy target` au-dessus du bloc. |
| Tableau | [Tableaux](/fr/utilities/tables/tables-default-parameters/) | Utilisez `table` avec `text-1/2`. Un bouton `size="1/2"` à côté de la valeur de la cellule correspond à l’étape du texte de la ligne. |
| Bouton existant | [Boutons](/fr/smart/actions/buttons/), [Bouton à icône](/fr/smart/actions/icon-buttons/) | `data-sf-copy="Texte"` ou `data-sf-copy-target="#id"`. Écoutez le `sf:copy-success` ou `sf:copy-error` pour le résultat. |
| Conseils lorsque l’accès est refusé | [Bouton de copie](/fr/smart/actions/copy-button/) | Bien que le résultat soit visible, le bouton affiche « Selected — appuyez sur Ctrl+C » au-dessus de lui-même (-) (-) sur Mac. |

## Accessibilité

- Le bouton nomme la valeur qu’il copie, par exemple « Copier la touche API ».
- Le résultat est annoncé comme « Copied ». Un message d’erreur explique un échec.
- Les utilisateurs de clavier peuvent sélectionner et copier la valeur du champ en lecture seule en utilisant des raccourcis standard.
- Pour révéler une valeur cachée telle qu’une clé, fournir un bouton appelé « Afficher la clé ».

## Bonnes pratiques

:::example {id="recipes/copy/do-dont" label="Bonnes pratiques"}
:::

- **Nommez ce qui sera copié.** Un lecteur d’écran ne peut pas distinguer trois boutons tous nommés « Copier ». Dans un tableau, incluez la valeur de la ligne, par exemple « Copier le numéro de commande ORD-2026-0042 ».
- **Copiez la valeur entière.** Utilisez le champ ou le texte source complet. Une clé tronquée comme « sk_test_51Hq…TqA2 » est inutilisable dans le système destinataire.
- **Excluez les numéros de ligne.** Ils facilitent la lecture à l’écran. Le bouton du bloc de code comme le bouton de copie avec `target` ne copient que le code.
- **Prévoyez le refus du navigateur.** Le bouton sélectionne le texte et affiche le raccourci à utiliser. Le lecteur d’écran annonce discrètement la même indication.

## Exemple à copier pour une IA

```html
<!-- Recette SIMAI Framework « Copie dans le presse-papiers », version ui-1ed6b6c9a040.
Règles
1. Placez sf-button-copy près de la valeur. Fournissez soit target="#id" (valeur d’un champ ou texte d’un élément), soit value (le texte à copier).
2. Copiez la valeur entière à partir du champ ou du texte source, même si son affichage est tronqué.
3. Précisez la valeur dans label, par exemple « Copier la clé API ». Dans un tableau, incluez la valeur de la ligne : « Copier le numéro de commande ORD-2026-0042 ». Donnez des noms distincts aux boutons voisins.
4. Pour une clé, utilisez sf-input readonly avec default-value. Placez sf-button-copy dans slot="end" avec value égal à la clé complète. Le bouton s’intègre au champ sans fond distinct.
5. Pour le code et les commandes, utilisez <pre><code data-lang="…" data-lines>. L’en-tête du bloc comporte déjà un bouton « Copier le code ». En l’absence d’en-tête (data-chrome="none"), placez sf-button-copy au-dessus et faites pointer target vers l’identifiant du bloc. Excluez les numéros de ligne de la copie.
6. Dans un tableau, placez sf-button-copy dans la cellule de la valeur. Accordez label et value et adaptez la taille : size="1/2" avec text-1/2, size="1" avec text-1. Pour un lien, utilisez icon="link".
7. Pour un autre déclencheur, appliquez data-sf-copy="texte" ou data-sf-copy-target="#id" à <button>, sf-button ou sf-button-icon. Les mêmes retours s’affichent et les événements sont sf:copy-success {text, method} et sf:copy-error {code}.
8. Si le navigateur refuse l’accès (code "denied"), le bouton sélectionne le texte et affiche au-dessus « Texte sélectionné : appuyez sur Ctrl+C » (⌘C sur Mac). Aucune indication supplémentaire n’est nécessaire. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">Clé d’accès à API</h2>
    <sf-input label="API-clé" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="Copier API-clé"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="Copier le secret du webhook"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="Copier le numéro de commande ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## Voir aussi

- [Bouton de copie](/fr/smart/actions/copy-button/) pour tous les paramètres de bouton
- [Copie de texte](/fr/guide/functions/actions/copy-text/) du code de demande
- [Fiche détaillée](/fr/recipes/edit/record-card/) avec un bouton de copie pour un chemin ou une clé
