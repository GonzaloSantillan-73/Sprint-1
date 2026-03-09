import "../styles/style.css"

const Header = () => {
  return (
    <header className="flex justify-between items-center px-5 h-[80px] text-white border-b-2 border-cyan-400">
      <h1 className="text-[30px]">Sprint1</h1>
      <nav>
        <ul className="flex gap-5">
          <li>Inicio</li>
          <li>Servicios</li>
          <li>Nosotros</li>
          <li>Contacto</li>
        </ul>
      </nav>
    </header>
  )
}

export default Header