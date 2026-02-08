import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import NotFound from './components/NotFound'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <Router>
        <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex justify-between items-center">
            <Link to="/" className="text-white text-2xl font-bold hover:text-gray-200 transition duration-300">
              ABC Company
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="text-white hover:text-gray-200 transition duration-300 font-medium">
                Home
              </Link>
              <Link to="/about" className="text-white hover:text-gray-200 transition duration-300 font-medium">
                About
              </Link>
              <Link to="/contact" className="text-white hover:text-gray-200 transition duration-300 font-medium">
                Contact
              </Link>
            </div>
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-white focus:outline-none"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                </svg>
              </button>
            </div>
          </div>
          {isOpen && (
            <div className="md:hidden bg-blue-700 px-4 sm:px-6 py-2">
              <Link to="/" className="block text-white hover:text-gray-200 py-2 transition duration-300" onClick={toggleMenu}>
                Home
              </Link>
              <Link to="/about" className="block text-white hover:text-gray-200 py-2 transition duration-300" onClick={toggleMenu}>
                About
              </Link>
              <Link to="/contact" className="block text-white hover:text-gray-200 py-2 transition duration-300" onClick={toggleMenu}>
                Contact
              </Link>
            </div>
          )}
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
