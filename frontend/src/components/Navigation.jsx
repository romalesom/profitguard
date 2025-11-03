import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import auth from '../services/auth'
import './Navigation.css'

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Check login status
    setIsLoggedIn(auth.isLoggedIn())

    // Listen for auth changes (login/logout in same tab)
    const handleAuthChange = () => {
      setIsLoggedIn(auth.isLoggedIn())
    }
    window.addEventListener('auth-change', handleAuthChange)

    // Listen for storage changes (in case user logs in/out in another tab)
    const handleStorageChange = () => {
      setIsLoggedIn(auth.isLoggedIn())
    }
    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('auth-change', handleAuthChange)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [location])

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const handleNavClick = (path) => {
    navigate(path)
    setMenuOpen(false)
  }

  // Hide navigation menu items on home page when not logged in
  const isHomePage = location.pathname === '/'
  const showMenu = isLoggedIn || !isHomePage

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="logo">
          ProfitGuard
        </Link>

        {showMenu && (
          <>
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
          </>
        )}
      </div>
    </nav>
  )
}

export default Navigation
