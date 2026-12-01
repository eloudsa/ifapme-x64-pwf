const api = "https://jsonplaceholder.typicode.com"

const grid = document.querySelector("#photos")
const count = document.querySelector("#count")

function photoCard(photo) {
  const { id, title } = photo
  const src = `https://picsum.photos/seed/${id}/600/400`
  return `
    <figure class="card" data-id="${id}">
      <img src="${src}" alt="${title}">
      <figcaption>${title}</figcaption>
    </figure>`
}

async function loadPhotos() {
  const response = await fetch(`${api}/photos?_limit=6`)
  const photos = await response.json()
  console.log(photos.length)

  const cards = []
  photos.forEach((photo) => {
    cards.push(photoCard(photo))
  })
  grid.innerHTML = cards.join("")
  count.textContent = `${photos.length} photos`
}

loadPhotos()
