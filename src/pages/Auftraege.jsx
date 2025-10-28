import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Auftraege.css'

function Auftraege() {
  const navigate = useNavigate()
  const [auftraege, setAuftraege] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('auftraege')
    if (saved) {
      setAuftraege(JSON.parse(saved))
    }
  }, [])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(value)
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

  const handleAuftragClick = (id) => {
    navigate(`/auftraege/${id}`)
  }

  return (
    <div className="page-container">
      <div className="page-content">
        <h1>Aufträge</h1>
        <p className="page-description">
          Übersicht aller gespeicherten Aufträge und deren Preiskalkulationen.
        </p>

        {auftraege.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>Noch keine Aufträge vorhanden</h3>
            <p>Erstellen Sie Ihren ersten Auftrag über "Auftragsdaten"</p>
            <button
              className="cta-button-small"
              onClick={() => navigate('/inputdata')}
            >
              Neuen Auftrag erstellen
            </button>
          </div>
        ) : (
          <div className="auftraege-list">
            {auftraege.map((auftrag) => (
              <div
                key={auftrag.id}
                className="auftrag-card"
                onClick={() => handleAuftragClick(auftrag.id)}
              >
                <div className="auftrag-header">
                  <h3>{auftrag.name}</h3>
                  <span className="auftrag-date">{formatDate(auftrag.date)}</span>
                </div>

                <div className="auftrag-results">
                  <div className="result-item">
                    <span className="result-label">LQ2-Preis (Break-Even)</span>
                    <span className="result-value neutral">
                      {formatCurrency(auftrag.results.lq2Preis)}
                    </span>
                  </div>

                  <div className="result-item">
                    <span className="result-label">LQ1-Preis (Mit Gewinn)</span>
                    <span className="result-value positive">
                      {formatCurrency(auftrag.results.lq1Preis)}
                    </span>
                  </div>

                  <div className="result-item">
                    <span className="result-label">Preisbewertung</span>
                    <span className="result-value bewertung">
                      {auftrag.results.bewertung} (LQ: {auftrag.results.lqWert.toFixed(2)})
                    </span>
                  </div>
                </div>

                <div className="auftrag-footer">
                  <span className="view-details">Details anzeigen →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Auftraege
