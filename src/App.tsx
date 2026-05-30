import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Agendar from './pages/Agendar'
import Equipo from './pages/Equipo'
import Encuesta from './pages/Encuesta'
import Admin from './pages/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="agendar" element={<Agendar />} />
          <Route path="equipo/:token" element={<Equipo />} />
          <Route path="encuesta/:token" element={<Encuesta />} />
          <Route path="admin" element={<Admin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
