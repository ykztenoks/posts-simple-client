import "./App.css"
import { Routes, Route, Link } from "react-router"
import Homepage from "./pages/Homepage"
import Users from "./pages/Users"
import NotFound from "./pages/NotFound"
import Posts from "./pages/Posts"
import Navbar from "./components/Navbar"
function App() {
  return (
    <>
      <Navbar />
      <Link to={".."}>back</Link>
      <div className="app">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/users" element={<Users />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}

export default App
