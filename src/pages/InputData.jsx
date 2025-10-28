import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './InputData.css'

function InputData() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    auftragsName: '',
    stundenVerbrauch: '',
    materialVerbrauch: '',
    fremdleistung: '',
    preisEinschaetzung: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('currentInputData')
    if (saved) {
      setFormData(JSON.parse(saved))
    }
  }, [])

  const formatNumber = (value) => {
    if (!value) return ''
    const number = value.replace(/\./g, '')
    return new Intl.NumberFormat('de-DE').format(number)
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'auftragsName') {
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

    const updatedData = { ...formData, [name]: name === 'auftragsName' ? value : value.replace(/\./g, '').replace(/[^\d]/g, '') }
    localStorage.setItem('currentInputData', JSON.stringify(updatedData))
  }

  const isFormValid = () => {
    return formData.auftragsName.trim() &&
           formData.stundenVerbrauch &&
           formData.materialVerbrauch &&
           formData.fremdleistung
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isFormValid()) {
      navigate('/calculation')
    }
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Auftragsdaten</h1>
        <p className="page-description">
          Erfassen Sie die projektspezifischen Daten. Felder mit * sind Pflichtfelder.
        </p>

        <form onSubmit={handleSubmit} className="data-form">
          <div className="form-grid input-data-grid">
            <div className="form-group">
              <label htmlFor="auftragsName">
                Auftragsname <span className="required">*</span>
              </label>
              <input
                type="text"
                id="auftragsName"
                name="auftragsName"
                value={formData.auftragsName}
                onChange={handleChange}
                placeholder="z.B. Projekt Alpha"
                className={!formData.auftragsName.trim() ? 'required-field' : ''}
              />
            </div>

            <div className="form-group">
              <label htmlFor="stundenVerbrauch">
                Stundenverbrauch des Auftrags <span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="stundenVerbrauch"
                  name="stundenVerbrauch"
                  value={formatNumber(formData.stundenVerbrauch)}
                  onChange={handleChange}
                  placeholder="0"
                  className={!formData.stundenVerbrauch ? 'required-field' : ''}
                />
                <span className="unit">Std</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="materialVerbrauch">
                Materialverbrauch des Auftrags <span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="materialVerbrauch"
                  name="materialVerbrauch"
                  value={formatNumber(formData.materialVerbrauch)}
                  onChange={handleChange}
                  placeholder="0"
                  className={!formData.materialVerbrauch ? 'required-field' : ''}
                />
                <span className="currency">€</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="fremdleistung">
                Eingekaufte Fremdleistung + Geräte <span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="fremdleistung"
                  name="fremdleistung"
                  value={formatNumber(formData.fremdleistung)}
                  onChange={handleChange}
                  placeholder="0"
                  className={!formData.fremdleistung ? 'required-field' : ''}
                />
                <span className="currency">€</span>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="preisEinschaetzung">
                Preiseinschätzung
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="preisEinschaetzung"
                  name="preisEinschaetzung"
                  value={formatNumber(formData.preisEinschaetzung)}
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
