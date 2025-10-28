import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './AuftragDetail.css'

function AuftragDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [auftrag, setAuftrag] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('auftraege')
    if (saved) {
      const auftraege = JSON.parse(saved)
      const found = auftraege.find(a => a.id === parseInt(id))
      if (found) {
        setAuftrag(found)
      } else {
        navigate('/auftraege')
      }
    } else {
      navigate('/auftraege')
    }
  }, [id, navigate])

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
    return new Date(dateString).toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!auftrag) {
    return (
      <div className="page-container">
        <div className="page-content">
          <p>Lädt Auftrag...</p>
        </div>
      </div>
    )
  }

  const getBewertungClass = () => {
    if (auftrag.results.lqWert > 10) return 'optimal'
    if (auftrag.results.lqWert > 5) return 'gut'
    return 'niedrig'
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <button
          className="back-button"
          onClick={() => navigate('/auftraege')}
        >
          ← Zurück zur Übersicht
        </button>

        <div className="detail-header">
          <h1>{auftrag.name}</h1>
          <span className="detail-date">{formatDate(auftrag.date)}</span>
        </div>

        <div className="detail-layout">
          <div className="detail-section">
            <h2>Eingabedaten</h2>
            <div className="detail-card">
              <div className="detail-item">
                <span className="detail-label">Stundenverbrauch</span>
                <span className="detail-value">{formatNumber(auftrag.inputData.stundenVerbrauch)} Std</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Materialverbrauch</span>
                <span className="detail-value">{formatCurrency(auftrag.inputData.materialVerbrauch)}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">Fremdleistung + Geräte</span>
                <span className="detail-value">{formatCurrency(auftrag.inputData.fremdleistung)}</span>
              </div>

              {auftrag.inputData.preisEinschaetzung && (
                <div className="detail-item">
                  <span className="detail-label">Preiseinschätzung</span>
                  <span className="detail-value">{formatCurrency(auftrag.inputData.preisEinschaetzung)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="detail-section">
            <h2>Berechnungsergebnisse</h2>

            <div className="result-card neutral">
              <h3>LQ2-Preis (Break-Even)</h3>
              <div className="result-value">{formatCurrency(auftrag.results.lq2Preis)}</div>
              <p className="result-description">Mindestpreis ohne Verlust</p>
            </div>

            <div className="result-card positive">
              <h3>LQ1-Preis (Mit Gewinn)</h3>
              <div className="result-value">{formatCurrency(auftrag.results.lq1Preis)}</div>
              <p className="result-description">Empfohlener Verkaufspreis mit Gewinn</p>
            </div>

            <div className={`result-card evaluation ${getBewertungClass()}`}>
              <div className="evaluation-icon">✓</div>
              <h3>{auftrag.results.bewertung} (LQ: {auftrag.results.lqWert.toFixed(2)})</h3>
              <p className="result-description">Preisbewertung</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuftragDetail
