import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

function Obras() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [artista, setArtista] = useState("");
  const [categoria, setCategoria] = useState("");

  const obtenerDatos = async () => {
    try {
      const [resObras, resArtistas, resCategorias] =
        await Promise.all([
          api.get("/obras/"),
          api.get("/artistas/"),
          api.get("/categorias/")
        ]);

      setObras(resObras.data);
      setArtistas(resArtistas.data);
      setCategorias(resCategorias.data);

    } catch (error) {
      console.error("Error al obtener datos:", error);
    }
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  const filtrarObras = async () => {
    try {
      const params = {};

      if (artista) params.artista = artista;
      if (categoria) params.categoria = categoria;

      const response = await api.get("/obras/", { params });

      setObras(response.data);

    } catch (error) {
      console.error("Error al filtrar obras:", error);
    }
  };

  useEffect(() => {
    filtrarObras();
  }, [artista, categoria]);

  return (
    <div className="container">
      <h1>Galería de obras</h1>

      <Link to="/obras/nueva">
        <button>Registrar nueva obra</button>
      </Link>

      <div className="filtros">
        <select
          value={artista}
          onChange={(e) => setArtista(e.target.value)}
        >
          <option value="">Todos los artistas</option>

          {artistas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nombre}
            </option>
          ))}
        </select>

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="">Todas las categorías</option>

          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      <div className="galeria">
        {obras.map((obra) => (
          <div className="obra-card" key={obra.id}>

            <img
              src={obra.imagen}
              alt={obra.titulo}
            />

            <h2>{obra.titulo}</h2>

            <p>
              Artista: {obra.artista_nombre || "Sin artista"}
            </p>

            <p>
              Categoría: {obra.categoria_nombre || "Sin categoría"}
            </p>

            <Link to={`/obras/${obra.id}`}>
              Ver detalle
            </Link>

            <Link to={`/obras/${obra.id}/editar`}>
              Editar
            </Link>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Obras;
