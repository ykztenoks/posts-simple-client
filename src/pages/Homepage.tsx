import { Link } from "react-router-dom"

export default function Homepage() {
  return (
    <div className="flex flex-col items-center">
      <h1>Homepage</h1>
      <Link to="/posts">
        <button className="p-2 border-b border-b-blue-100">Check posts</button>
      </Link>
      <Link to="/users">
        <button className="p-2 border-b border-b-blue-100">Check users</button>
      </Link>
    </div>
  )
}
