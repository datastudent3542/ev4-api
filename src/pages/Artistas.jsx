import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

function Artistas() {
  const [artistas, setArtistas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerArtistas = async () => {
      try {
        const response = await api.get("/artistas/");
        setArtistas(response.data);
      } catch (error) {
        console.error("Error al obtener artistas:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerArtistas();
  }, []);

  const eliminarArtista = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este artista?\n\n" +
      "ADVERTENCIA: También se eliminarán todas las obras asociadas a este artista."
    );

    if (!confirmar) return;

    try {
      await api.delete(`/artistas/${id}/`);

      alert("Artista eliminado correctamente.");

      setArtistas((prev) =>
        prev.filter((artista) => artista.id !== id)
      );

    } catch (error) {
      console.error("Error al eliminar artista:", error);
      alert("No se pudo eliminar el artista.");
    }
  };

  if (cargando) return <p>Cargando artistas...</p>;

  return (
    <main className="container">
      <h1>Artistas</h1>

      <Link to="/artistas/nuevo">
        <button>+ Nuevo artista</button>
      </Link>

      <div className="galeria">
        {artistas.map((artista) => (
          <article className="obra-card" key={artista.id}>
            <h2>{artista.nombre}</h2>

            <p>
              <strong>Contacto:</strong> {artista.contacto}
            </p>

            <Link to={`/artistas/${artista.id}`}>
              Ver perfil
            </Link>

            <Link to={`/artistas/${artista.id}/editar`}>
              Editar
            </Link>

            <button
              onClick={() => eliminarArtista(artista.id)}
            >
              Eliminar
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Artistas;
