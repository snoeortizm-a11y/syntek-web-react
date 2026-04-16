import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Servicios from './pages/Servicios'
import Precios from './pages/Precios'
import Portafolio from './pages/Portafolio'
import Contacto from './pages/Contacto'
import DemoBarberia from './pages/demos/DemoBarberia'
import DemoClinica from './pages/demos/DemoClinica'
import DemoTaller from './pages/demos/DemoTaller'

function App() {
  return (
    <Routes>
      {/* Rutas con Layout (Navbar + Footer de SynTek) */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/precios" element={<Precios />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/contacto" element={<Contacto />} />
      </Route>

      {/* Demos (tienen su propio layout) */}
      <Route path="/demo/barberia" element={<DemoBarberia />} />
      <Route path="/demo/clinica" element={<DemoClinica />} />
      <Route path="/demo/taller" element={<DemoTaller />} />
    </Routes>
  )
}

export default App
