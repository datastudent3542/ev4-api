import { useState } from "react";
import api from "../api/api";
import CategoriaForm from "../components/ComentariosForm";

function Comentarios() {
 const [mensaje, setMensaje] = useState("");

  const crearComentario = async (datos) => {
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
      <h1>Registrar comentario</h1>

      <CategoriaForm onSubmit={crearComentario} />

      {mensaje && <p>{mensaje}</p>}
    </main>
  );
}

export default Comentarios; 