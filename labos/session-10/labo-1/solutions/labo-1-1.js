const api = "https://jsonplaceholder.typicode.com"

async function explorePosts() {
  const response = await fetch(`${api}/posts`)
  const posts = await response.json()
  console.log(posts.length)
  document.querySelector("#posts-count").textContent = `${posts.length} articles`
  document.querySelector("#posts-keys").textContent = Object.keys(posts[0]).join(", ")
}

async function describe(path, selector) {
  const response = await fetch(`${api}${path}`)
  const data = await response.json()
  const target = document.querySelector(selector)
  target.textContent = data.length === undefined ? "un objet" : `un tableau de ${data.length} éléments`
}

explorePosts()
describe("/posts/7", "#type-post")
describe("/users/3", "#type-user")
describe("/users", "#type-users")
