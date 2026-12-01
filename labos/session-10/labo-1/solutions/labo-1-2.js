const api = "https://jsonplaceholder.typicode.com"

async function showCount(path, selector) {
  const url = `${api}${path}`
  const response = await fetch(url)
  const data = await response.json()
  console.log(url)
  document.querySelector(selector).textContent = `${data.length} éléments`
}

showCount("/posts?userId=3", "#user-posts")
showCount("/posts/7/comments", "#post-comments")
showCount("/todos?userId=5", "#user-todos")
showCount("/albums/2/photos", "#album-photos")
showCount("/todos?userId=5&completed=true", "#user-done")
