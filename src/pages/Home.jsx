import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <div className="home-content">
        <h1>ProfitGuard</h1>
        <p className="subtitle">
          Ihr intelligentes Tool für präzise Preiskalkulation und Profitabilitätsanalyse
        </p>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Stammdaten verwalten</h3>
            <p>Erfassen Sie Ihre Betriebsdaten und Kostenstruktur</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Aufträge kalkulieren</h3>
            <p>Berechnen Sie optimale Preise für Ihre Projekte</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Profitabilität prüfen</h3>
            <p>Erhalten Sie Break-Even und Gewinnempfehlungen</p>
          </div>
        </div>

        <button
          className="cta-button"
          onClick={() => navigate('/masterdata')}
        >
          Start Profitability Check
        </button>

        <div className="instructions">
          <h2>So funktioniert's</h2>
          <ol>
            <li>
              <strong>Stammdaten eingeben:</strong> Erfassen Sie Ihre betrieblichen Grunddaten wie Umsatz, Kosten und Kapazitäten
            </li>
            <li>
              <strong>Auftragsdaten eingeben:</strong> Geben Sie projektspezifische Informationen wie Stunden- und Materialverbrauch ein
            </li>
            <li>
              <strong>Profitabilität prüfen:</strong> Erhalten Sie sofort Ihre Break-Even-Preise und empfohlene Verkaufspreise mit Gewinn
            </li>
            <li>
              <strong>Aufträge verwalten:</strong> Alle berechneten Aufträge werden gespeichert und können jederzeit eingesehen werden
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default Home
