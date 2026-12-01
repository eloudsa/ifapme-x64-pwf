const api = "https://jsonplaceholder.typicode.com"

const authorName = document.querySelector("#name")
const meta = document.querySelector("#meta")
const company = document.querySelector("#company")
const idInput = document.querySelector("#userId")
const loadButton = document.querySelector("#load")

async function loadUser(id) {
  try {
    const response = await fetch(`${api}/users/${id}`)
    const user = await response.json()

    authorName.textContent = user.name
    meta.textContent = `${user.email} · ${user.address.city}`
    company.textContent = user.company.name
  } catch (error) {
    authorName.textContent = "Connexion impossible"
    meta.textContent = ""
    company.textContent = ""
    console.log(error.message)
  }
}

loadButton.addEventListener("click", () => {
  loadUser(idInput.value)
})

loadUser(1)
