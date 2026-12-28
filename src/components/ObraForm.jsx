import { useEffect, useState } from "react";
import api from "../api/api";

function ObraForm({ obraInicial, onSubmit, textoBoton }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [artista, setArtista] = useState("");
  const [categoria, setCategoria] = useState("");
  const [imagen, setImagen] = useState(null);

  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    if (obraInicial) {
      setTitulo(obraInicial.titulo || "");
      setDescripcion(obraInicial.descripcion || "");
      setArtista(obraInicial.artista || "");
      setCategoria(obraInicial.categoria || "");
    }
  }, [obraInicial]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [resArtistas, resCategorias] = await Promise.all([
          api.get("/artistas/"),
          api.get("/categorias/")
        ]);

        setArtistas(resArtistas.data);
        setCategorias(resCategorias.data);
      } catch (error) {
        console.error("Error cargando datos:", error);
      }
    };

    cargarDatos();
  }, []);

  const manejarEnvio = (e) => {
    e.preventDefault();

    const datos = new FormData();

    datos.append("titulo", titulo);
    datos.append("descripcion", descripcion);
    datos.append("artista", artista);
    datos.append("categoria", categoria);

    if (imagen) {
      datos.append("imagen", imagen);
    }

    onSubmit(datos);
  };

  return (
    <form onSubmit={manejarEnvio}>
      <label>Título:</label>
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />

      <label>Descripción:</label>
      <textarea
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
      />

      <label>Artista:</label>
      <select
        value={artista}
        onChange={(e) => setArtista(e.target.value)}
        required
      >
        <option value="">Seleccionar artista</option>

        {artistas.map((a) => (
          <option key={a.id} value={a.id}>
            {a.nombre}
          </option>
        ))}
      </select>

      <label>Categoría:</label>
      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="">Sin categoría</option>

        {categorias.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nombre}
          </option>
        ))}
      </select>

      <label>Imagen:</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImagen(e.target.files[0])}
        required={!obraInicial}
      />

      <button type="submit">{textoBoton}</button>
    </form>
  );
}

export default ObraForm;
