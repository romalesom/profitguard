import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ordersApi } from '../services/api'
import auth from '../services/auth'
import './Calculation.css'

function Calculation() {
  const navigate = useNavigate()
  const [inputData, setInputData] = useState(null)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    if (!auth.isLoggedIn()) {
      navigate('/')
      return
    }

    const savedInputData = sessionStorage.getItem('orderInputData')

    if (!savedInputData) {
      navigate('/inputdata')
      return
    }

    const input = JSON.parse(savedInputData)
    setInputData(input)

    // Create order via API which will calculate results
    createOrder(input)
  }, [navigate])

  const createOrder = async (input) => {
    try {
      setLoading(true)

      const orderData = {
        name: input.name,
        inputData: {
          hoursRequired: parseFloat(input.hoursRequired) || 0,
          materialCosts: parseFloat(input.materialCosts) || 0,
          externalServices: parseFloat(input.externalServices) || 0,
          priceEstimate: input.priceEstimate ? parseFloat(input.priceEstimate) : null
        }
      }

      const createdOrder = await ordersApi.create(orderData)

      if (createdOrder && createdOrder.results) {
        setResults(createdOrder.results)
      }

      // Clear sessionStorage after successful creation
      sessionStorage.removeItem('orderInputData')
    } catch (error) {
      console.error('Error creating order:', error)
      alert('Error creating order: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const formatNumber = (value) => {
    return new Intl.NumberFormat('de-DE').format(value)
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(value)
  }

  if (!inputData || !results || loading) {
    return (
      <div className="page-container">
        <div className="page-content">
          <p>{loading ? 'Calculating...' : 'Loading calculations...'}</p>
        </div>
      </div>
    )
  }

  const getBewertungClass = () => {
    const lqValue = parseFloat(results.lqValue) || 0
    if (lqValue > 10) return 'optimal'
    if (lqValue > 5) return 'gut'
    return 'niedrig'
  }

  return (
    <div className="page-container">
      <div className="page-content calculation-page">
        <h1>Price Recommendations</h1>

        <div className="calculation-layout">
          <div className="input-summary">
            <h2>Input Data</h2>

            <div className="summary-item">
              <span className="summary-label">Hours Required:</span>
              <span className="summary-value">{formatNumber(inputData.hoursRequired)} hrs</span>
            </div>

            <div className="summary-item">
              <span className="summary-label">Material Costs:</span>
              <span className="summary-value">{formatCurrency(inputData.materialCosts)}</span>
            </div>

            <div className="summary-item">
              <span className="summary-label">External Services + Equipment:</span>
              <span className="summary-value">{formatCurrency(inputData.externalServices)}</span>
            </div>

            {inputData.priceEstimate && (
              <div className="summary-item">
                <span className="summary-label">Your Price Estimate:</span>
                <span className="summary-value">{formatCurrency(inputData.priceEstimate)}</span>
              </div>
            )}

            <button
              className="secondary-button"
              onClick={() => navigate('/inputdata')}
            >
              Change Input Data
            </button>
          </div>

          <div className="results-section">
            <h2>Calculated Price Recommendations</h2>

            <div className="result-card neutral">
              <h3>LQ2 Price (Break-Even)</h3>
              <div className="result-value">{formatCurrency(results.lq2Price)}</div>
              <p className="result-description">Minimum price without loss</p>
            </div>

            <div className="result-card positive">
              <h3>LQ1 Price (With Profit)</h3>
              <div className="result-value">{formatCurrency(results.lq1Price)}</div>
              <p className="result-description">Recommended selling price with profit</p>
            </div>

            <div className={`result-card evaluation ${getBewertungClass()}`}>
              <div className="evaluation-icon">✓</div>
              <h3>{results.evaluation} (LQ: {parseFloat(results.lqValue).toFixed(2)})</h3>
              <p className="result-description">Price Evaluation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calculation
