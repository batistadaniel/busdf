import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './routes/AppRoutes.jsx'
import './index.css'

// 1 - configurando router
import { RouterProvider } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 3 - envolvendo a aplicacao com o RouterProvider e passando a constante router como propriedade */}
    <RouterProvider router={router} />
  </StrictMode>,
)
