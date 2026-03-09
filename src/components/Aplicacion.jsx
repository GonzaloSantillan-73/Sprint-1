import { useState } from "react";
import { motion } from "motion/react";

const Aplicacion = () => {
  const [valor1, setValor1] = useState(true);
  const [valor2, setValor2] = useState(true);
  const [valor3, setValor3] = useState(true);

  const ocultar = () => {
    setValor1((valor) => !valor);
  };

  const girar = () => {
    setValor2((valor) => !valor);
  };

  const cambiarColor = () => {
    setValor3((valor) => !valor);
  };

  return (
    <div className="text-white flex justify-center items-center gap-5 px-5 flex-wrap">
      <div className="flex flex-col items-center gap-5 text-white p-5">
        <button
          onClick={ocultar}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          Click para {valor1 ? "ocultar" : "mostrar"}
        </button>
        <motion.div
          className="w-[100px] h-[100px] bg-green-900 rounded-md"
          animate={{ scale: valor1 ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        ></motion.div>
      </div>

      <div className="flex flex-col items-center gap-5 text-white p-5">
        <button
          onClick={girar}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          Click para girar
        </button>
        <motion.div
          className="w-[100px] h-[100px] bg-blue-900 rounded-md"
          animate={valor2 ? { rotate: 360, transition: { duration: 2 } } : {}}
        ></motion.div>
      </div>

      <div className="flex flex-col items-center gap-5 text-white p-5">
        <button
          onClick={cambiarColor}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          Click para cambiar {valor3 ? "a rojo" : "a amarillo"}
        </button>
        <motion.div
          className="w-[100px] h-[100px] rounded-md"
          animate={{ backgroundColor: valor3 ? "#7f1d1d" : "#8b8d15" }}
          transition={{ duration: 1 }}
        ></motion.div>
      </div>
    </div>
  );
};

export default Aplicacion;
