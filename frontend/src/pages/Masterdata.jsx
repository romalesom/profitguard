import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { masterDataApi } from '../services/api'
import auth from '../services/auth'
import './Masterdata.css'

function Masterdata() {
  const navigate = useNavigate()

  // Check if user is logged in
  useEffect(() => {
    if (!auth.isLoggedIn()) {
      navigate('/')
    }
  }, [navigate])

  const [formData, setFormData] = useState({
    revenue: '',
    materialCosts: '',
    personnelCostsProduction: '',
    personnelCostsAdministration: '',
    productionCapacityHours: '',
    depreciation: '',
    rentFacilityCosts: '',
    insuranceContributions: '',
    marketingTravelCosts: '',
    vehicleCosts: '',
    businessTaxes: '',
    costsGoodsDelivery: '',
    leasing: '',
    itCosts: '',
    machineryCosts: '',
    repairs: '',
    interestExpenses: '',
    otherCosts: '',
    targetProfit: ''
  })

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadMasterData()
  }, [])

  const loadMasterData = async () => {
    try {
      setLoading(true)
      const data = await masterDataApi.getLatest()
      if (data) {
        // Convert backend response to form format
        setFormData({
          revenue: data.revenue?.toString() || '',
          materialCosts: data.materialCosts?.toString() || '',
          personnelCostsProduction: data.personnelCostsProduction?.toString() || '',
          personnelCostsAdministration: data.personnelCostsAdministration?.toString() || '',
          productionCapacityHours: data.productionCapacityHours?.toString() || '',
          depreciation: data.depreciation?.toString() || '',
          rentFacilityCosts: data.rentFacilityCosts?.toString() || '',
          insuranceContributions: data.insuranceContributions?.toString() || '',
          marketingTravelCosts: data.marketingTravelCosts?.toString() || '',
          vehicleCosts: data.vehicleCosts?.toString() || '',
          businessTaxes: data.businessTaxes?.toString() || '',
          costsGoodsDelivery: data.costsGoodsDelivery?.toString() || '',
          leasing: data.leasing?.toString() || '',
          itCosts: data.itCosts?.toString() || '',
          machineryCosts: data.machineryCosts?.toString() || '',
          repairs: data.repairs?.toString() || '',
          interestExpenses: data.interestExpenses?.toString() || '',
          otherCosts: data.otherCosts?.toString() || '',
          targetProfit: data.targetProfit?.toString() || ''
        })
      }
    } catch (error) {
      console.error('Error loading master data:', error)
      // Don't alert if it's just a 404 (no data exists yet)
      if (!error.message.includes('404')) {
        alert('Error loading master data: ' + error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  const formatNumber = (value) => {
    if (!value) return ''
    const number = value.replace(/\./g, '')
    return new Intl.NumberFormat('de-DE').format(number)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    const numericValue = value.replace(/\./g, '').replace(/[^\d]/g, '')

    setFormData(prev => ({
      ...prev,
      [name]: numericValue
    }))
  }

  const isFormValid = () => {
    return formData.revenue &&
           formData.materialCosts &&
           formData.personnelCostsProduction &&
           formData.personnelCostsAdministration &&
           formData.productionCapacityHours &&
           formData.targetProfit
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isFormValid()) return

    try {
      setLoading(true)

      // Convert form data to API format
      const apiData = {
        revenue: parseFloat(formData.revenue) || 0,
        materialCosts: parseFloat(formData.materialCosts) || 0,
        personnelCostsProduction: parseFloat(formData.personnelCostsProduction) || 0,
        personnelCostsAdministration: parseFloat(formData.personnelCostsAdministration) || 0,
        productionCapacityHours: parseFloat(formData.productionCapacityHours) || 0,
        depreciation: parseFloat(formData.depreciation) || null,
        rentFacilityCosts: parseFloat(formData.rentFacilityCosts) || null,
        insuranceContributions: parseFloat(formData.insuranceContributions) || null,
        marketingTravelCosts: parseFloat(formData.marketingTravelCosts) || null,
        vehicleCosts: parseFloat(formData.vehicleCosts) || null,
        businessTaxes: parseFloat(formData.businessTaxes) || null,
        costsGoodsDelivery: parseFloat(formData.costsGoodsDelivery) || null,
        leasing: parseFloat(formData.leasing) || null,
        itCosts: parseFloat(formData.itCosts) || null,
        machineryCosts: parseFloat(formData.machineryCosts) || null,
        repairs: parseFloat(formData.repairs) || null,
        interestExpenses: parseFloat(formData.interestExpenses) || null,
        otherCosts: parseFloat(formData.otherCosts) || null,
        targetProfit: parseFloat(formData.targetProfit) || 0
      }

      await masterDataApi.create(apiData)
      alert('Master data saved successfully!')
      navigate('/inputdata')
    } catch (error) {
      console.error('Error saving master data:', error)
      alert('Error saving master data: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { name: 'revenue', label: 'Revenue', required: true },
    { name: 'materialCosts', label: 'Material Costs', required: true },
    { name: 'personnelCostsProduction', label: 'Personnel Costs (Production)', required: true },
    { name: 'personnelCostsAdministration', label: 'Personnel Costs (Administration)', required: true },
    { name: 'productionCapacityHours', label: 'Total Production Capacity (billable hours)', required: true },
    { name: 'depreciation', label: 'Depreciation', required: false },
    { name: 'rentFacilityCosts', label: 'Rent / Facility Costs', required: false },
    { name: 'insuranceContributions', label: 'Insurance / Contributions', required: false },
    { name: 'marketingTravelCosts', label: 'Marketing and Travel Costs', required: false },
    { name: 'vehicleCosts', label: 'Vehicle Costs', required: false },
    { name: 'businessTaxes', label: 'Business Taxes', required: false },
    { name: 'costsGoodsDelivery', label: 'Costs of Goods Delivery', required: false },
    { name: 'leasing', label: 'Leasing', required: false },
    { name: 'itCosts', label: 'IT Costs', required: false },
    { name: 'machineryCosts', label: 'Machinery Costs', required: false },
    { name: 'repairs', label: 'Repairs', required: false },
    { name: 'interestExpenses', label: 'Interest Expenses', required: false },
    { name: 'otherCosts', label: 'Other Costs', required: false },
    { name: 'targetProfit', label: 'Target Profit', required: true }
  ]

  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Master Data</h1>
        <p className="page-description">
          Enter your operational base data. Fields marked with * are required.
        </p>

        <form onSubmit={handleSubmit} className="data-form">
          <div className="form-grid">
            {fields.map(field => (
              <div key={field.name} className="form-group">
                <label htmlFor={field.name}>
                  {field.label} {field.required && <span className="required">*</span>}
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    id={field.name}
                    name={field.name}
                    value={formatNumber(formData[field.name])}
                    onChange={handleChange}
                    placeholder="0"
                    className={field.required && !formData[field.name] ? 'required-field' : ''}
                  />
                  <span className="currency">€</span>
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className={`submit-button ${!isFormValid() || loading ? 'disabled' : ''}`}
            disabled={!isFormValid() || loading}
          >
            {loading ? 'Saving...' : 'Proceed with Order Data'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Masterdata
