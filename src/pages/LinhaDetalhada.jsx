import { useParams } from "react-router-dom" 

function LinhaDetalhada() {

  const { id } = useParams(); // obtendo o parametro id da URL
  return (
    <div>
      <h1>Exibindo informacoes da linha: {id}</h1>
    </div>
  )
}

export default LinhaDetalhada