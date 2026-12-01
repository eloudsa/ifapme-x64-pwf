const api = "https://jsonplaceholder.typicode.com"

const grid = document.querySelector("#posts")
const statusText = document.querySelector("#status")
const authorBar = document.querySelector("#authors")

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
  if (list.length === 0) {
    statusText.textContent = "Aucun article pour cet auteur"
  } else {
    statusText.textContent = `${list.length} article(s)`
  }
}

async function loadPosts(userId) {
  statusText.textContent = "Chargement…"
  const path = userId === "all" ? "/posts?_limit=12" : `/posts?userId=${userId}`
  try {
    const response = await fetch(`${api}${path}`)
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

async function loadAuthors() {
  try {
    const response = await fetch(`${api}/users`)
    const users = await response.json()
    const buttons = ['<button class="author active" data-user="all">Tous</button>']
    users.forEach((user) => {
      buttons.push(`<button class="author" data-user="${user.id}">${user.name}</button>`)
    })
    authorBar.innerHTML = buttons.join("")

    const authorButtons = document.querySelectorAll(".author")
    for (const button of authorButtons) {
      button.addEventListener("click", () => {
        loadPosts(button.dataset.user)
        for (const other of authorButtons) {
          other.classList.remove("active")
        }
        button.classList.add("active")
      })
    }
  } catch (error) {
    authorBar.textContent = "Auteurs indisponibles"
  }
}

loadAuthors()
loadPosts("all")
