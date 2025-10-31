import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <div className="home-content">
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
          onClick={() => navigate('/masterdata')}
        >
          Start Profitability Check
        </button>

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
    </div>
  )
}

export default Home
