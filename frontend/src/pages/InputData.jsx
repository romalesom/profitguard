import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import auth from '../services/auth'
import './InputData.css'

function InputData() {
  const navigate = useNavigate()

  // Check if user is logged in
  useEffect(() => {
    if (!auth.isLoggedIn()) {
      navigate('/')
    }
  }, [navigate])

  const [formData, setFormData] = useState({
    name: '',
    hoursRequired: '',
    materialCosts: '',
    externalServices: '',
    priceEstimate: ''
  })

  const formatNumber = (value) => {
    if (!value) return ''
    const number = value.replace(/\./g, '')
    return new Intl.NumberFormat('de-DE').format(number)
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'name') {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    } else {
      const numericValue = value.replace(/\./g, '').replace(/[^\d]/g, '')
      setFormData(prev => ({
        ...prev,
        [name]: numericValue
      }))
    }
  }

  const isFormValid = () => {
    return formData.name.trim() &&
           formData.hoursRequired &&
           formData.materialCosts &&
           formData.externalServices
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isFormValid()) {
      // Store input data in sessionStorage for Calculation page
      sessionStorage.setItem('orderInputData', JSON.stringify(formData))
      navigate('/calculation')
    }
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Order Data</h1>
        <p className="page-description">
          Enter project-specific data. Fields marked with * are required.
        </p>

        <form onSubmit={handleSubmit} className="data-form">
          <div className="form-grid input-data-grid">
            <div className="form-group">
              <label htmlFor="name">
                Order Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Project Alpha"
                className={!formData.name.trim() ? 'required-field' : ''}
              />
            </div>

            <div className="form-group">
              <label htmlFor="hoursRequired">
                Hours Required <span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="hoursRequired"
                  name="hoursRequired"
                  value={formatNumber(formData.hoursRequired)}
                  onChange={handleChange}
                  placeholder="0"
                  className={!formData.hoursRequired ? 'required-field' : ''}
                />
                <span className="unit">hrs</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="materialCosts">
                Material Costs <span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="materialCosts"
                  name="materialCosts"
                  value={formatNumber(formData.materialCosts)}
                  onChange={handleChange}
                  placeholder="0"
                  className={!formData.materialCosts ? 'required-field' : ''}
                />
                <span className="currency">€</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="externalServices">
                External Services + Equipment <span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="externalServices"
                  name="externalServices"
                  value={formatNumber(formData.externalServices)}
                  onChange={handleChange}
                  placeholder="0"
                  className={!formData.externalServices ? 'required-field' : ''}
                />
                <span className="currency">€</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="priceEstimate">
                Your Price Estimate
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="priceEstimate"
                  name="priceEstimate"
                  value={formatNumber(formData.priceEstimate)}
                  onChange={handleChange}
                  placeholder="0"
                />
                <span className="currency">€</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className={`submit-button ${!isFormValid() ? 'disabled' : ''}`}
            disabled={!isFormValid()}
          >
            Check Profitability
          </button>
        </form>
      </div>
    </div>
  )
}

export default InputData
