// criando o arquivo de rotas AppRoutes.jsx para organizar as rotas da aplicacao
import { createBrowserRouter } from 'react-router-dom'

// importando as paginas 
import App from '../App.jsx'
import Home from '../pages/Home'
import MapView from '../pages/MapView.jsx'
import ErrorPage from '../pages/ErrorPage.jsx'
import Linha from '../pages/Linha.jsx'  
import LinhaDetalhada from '../pages/LinhaDetalhada.jsx'

// constante que invoca a funcao createBrowserRouter, passando um argumento que e um array com as rotas da aplicacao
const router = createBrowserRouter([
  { 
    path: '/', 
    element: <App />,
    errorElement: <ErrorPage />, // pagina de erro
    children: [
      { 
        path: '/', 
        element: <Home /> 
      }, // rota home
      { 
        path: '/mapa', 
        element: <MapView /> 
        
      }, // rota mapview
      { 
        path: 'linha', 
        element: <Linha /> 
      }, // rota linha
      { // rota aninhada
        path: '/linha/:id', 
        element: <LinhaDetalhada /> 
      }, // rota linha
    ],
  }, 
])

export default router;