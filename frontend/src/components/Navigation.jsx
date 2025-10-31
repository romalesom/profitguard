import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const handleNavClick = (path) => {
    navigate(path)
    setMenuOpen(false)
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="logo">
          ProfitGuard
        </Link>

        <button
          className={`burger ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <button onClick={() => handleNavClick('/masterdata')} className="nav-link">
            Master Data
          </button>
          <button onClick={() => handleNavClick('/inputdata')} className="nav-link">
            Input Data
          </button>
          <button onClick={() => handleNavClick('/orders')} className="nav-link">
            Orders
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
