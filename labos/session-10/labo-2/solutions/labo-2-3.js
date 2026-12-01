const api = "https://jsonplaceholder.typicode.com"

const todoList = document.querySelector("#todos")
const todoCount = document.querySelector("#todo-count")
const idInput = document.querySelector("#userId")
const loadButton = document.querySelector("#load")

async function loadTodos(id) {
  try {
    const response = await fetch(`${api}/todos?userId=${id}`)
    const todos = await response.json()
    console.log(todos.length)

    const items = []
    let done = 0
    todos.forEach((todo) => {
      const mark = todo.completed ? "✓" : "○"
      items.push(`<li>${mark} ${todo.title}</li>`)
      if (todo.completed) {
        done++
      }
    })
    todoList.innerHTML = items.join("")
    todoCount.textContent = `${done} tâches sur ${todos.length} terminées`
  } catch (error) {
    todoCount.textContent = "Connexion impossible"
  }
}

loadButton.addEventListener("click", () => {
  loadTodos(idInput.value)
})

loadTodos(1)
