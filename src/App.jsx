import './index.css'

// 4 - reaproveitamento de estrutura
import { Outlet } from 'react-router-dom'

// 6 - importando o Navbar
import Navbar from './components/Navbar.jsx'

function App() {
  return (

    <div className='bg-gray-100 min-h-screen'>
      <Navbar/>
      <main>
        <Outlet /> {/* 5 - ponto de insercao das rotas */}
      </main>
      
    </div>
    
  )
}

export default App
