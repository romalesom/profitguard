import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Masterdata.css'

function Masterdata() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    umsatzErloese: '',
    materialEinsatz: '',
    personalKostenProduktion: '',
    personalKostenVerwaltung: '',
    stundenKapazitaet: '',
    abschreibungen: '',
    raumKosten: '',
    versicherung: '',
    werbeKosten: '',
    kfzKosten: '',
    betrieblicheSteuern: '',
    kostenWarenabgabe: '',
    leasing: '',
    edvKosten: '',
    maschinenKosten: '',
    reparaturen: '',
    zinsaufwendungen: '',
    sonstigeKosten: '',
    planGewinn: ''
  })

  useEffect(() => {
    const saved = localStorage.getItem('masterdata')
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
    const numericValue = value.replace(/\./g, '').replace(/[^\d]/g, '')

    setFormData(prev => ({
      ...prev,
      [name]: numericValue
    }))
  }

  const isFormValid = () => {
    return formData.umsatzErloese &&
           formData.materialEinsatz &&
           formData.personalKostenProduktion &&
           formData.personalKostenVerwaltung &&
           formData.stundenKapazitaet &&
           formData.planGewinn
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isFormValid()) {
      localStorage.setItem('masterdata', JSON.stringify(formData))
      navigate('/inputdata')
    }
  }

  const fields = [
    { name: 'umsatzErloese', label: 'Umsatzerlöse', required: true },
    { name: 'materialEinsatz', label: 'Materialeinsatz', required: true },
    { name: 'personalKostenProduktion', label: 'Personalkosten (Produktion)', required: true },
    { name: 'personalKostenVerwaltung', label: 'Personalkosten (Verwaltung)', required: true },
    { name: 'stundenKapazitaet', label: 'Stundenkapazität der gesamten Produktion', required: true },
    { name: 'abschreibungen', label: 'Abschreibungen', required: false },
    { name: 'raumKosten', label: 'Raumkosten', required: false },
    { name: 'versicherung', label: 'Versicherung / Beiträge', required: false },
    { name: 'werbeKosten', label: 'Werbe- und Reisekosten', required: false },
    { name: 'kfzKosten', label: 'Kfz Kosten', required: false },
    { name: 'betrieblicheSteuern', label: 'Betriebliche Steuern', required: false },
    { name: 'kostenWarenabgabe', label: 'Kosten der Warenabgabe', required: false },
    { name: 'leasing', label: 'Leasing', required: false },
    { name: 'edvKosten', label: 'EDV Kosten', required: false },
    { name: 'maschinenKosten', label: 'Maschinenkosten', required: false },
    { name: 'reparaturen', label: 'Reparaturen', required: false },
    { name: 'zinsaufwendungen', label: 'Zinsaufwendungen', required: false },
    { name: 'sonstigeKosten', label: 'Sonstige Kosten', required: false },
    { name: 'planGewinn', label: 'Plangewinn', required: true }
  ]

  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Stammdaten</h1>
        <p className="page-description">
          Erfassen Sie Ihre betrieblichen Grunddaten. Felder mit * sind Pflichtfelder.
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
            className={`submit-button ${!isFormValid() ? 'disabled' : ''}`}
            disabled={!isFormValid()}
          >
            Proceed with Order Data
          </button>
        </form>
      </div>
    </div>
  )
}

export default Masterdata
