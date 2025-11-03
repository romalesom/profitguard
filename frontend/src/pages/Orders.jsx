import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ordersApi } from '../services/api'
import auth from '../services/auth'
import './Orders.css'

function Orders() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if user is logged in
    if (!auth.isLoggedIn()) {
      navigate('/')
      return
    }
    loadOrders()
  }, [navigate])

  const loadOrders = async () => {
    try {
      setLoading(true)
      const data = await ordersApi.getAll()
      setOrders(data || [])
    } catch (error) {
      console.error('Error loading orders:', error)
      alert('Error loading orders: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteOrder = async (e, id) => {
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await ordersApi.delete(id)
        setOrders(orders.filter(o => o.id !== id))
      } catch (error) {
        console.error('Error deleting order:', error)
        alert('Error deleting order: ' + error.message)
      }
    }
  }

  const handleDeleteAll = async () => {
    if (window.confirm('Are you sure you want to delete ALL orders? This action cannot be undone.')) {
      try {
        // Delete all orders one by one
        await Promise.all(orders.map(order => ordersApi.delete(order.id)))
        setOrders([])
      } catch (error) {
        console.error('Error deleting all orders:', error)
        alert('Error deleting all orders: ' + error.message)
      }
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(value)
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

  const handleOrderClick = (id) => {
    navigate(`/orders/${id}`)
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <div className="orders-header">
          <div>
            <h1>Orders</h1>
            <p className="page-description">
              Overview of all saved orders and their price calculations.
            </p>
          </div>
          {orders.length > 0 && (
            <button
              className="delete-all-button"
              onClick={handleDeleteAll}
            >
              Delete All Orders
            </button>
          )}
        </div>

        {loading ? (
          <div className="empty-state">
            <p>Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No orders yet</h3>
            <p>Create your first order via "Order Data"</p>
            <button
              className="cta-button-small"
              onClick={() => navigate('/inputdata')}
            >
              Create New Order
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div
                key={order.id}
                className="order-card"
                onClick={() => handleOrderClick(order.id)}
              >
                <div className="order-header">
                  <h3>{order.name}</h3>
                  <span className="order-date">{formatDate(order.createdAt)}</span>
                </div>

                <div className="order-results">
                  <div className="result-item">
                    <span className="result-label">LQ2 Price (Break-Even)</span>
                    <span className="result-value neutral">
                      {formatCurrency(order.results?.lq2Price || 0)}
                    </span>
                  </div>

                  <div className="result-item">
                    <span className="result-label">LQ1 Price (With Profit)</span>
                    <span className="result-value positive">
                      {formatCurrency(order.results?.lq1Price || 0)}
                    </span>
                  </div>

                  <div className="result-item">
                    <span className="result-label">Price Evaluation</span>
                    <span className="result-value bewertung">
                      {order.results?.evaluation || 'N/A'} (LQ: {parseFloat(order.results?.lqValue || 0).toFixed(2)})
                    </span>
                  </div>
                </div>

                <div className="order-footer">
                  <button
                    className="delete-order-button"
                    onClick={(e) => handleDeleteOrder(e, order.id)}
                  >
                    Delete
                  </button>
                  <span className="view-details">View Details →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders
