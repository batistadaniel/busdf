import { Link } from "react-router-dom"

function Navbar() {
  const itensNavbar = [
    { key: "/", label: "Home" },
    { key: "/mapa", label: "Mapa" },
    { key: "/linha", label: "Linhas e Horários" },

  ];
  return (
    <nav>
      <ul>
        {itensNavbar.map((item) => (
          <li key={item.key}>
            <Link to={item.key}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar