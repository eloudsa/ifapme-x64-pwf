const api = "https://jsonplaceholder.typicode.com"

const authorName = document.querySelector("#name")
const meta = document.querySelector("#meta")

async function loadUser() {
  const response = await fetch(`${api}/users/1`)
  const user = await response.json()
  console.log(user)

  authorName.textContent = user.name
  meta.textContent = `${user.email} · ${user.address.city}`
}

loadUser()
