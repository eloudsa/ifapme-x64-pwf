const api = "https://jsonplaceholder.typicode.com"

const grid = document.querySelector("#posts")
const statusText = document.querySelector("#status")

function postCard(post) {
  const { id, title, body } = post
  const src = `https://picsum.photos/seed/${id}/600/400`
  return `
    <article class="card" data-id="${id}">
      <img src="${src}" alt="${title}">
      <h2>${title}</h2>
      <p>${body}</p>
    </article>`
}

function render(list) {
  const cards = []
  list.forEach((post) => {
    cards.push(postCard(post))
  })
  grid.innerHTML = cards.join("")
  statusText.textContent = `${list.length} article(s)`
}

async function loadPosts() {
  statusText.textContent = "Chargement…"
  try {
    const response = await fetch(`${api}/posts?_limit=12`)
    if (!response.ok) {
      statusText.textContent = `Erreur ${response.status}`
      return
    }
    const posts = await response.json()
    render(posts)
  } catch (error) {
    statusText.textContent = "Connexion impossible"
  }
}

loadPosts()
