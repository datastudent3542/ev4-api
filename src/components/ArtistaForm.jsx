import { useEffect, useState } from "react";

function ArtistaForm({ artistaInicial, onSubmit, textoBoton }) {
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState("");

  useEffect(() => {
    if (artistaInicial) {
      setNombre(artistaInicial.nombre || "");
      setContacto(artistaInicial.contacto || "");
    }
  }, [artistaInicial]);

  const manejarEnvio = (e) => {
    {/** preventdefault evita que la pagina se recargue sola */}
    e.preventDefault();

    const datos = {
      nombre: nombre.trim(),
      contacto: contacto.trim()
    };

    onSubmit(datos);
  };

  return (
    <form onSubmit={manejarEnvio}>
      <label>Nombre del artista:</label>

      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre del artista"
        required
      />

      <label>Correo electrónico:</label>

      <input
        type="email"
        value={contacto}
        onChange={(e) => setContacto(e.target.value)}
        placeholder="ejemplo@correo.com"
        required
      />

      <button type="submit">
        {textoBoton}
      </button>
    </form>
  );
}

export default ArtistaForm;
