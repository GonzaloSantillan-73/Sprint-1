import "../styles/style.css"
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () =>{
  return(
    <footer className=" Footer  h-[200px] text-white border-t-2 border-cyan-400">
      <div className="flex justify-around">
        <div className="py-5">
          <p>Enlaces</p>
          <ul>
            <li>Inicio</li>
            <li>Servicios</li>
            <li>Nosotros</li>
            <li>Contacto</li>
          </ul>
        </div>
        <div className="py-5">
          <p>Redes Sociales</p>
          <ul>
            <li><i className="bi bi-facebook"></i> Facebook</li>
            <li><i className="bi bi-twitter-x"></i> X/Twitter</li>
            <li><i className="bi bi-youtube"></i> YouTube</li>
            <li><i className="bi bi-instagram"></i> Instagram</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="text-center">Todos los derechos reservados Sprint1. Copyright ©</p>
    </footer>
  )
}

export default Footer