import ItemPersona from "./ItemPersona";

const DatosMap = () => {
  const personas = [
    { nombre: "Juan", apellido: "Pérez", dni: 32145678 },
    { nombre: "María", apellido: "Gómez", dni: 28965412 },
    { nombre: "Lucas", apellido: "Fernández", dni: 34598721 },
    { nombre: "Sofía", apellido: "Martínez", dni: 30124567 },
    { nombre: "Mateo", apellido: "López", dni: 33214598 },
    { nombre: "Valentina", apellido: "Rodríguez", dni: 29874561 },
    { nombre: "Tomás", apellido: "Sánchez", dni: 35641298 },
    { nombre: "Camila", apellido: "Romero", dni: 31247856 },
    { nombre: "Benjamín", apellido: "Torres", dni: 36789412 },
    { nombre: "Julieta", apellido: "Álvarez", dni: 30987541 },
  ];

  return(
    <div className="text-white flex flex-wrap justify-center gap-5 p-5">
      {
        personas.map((persona)=>
          <ItemPersona
            key={persona.dni}
            nombre={persona.nombre}
            apellido={persona.apellido}
            dni={persona.dni} />
        )
      }
    </div>
  )
};

export default DatosMap;
