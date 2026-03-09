import Aplicacion from "./Aplicacion"
import DatosMap from "./DatosMap"

const Main = () =>{
  return(
    <>
      <h2 className="text-white text-center text-[40px] m-[30px]">Uso de "useState"</h2>
      <Aplicacion />
      <h2 className="text-white text-center text-[40px] m-[30px]">Uso de ".map(...)"</h2>
      <DatosMap />
    </>
  )
}

export default Main