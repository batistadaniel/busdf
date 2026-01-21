import { Link } from "react-router-dom"

function Navbar() {
  const itensNavbar = [
    { key: "/", label: "Home" },
    { key: "/mapa", label: "Mapa" },
    { key: "/linha", label: "Linhas e Horários" },

  ];
  return (
    <nav className="bg-white p-4 shadow-md ">
      <ul className="flex space-x-4">
        {itensNavbar.map((item) => (
          <li key={item.key} className="text-blue-500 hover:text-blue-700">
            <Link to={item.key}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar