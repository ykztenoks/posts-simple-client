import { useEffect, useState } from "react"
import { getUsers, createUser } from "../lib/users"
import CreateUser from "../components/CreateUser"

export default function Users() {
  const [users, setUsers] = useState<User[] | null>(null)
  const [toggleForm, setToggleForm] = useState(false)

  useEffect(() => {
    getUsers(setUsers)
  }, [])

  return (
    <div>
      <h2> Users in our app:</h2>
      {users ? (
        users.map((user) => (
          <div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))
      ) : (
        <p>no users yet</p>
      )}
      <button onClick={() => setToggleForm(!toggleForm)}>
        {!toggleForm ? "Create new user" : "Close form"}
      </button>
      {toggleForm && <CreateUser createUser={createUser} />}
    </div>
  )
}
