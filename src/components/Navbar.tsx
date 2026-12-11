import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-evenly h-12 border border-y-blue-100">
      <Link to="/">homepage</Link>
      <Link to="/posts">posts</Link>
      <Link to="/users">users</Link>
    </nav>
  )
}
