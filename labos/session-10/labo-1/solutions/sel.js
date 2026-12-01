const api = "https://dummyjson.com"

const title = document.querySelector("#user-posts")
const meta = document.querySelector("#post-comments")

async function loadUser() {
   try {
        const response = await fetch(`${api}/users/1000`)
        console.log(response.status)
        if (response.status !== 200) {
            console.log("Stop func")
            return
        }
        const user = await response.json()

        title.textContent = user.name
        meta.textContent = `${user.email} · ${user.address.city}`
    } catch (error) {
        console.log(error.message)
    }
}

loadUser()


