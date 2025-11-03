import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ordersApi } from '../services/api'
import auth from '../services/auth'
import './OrderDetail.css'

function OrderDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    if (!auth.isLoggedIn()) {
      navigate('/')
      return
    }
    loadOrder()
  }, [id, navigate])

  const loadOrder = async () => {
    try {
      setLoading(true)
      const data = await ordersApi.getById(id)
      if (data) {
        setOrder(data)
      } else {
        navigate('/orders')
      }
    } catch (error) {
      console.error('Error loading order:', error)
      alert('Error loading order: ' + error.message)
      navigate('/orders')
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(value)
  }

  const formatNumber = (value) => {
    return new Intl.NumberFormat('de-DE').format(value)
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!order || loading) {
    return (
      <div className="page-container">
        <div className="page-content">
          <p>{loading ? 'Loading order...' : 'Order not found'}</p>
        </div>
      </div>
    )
  }

  const getBewertungClass = () => {
    const lqValue = parseFloat(order.results?.lqValue) || 0
    if (lqValue > 10) return 'optimal'
    if (lqValue > 5) return 'gut'
    return 'niedrig'
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <button
          className="back-button"
          onClick={() => navigate('/orders')}
        >
          ← Back to Overview
        </button>

        <div className="detail-header">
          <h1>{order.name}</h1>
          <span className="detail-date">{formatDate(order.createdAt)}</span>
        </div>

        <div className="detail-layout">
          <div className="detail-section">
            <h2>Input Data</h2>
            <div className="detail-card">
              <div className="detail-item">
                <span className="detail-label">Hours Required</span>
                <span className="detail-value">{formatNumber(order.inputData?.hoursRequired || 0)} hrs</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Material Costs</span>
                <span className="detail-value">{formatCurrency(order.inputData?.materialCosts || 0)}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">External Services + Equipment</span>
                <span className="detail-value">{formatCurrency(order.inputData?.externalServices || 0)}</span>
              </div>

              {order.inputData?.priceEstimate && (
                <div className="detail-item">
                  <span className="detail-label">Price Estimate</span>
                  <span className="detail-value">{formatCurrency(order.inputData.priceEstimate)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="detail-section">
            <h2>Calculation Results</h2>

            <div className="result-card neutral">
              <h3>LQ2 Price (Break-Even)</h3>
              <div className="result-value">{formatCurrency(order.results?.lq2Price || 0)}</div>
              <p className="result-description">Minimum price without loss</p>
            </div>

            <div className="result-card positive">
              <h3>LQ1 Price (With Profit)</h3>
              <div className="result-value">{formatCurrency(order.results?.lq1Price || 0)}</div>
              <p className="result-description">Recommended selling price with profit</p>
            </div>

            <div className={`result-card evaluation ${getBewertungClass()}`}>
              <div className="evaluation-icon">✓</div>
              <h3>{order.results?.evaluation || 'N/A'} (LQ: {parseFloat(order.results?.lqValue || 0).toFixed(2)})</h3>
              <p className="result-description">Price Evaluation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetail
