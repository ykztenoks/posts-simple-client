import axios from "axios"

const server_url = import.meta.env.VITE_SERVER_URL

interface User {
  id: string
  name: string
  email: string
  age?: number
}

console.log(server_url)

async function getUsers(setUsers: React.Dispatch<React.SetStateAction<User>>) {
  try {
    const response = await axios.get(`${server_url}/users`)

    if (response.data) setUsers(response.data)
  } catch (error) {
    console.log(error)
  }
}

async function createUser(user: User, e: React.SubmitEvent) {
  e.preventDefault()
  try {
    const response = await axios.post(`${server_url}/users`, {
      ...user,
      age: Number(user.age),
    })
  } catch (error) {
    console.log(error)
  }
}

export { getUsers, createUser }
