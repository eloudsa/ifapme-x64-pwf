const api = "https://jsonplaceholder.typicode.com"

const grid = document.querySelector("#photos")
const count = document.querySelector("#count")

const detail = document.querySelector("#detail")

function photoCard(photo) {
  const { id, title } = photo
  const src = `https://picsum.photos/seed/${id}/600/400`
  return `
    <figure class="card" data-id="${id}">
      <img src="${src}" alt="${title}">
      <figcaption>${title}</figcaption>
    </figure>`
}

async function loadPhotos(albumId) {
  count.textContent = "Chargement…"
  try {
    const response = await fetch(`${api}/albums/${albumId}/photos?_limit=6`)
    const photos = await response.json()
    console.log(photos.length)

    const cards = []
    photos.forEach((photo) => {
      cards.push(photoCard(photo))
    })
    grid.innerHTML = cards.join("")

    count.textContent = `${photos.length} photos · album ${albumId}`

    const figures = document.querySelectorAll(".card")
    for (const figure of figures) {
      figure.addEventListener("click", () => {
        console.log(figure.dataset.id)
        showPhoto(figure.dataset.id)
      })
    }
  } catch (error) {
    count.textContent = "Connexion impossible"
  }
}

async function showPhoto(id) {
  detail.textContent = "Chargement…"
  try {
    const response = await fetch(`${api}/photos/${id}`)
    if (!response.ok) {
      detail.textContent = `Photo introuvable (erreur ${response.status})`
      return
    }
    const photo = await response.json()
    const src = `https://picsum.photos/seed/${photo.id}/1200/800`
    detail.innerHTML = `<img src="${src}" alt="${photo.title}"><p>${photo.title}</p>`
  } catch (error) {
    detail.textContent = "Connexion impossible"
  }
}

const buttons = document.querySelectorAll(".album")

for (const button of buttons) {
  button.addEventListener("click", () => {
    loadPhotos(button.dataset.album)

    for (const other of buttons) {
      other.classList.remove("active")
    }
    button.classList.add("active")
  })
}

loadPhotos(1)
