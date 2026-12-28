import { useState } from "react";

function ComentarioForm({ onSubmit }) {
  const [autor, setAutor] = useState("");
  const [texto, setTexto] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();

    // Validar campos vacíos
    if (!autor.trim() || !texto.trim()) {
      alert("Debes completar el autor y el comentario.");
      return;
    }

    // Preparar los datos
    const datos = {
      autor: autor.trim(),
      texto: texto.trim()
    };

    onSubmit(datos);

    // Limpiar formulario
    setAutor("");
    setTexto("");
  };

  return (
    <form onSubmit={manejarEnvio}>
      <h3>Agregar comentario</h3>

      <label>Autor:</label>

      <input
        type="text"
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
        placeholder="Escribe tu nombre"
        required
      />

      <label>Comentario:</label>

      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe tu comentario..."
        required
      />

      <button type="submit">
        Publicar comentario
      </button>
    </form>
  );
}

export default ComentarioForm;
