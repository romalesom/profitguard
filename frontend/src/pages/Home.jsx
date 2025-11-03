import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import auth from '../services/auth'
import LoginModal from '../components/LoginModal'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [companyName, setCompanyName] = useState('')
  const [showLoginModal, setShowLoginModal] = useState(false)

  useEffect(() => {
    const customer = auth.getCustomer()
    if (customer) {
      setIsLoggedIn(true)
      setCompanyName(customer.companyName)
    }

    // Listen for auth changes
    const handleAuthChange = () => {
      const updatedCustomer = auth.getCustomer()
      if (updatedCustomer) {
        setIsLoggedIn(true)
        setCompanyName(updatedCustomer.companyName)
      } else {
        setIsLoggedIn(false)
        setCompanyName('')
      }
    }
    window.addEventListener('auth-change', handleAuthChange)

    return () => {
      window.removeEventListener('auth-change', handleAuthChange)
    }
  }, [])

  const handleLogin = async (companyName) => {
    try {
      const customer = await auth.loginOrRegister(companyName)
      setIsLoggedIn(true)
      setCompanyName(customer.companyName)
    } catch (error) {
      throw error
    }
  }

  const handleLogout = () => {
    auth.logout()
    setIsLoggedIn(false)
    setCompanyName('')
  }

  const handleStartClick = () => {
    if (isLoggedIn) {
      // Already logged in, proceed
      return
    }
    // Not logged in, show login modal
    setShowLoginModal(true)
  }

  return (
    <div className="home">
      <div className="home-content">
        {isLoggedIn && (
          <div className="welcome-banner">
            <p>Welcome back, <strong>{companyName}</strong>!</p>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}

        <h1>ProfitGuard</h1>
        <p className="subtitle">
          Your intelligent tool for precise price calculation and profitability analysis
        </p>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Manage Master Data</h3>
            <p>Record your operational data and cost structure</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Calculate Orders</h3>
            <p>Calculate optimal prices for your projects</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Check Profitability</h3>
            <p>Get break-even and profit recommendations</p>
          </div>
        </div>

        <button
          className="cta-button"
          onClick={handleStartClick}
        >
          {isLoggedIn ? 'Manage Your Data' : 'Start Profitability Check'}
        </button>

        {isLoggedIn && (
          <div className="action-buttons">
            <button
              className="action-btn"
              onClick={() => navigate('/masterdata')}
            >
              Master Data
            </button>
            <button
              className="action-btn"
              onClick={() => navigate('/inputdata')}
            >
              Order Data
            </button>
            <button
              className="action-btn"
              onClick={() => navigate('/orders')}
            >
              View Orders
            </button>
          </div>
        )}

        <div className="instructions">
          <h2>How it works</h2>
          <ol>
            <li>
              <strong>Enter Master Data:</strong> Record your operational base data such as revenue, costs, and capacities
            </li>
            <li>
              <strong>Enter Order Data:</strong> Provide project-specific information such as hours and material consumption
            </li>
            <li>
              <strong>Check Profitability:</strong> Get instant break-even prices and recommended selling prices with profit
            </li>
            <li>
              <strong>Manage Orders:</strong> All calculated orders are saved and can be viewed at any time
            </li>
          </ol>
        </div>
      </div>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  )
}

export default Home
