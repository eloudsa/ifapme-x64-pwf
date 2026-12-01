const api = "https://jsonplaceholder.typicode.com"

const grid = document.querySelector("#photos")
const count = document.querySelector("#count")
const buttons = document.querySelectorAll(".album")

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

    const cards = []
    photos.forEach((photo) => {
      cards.push(photoCard(photo))
    })
    grid.innerHTML = cards.join("")
    count.textContent = `${photos.length} photos · album ${albumId}`
  } catch (error) {
    count.textContent = "Connexion impossible"
  }
}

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
