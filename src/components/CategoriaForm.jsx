import { useState } from "react";

function CategoriaForm({ onSubmit }) {
  const [nombre, setNombre] = useState("");

  const usarEnvio = (evento) => {
    evento.preventDefault();

    onSubmit({
      nombre: nombre.trim()
    });
  };

  return (
    <form onSubmit={usarEnvio}>
      <label>Categoria:</label>
      <input
        type="text"
        name="nombre"
        value={nombre}
        onChange={(evento) => setNombre(evento.target.value)}
        placeholder="Ingrese nombre de la categoria"
      />
    </form>
  );
}

export default CategoriaForm;