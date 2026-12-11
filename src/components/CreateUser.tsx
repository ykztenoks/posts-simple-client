import { useState } from "react"

export default function CreateUser({ createUser }: CreateUserProps) {
  const [newUser, setNewUser] = useState({
    name: "",
    age: 0,
    email: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewUser((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => createUser(newUser, e)}
    >
      <label>Name</label>
      <input
        type="text"
        name="name"
        value={newUser.name}
        onChange={handleChange}
      />

      <label>Email</label>
      <input
        type="text"
        name="email"
        value={newUser.email}
        onChange={handleChange}
      />

      <label>Age</label>
      <input
        type="number"
        name="age"
        value={newUser.age}
        onChange={handleChange}
      />

      <button type="submit">Create</button>
    </form>
  )
}
