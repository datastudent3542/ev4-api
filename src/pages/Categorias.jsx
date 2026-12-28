import { useState } from "react";
import api from "../api/api";
import CategoriaForm from "../components/CategoriaForm";

function Categorias() {
 const [mensaje, setMensaje] = useState("");

  const crearCategoria = async (datos) => {
    try {
      await api.post("/categorias/", datos);

      setMensaje("Categoría creada correctamente.");

    } catch (error) {
      console.error("Error al crear categoría:", error);

      setMensaje("No se pudo crear la categoría.");
    }
  };

  return (
    <main className="container">
      <h1>Registrar categoría</h1>

      <CategoriaForm onSubmit={crearCategoria} />

      {mensaje && <p>{mensaje}</p>}
    </main>
  );
}

export default Categorias; 
