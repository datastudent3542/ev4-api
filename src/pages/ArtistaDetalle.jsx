import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

function ArtistaDetalle() {
  const { id } = useParams();

  const [artista, setArtista] = useState(null);
  const [obras, setObras] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const [resArtista, resObras] = await Promise.all([
          api.get(`/artistas/${id}/`),
          api.get("/obras/", {
            params: { artista: id }
          })
        ]);

        setArtista(resArtista.data);
        setObras(resObras.data);

      } catch (error) {
        console.error("Error al obtener perfil:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerDatos();
  }, [id]);

  if (cargando) return <p>Cargando perfil...</p>;

  if (!artista) return <p>Artista no encontrado.</p>;

  return (
    <main className="container">
      <h1>{artista.nombre}</h1>

      <p>
        <strong>Contacto:</strong> {artista.contacto}
      </p>

      <h2>Obras del artista</h2>

      {obras.length === 0 ? (
        <p>Este artista todavía no tiene obras.</p>
      ) : (
        <section className="galeria">
          {obras.map((obra) => (
            <article className="obra-card" key={obra.id}>
              {/** Si este atributo es de imagen, debe ser src="", al contrario, no servirá */}
              <img
                src={obra.imagen}
                alt={obra.titulo}
              />

              <h3>{obra.titulo}</h3>

              <p>
                Categoría: {obra.categoria_nombre || "Sin categoría"}
              </p>

              <Link to={`/obras/${obra.id}`}>
                Ver obra
              </Link>
            </article>
          ))}
        </section>
      )}

      <Link to={`/artistas/${id}/editar`}>
        <button>Editar artista</button>
      </Link>

      <Link to="/artistas">
        Volver a artistas
      </Link>
    </main>
  );
}

export default ArtistaDetalle;
