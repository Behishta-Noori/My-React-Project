import { Route, Routes, Link } from "react-router-dom"
import MainLayout from "./Layouts/MainLayout"
import Home from "./pages/home"
import About from "./pages/about"
import Contact from "./pages/contact"
import Dashboard from "./pages/dashboard"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />}/>
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </>
  )
}

export default App