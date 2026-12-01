const api = "https://jsonplaceholder.typicode.com"

async function checkStatus(path, selector) {
  const response = await fetch(`${api}${path}`)
  const label = response.ok ? "OK" : "introuvable"
  document.querySelector(selector).textContent = `${response.status} · ${label}`
}

async function exploreUser() {
  const response = await fetch(`${api}/users/3`)
  const user = await response.json()
  document.querySelector("#user-keys").textContent = Object.keys(user).join(", ")

  const { name, email, address, company } = user
  const author = document.querySelector("#author")
  author.textContent = `${name} · ${email} · ${address.city} · ${company.name}`
}

checkStatus("/posts/7", "#status-found")
checkStatus("/posts/999", "#status-missing")
exploreUser()
