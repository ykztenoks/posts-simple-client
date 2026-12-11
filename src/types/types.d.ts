interface User {
  id?: string
  name: string
  email: string
  age?: number
}

interface CreateUserProps {
  createUser: (user: User, e: React.SubmitEvent) => Promise<void>
}
