import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Masterdata from './pages/Masterdata'
import InputData from './pages/InputData'
import Calculation from './pages/Calculation'
import Orders from './pages/Orders'
import OrderDetail from './pages/OrderDetail'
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
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
