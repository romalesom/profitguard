import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Calculation.css'

function Calculation() {
  const navigate = useNavigate()
  const [inputData, setInputData] = useState(null)
  const [results, setResults] = useState(null)

  useEffect(() => {
    const savedInputData = localStorage.getItem('currentInputData')
    const savedMasterData = localStorage.getItem('masterdata')

    if (!savedInputData || !savedMasterData) {
      navigate('/inputdata')
      return
    }

    const input = JSON.parse(savedInputData)
    const master = JSON.parse(savedMasterData)

    setInputData(input)

    // Dummy-Berechnung - später mit echten Formeln ersetzen
    const lq2Preis = 31250
    const lq1Preis = 37500
    const lqWert = 12.80
    const bewertung = 'Optimal'

    const calculatedResults = {
      lq2Preis,
      lq1Preis,
      lqWert,
      bewertung
    }

    setResults(calculatedResults)

    // Speichere den Auftrag
    const auftrag = {
      id: Date.now(),
      name: input.auftragsName,
      date: new Date().toISOString(),
      inputData: input,
      results: calculatedResults
    }

    const existingAuftraege = JSON.parse(localStorage.getItem('auftraege') || '[]')
    existingAuftraege.push(auftrag)
    localStorage.setItem('auftraege', JSON.stringify(existingAuftraege))

  }, [navigate])

  const formatNumber = (value) => {
    return new Intl.NumberFormat('de-DE').format(value)
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(value)
  }

  if (!inputData || !results) {
    return (
      <div className="page-container">
        <div className="page-content">
          <p>Lädt Berechnungen...</p>
        </div>
      </div>
    )
  }

  const getBewertungClass = () => {
    if (results.lqWert > 10) return 'optimal'
    if (results.lqWert > 5) return 'gut'
    return 'niedrig'
  }

  return (
    <div className="page-container">
      <div className="page-content calculation-page">
        <h1>Preisempfehlungen</h1>

        <div className="calculation-layout">
          <div className="input-summary">
            <h2>Eingabedaten</h2>

            <div className="summary-item">
              <span className="summary-label">Stundenverbrauch:</span>
              <span className="summary-value">{formatNumber(inputData.stundenVerbrauch)} Std</span>
            </div>

            <div className="summary-item">
              <span className="summary-label">Materialverbrauch:</span>
              <span className="summary-value">{formatCurrency(inputData.materialVerbrauch)}</span>
            </div>

            <div className="summary-item">
              <span className="summary-label">Fremdleistung + Geräte:</span>
              <span className="summary-value">{formatCurrency(inputData.fremdleistung)}</span>
            </div>

            {inputData.preisEinschaetzung && (
              <div className="summary-item">
                <span className="summary-label">Deine Preiseinschätzung:</span>
                <span className="summary-value">{formatCurrency(inputData.preisEinschaetzung)}</span>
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
            <h2>Berechnete Preisempfehlungen</h2>

            <div className="result-card neutral">
              <h3>LQ2-Preis (Break-Even)</h3>
              <div className="result-value">{formatCurrency(results.lq2Preis)}</div>
              <p className="result-description">Mindestpreis ohne Verlust</p>
            </div>

            <div className="result-card positive">
              <h3>LQ1-Preis (Mit Gewinn)</h3>
              <div className="result-value">{formatCurrency(results.lq1Preis)}</div>
              <p className="result-description">Empfohlener Verkaufspreis mit Gewinn</p>
            </div>

            <div className={`result-card evaluation ${getBewertungClass()}`}>
              <div className="evaluation-icon">✓</div>
              <h3>{results.bewertung} (LQ: {results.lqWert.toFixed(2)})</h3>
              <p className="result-description">Preisbewertung</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calculation
