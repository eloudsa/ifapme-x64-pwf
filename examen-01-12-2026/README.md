Le code fourni en haut de `main.js`, à ne pas modifier, charge les 30 produits de la boutique et appelle `start(list)` avec un tableau d'objets comme celui-ci :

```javascript
{ id: 1, title: "Essence Mascara Lash Princess", brand: "Essence", category: "beauty", price: 9.99, rating: 2.56, stock: 99 }
```

Écrivez votre code sous chaque commentaire `// Étape n` ; chaque étape réutilise la précédente. Aide-mémoire du cours autorisé, IA interdite.

Barème : 30 points. Un code partiel rapporte une partie des points de l'étape.

> `console.log(list)` dans `start` affiche le tableau reçu.

## Étape 1 — Résumer le catalogue (6 points)

Écrivez une fonction `summarize(list)` qui reçoit un tableau de produits et **renvoie** le texte « Produits : 30 · Prix moyen : 219.25 € · Stock faible : 5 », calculé à partir du tableau reçu : le nombre de produits, la moyenne de leurs prix avec deux décimales, et le nombre de produits dont le stock est inférieur à 10. Dans `start`, affichez `summarize(products)` dans `#summary`.

> Piste : une boucle `for…of`, deux accumulateurs, et `toFixed(2)` seulement pour l'affichage.

## Étape 2 — Afficher les cartes (9 points)

Écrivez une fonction `renderProducts(list)` qui affiche dans `#grid` une carte par produit du tableau reçu, sur ce modèle :

```html
<article class="card">
  <h2>Essence Mascara Lash Princess</h2>
  <p>Essence · beauty</p>
  <p class="price">9.99 €</p>
  <span class="badge">En stock</span>
</article>
```

Un produit dont le stock est inférieur à 10 a le badge « Stock faible » avec les classes `badge low` ; les autres ont « En stock » avec la seule classe `badge`. Certains produits n'ont pas de marque : affichez alors « Sans marque ». Le prix a toujours deux décimales. La fonction met aussi à jour `#summary` avec `summarize(list)`. Dans `start`, remplacez l'affichage de l'étape 1 par un appel `renderProducts(products)`.

La page affiche 30 cartes. La première est « Essence Mascara Lash Princess », « Essence · beauty », « 9.99 € », « En stock ». La carte « Apple » affiche « Sans marque · groceries », « 1.99 € » et « Stock faible ».

> Piste : la recette du cours, un tableau de morceaux de HTML rempli dans la boucle, puis un seul `innerHTML` avec `join("")`. Une marque absente vaut `undefined`.

## Étape 3 — Filtrer par catégorie (8 points)

Chaque bouton de filtre porte sa catégorie dans `data-category`. Au clic sur un bouton, affichez uniquement les produits de cette catégorie ; le bouton « Tous » (`data-category="all"`) réaffiche tout le catalogue. Le résumé suit le filtre.

Après un clic sur **Parfums**, la page affiche cinq cartes, de « Calvin Klein CK One » à « Gucci Bloom Eau de », et « Produits : 5 · Prix moyen : 83.99 € · Stock faible : 1 ». Un clic sur **Tous** revient aux 30 cartes.

> Piste : `forEach` sur les boutons, `button.dataset.category`, et un nouveau tableau rempli avec `push` quand la catégorie correspond.

## Étape 4 — Rechercher un produit (7 points)

À chaque frappe dans le champ `#search`, affichez les produits du catalogue complet dont le titre contient le texte saisi, sans tenir compte des majuscules ni des espaces autour. Quand aucun produit ne correspond, la grille est vide et `#summary` affiche « Aucun produit pour « texte saisi » ». Un champ vidé réaffiche tout le catalogue.

En tapant « red », la page affiche deux cartes, « Red Lipstick » et « Red Nail Polish », et « Produits : 2 · Prix moyen : 10.99 € · Stock faible : 0 ». En tapant « vélo », la grille est vide et la page affiche « Aucun produit pour « vélo » ».

> Piste : l'événement `input`, `value`, puis `trim()`, `toLowerCase()` et `includes()`.