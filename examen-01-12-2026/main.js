// ===== Code fourni : ne le modifiez pas =====================================
// Il demande les produits à l'API DummyJSON (vu en session 10, non évalué).
// Quand la réponse arrive, il appelle start(list) avec un tableau de 30 objets :
// { id, title, brand, category, price, rating, stock }
// Certains produits n'ont pas de propriété brand.
// Si l'API ne répond pas, il utilise la copie locale BACKUP_PRODUCTS (backup.js) :
// mêmes 30 produits, même résultat, la console le signale.

const API_URL =
    "https://dummyjson.com/products?limit=30&select=title,brand,category,price,rating,stock"

async function loadProducts() {
  try {
    const response = await fetch(API_URL) // attend la réponse du serveur
    const data = await response.json() // attend le contenu, converti en objet
    start(data.products) // le tableau des produits
  } catch (error) {
    console.warn(
        "API indisponible : la copie locale des produits est utilisée.",
    )
    start(BACKUP_PRODUCTS) // copie de secours, définie dans backup.js
  }
}
// ============================================================================

const summary = document.querySelector("#summary")
const grid = document.querySelector("#grid")
const filterButtons = document.querySelectorAll(".filter")
const searchInput = document.querySelector("#search")

let products = []

// Étape 1 : écrivez summarize(list)

// Étape 2 : écrivez renderProducts(list)

// Étape 3 : filtrez par catégorie au clic sur chaque bouton de filtre

// Étape 4 : recherchez un produit à chaque frappe dans #search

function start(list) {
  products = list
  // Étapes 1 et 2 : affichez le résumé, puis les cartes
}

loadProducts()
