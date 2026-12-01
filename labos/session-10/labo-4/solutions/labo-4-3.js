const api = "https://jsonplaceholder.typicode.com"

let posts = []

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

const grid = document.querySelector("#posts")
const statusText = document.querySelector("#status")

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

  const cardElements = document.querySelectorAll(".card")
  for (const card of cardElements) {
    card.addEventListener("click", () => {
      loadComments(card.dataset.id)
    })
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
    posts = await response.json()
    render(posts)
  } catch (error) {
    statusText.textContent = "Connexion impossible"
  }
}

const authorBar = document.querySelector("#authors")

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

const commentList = document.querySelector("#comments")
const commentsTitle = document.querySelector("#comments-title")

async function loadComments(id) {
  try {
    const response = await fetch(`${api}/posts/${id}/comments`)
    const comments = await response.json()
    const items = []
    comments.forEach((comment) => {
      items.push(`<li><strong>${comment.email}</strong> ${comment.body}</li>`)
    })
    commentList.innerHTML = items.join("")
    commentsTitle.textContent = `${comments.length} commentaires sur l'article ${id}`
  } catch (error) {
    commentsTitle.textContent = "Connexion impossible"
  }
}

const titleInput = document.querySelector("#post-title")
const bodyInput = document.querySelector("#post-body")
const publishButton = document.querySelector("#publish")

async function createPost(title, body) {
  const post = { title, body, userId: 1 }
  try {
    const response = await fetch(`${api}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    })
    const created = await response.json()
    console.log(response.status)
    console.log(created.id)

    posts.unshift(created)
    render(posts)
    titleInput.value = ""
    bodyInput.value = ""
  } catch (error) {
    statusText.textContent = "Connexion impossible"
  }
}

publishButton.addEventListener("click", () => {
  const title = titleInput.value.trim()
  const body = bodyInput.value.trim()
  if (title === "") {
    statusText.textContent = "Le titre est obligatoire"
    return
  }
  createPost(title, body)
})
