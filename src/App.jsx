import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Masterdata from './pages/Masterdata'
import InputData from './pages/InputData'
import Calculation from './pages/Calculation'
import Auftraege from './pages/Auftraege'
import AuftragDetail from './pages/AuftragDetail'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/masterdata" element={<Masterdata />} />
          <Route path="/inputdata" element={<InputData />} />
          <Route path="/calculation" element={<Calculation />} />
          <Route path="/auftraege" element={<Auftraege />} />
          <Route path="/auftraege/:id" element={<AuftragDetail />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
