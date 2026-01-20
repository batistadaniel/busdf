import './index.css'

// 4 - reaproveitamento de estrutura
import { Outlet } from 'react-router-dom'

// 6 - importando o Navbar
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <main>
      <Navbar/>
      <Outlet /> {/* 5 - ponto de insercao das rotas */}
    </main>
    
  )
}

export default App
