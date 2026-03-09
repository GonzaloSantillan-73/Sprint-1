import Foto from "../assets/usuario.png";

const ItemPersona = ({ nombre, apellido, dni }) => {
  return (
    <div className="bg-gray-800/60 text-white rounded-lg shadow-md p-4 w-[220px] flex flex-col items-center gap-3">
      <img
        src={Foto}
        alt=""
        className="w-[80px] h-[80px] object-cover rounded-full bg-white p-2"
      />

      <div className="text-center">
        <h3 className="font-semibold text-lg">
          {nombre} {apellido}
        </h3>
        <p className="text-gray-300 text-sm">{dni}</p>
      </div>
    </div>
  );
};

export default ItemPersona;
