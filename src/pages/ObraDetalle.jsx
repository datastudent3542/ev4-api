import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import ComentarioForm from "../components/ComentariosForm";

function ObraDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [obra, setObra] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [comentarios, setComentarios] = useState([]);

  useEffect(() => {
    {/** Aquí es donde se debe obtener solo la obra ya existente con GET */}
    const obtenerObra = async () => {
      try {
        const response = await api.get(`/obras/${id}/`);
        setObra(response.data);
        setComentarios(response.data.comentarios || []);
      } catch (error) {
        console.error("Error al obtener la obra:", error);
      } finally {
        setCargando(false);
      }
    };
    obtenerObra();
    {/** En caso de eliminar una obra, se usa esta siguiente funcion */}
    const eliminarObra = async () => {
      const confirmar = window.confirm(
        "¿Estas seguro que deseas eliminar esta obra"
      );

      if (!confirmar) return;
      try {
        await api.delete(`/obras/${id}/`);
        alert("Obra eliminada de manera correcta");

        navigate("/obras");
      } catch (error) {
        console.error("Error al eliminar:", error);
        alert("No se pudo eliminar la obra");
      }
    };
    eliminarObra();

  }, [id]);

  {/** Funcion para agregar comentario segun la id de la obra */}
  const agregarComentario = async (datos) => {
    try {
      await api.post("/comentarios/", {
        autor: datos.autor,
        obra: Number(id),
        texto: datos.texto
      });

      alert("Comentario publicado correctamente");

      await obtenerObra();
    } catch (error) {
      console.error("Error al publicar comentario:", error);
      alert("No se pudo publicar el comentario ingresado");
    }
  };

  {/** Eliminar comentario de la obra */}
  const eliminarComentario = async (comentarioId) => {
    const confirmar = window.confirm (
      "¿Seguro que quieres eliminar este comentario escrito?"
    );

    if (!confirmar) return;
    try {
      await api.delete(`/comentarios/${comentarioId}`);

      alert("Comentario eliminado correctamente");

      setComentarios((prev) => 
        prev.filter((comentario) => comentario.id !== comentarioId)
      );
    } catch (error) {
      console.error("Error al eliminar el comentario:", error);
      alert("No se pudo eliminar el comentario");
    }
  };

  if (cargando) return <p>Cargando obra...</p>;

  if (!obra) return <p>Obra no encontrada.</p>;

  return (
    <main className="container">
      <h1>{obra.titulo}</h1>

      <img
        src={obra.imagen}
        alt={obra.titulo}
        style={{ width: "400px" }}
      />

      <p>
        <strong>Descripción:</strong> {obra.descripcion}
      </p>

      <p>
        <strong>Artista:</strong>{" "}
        {obra.artista_nombre || "Sin artista"}
      </p>

      <p>
        <strong>Categoría:</strong>{" "}
        {obra.categoria_nombre || "Sin categoría"}
      </p>

      <h2>Comentarios</h2>

      {comentarios?.length === 0 ? (
        <p>Esta obra aún no tiene comentarios</p>
      ) : (
        <section>
          {comentarios.map((comentario) => (
            <article>

              <h3>{comentario.autor}</h3>

              <button
                onClick={() => 
                  eliminarComentario(comentario.id)
                }
              >
                Eliminar comentario
              </button>
            </article>
          ))}
        </section>     
      )}

      <ComentarioForm onSubmit={agregarComentario} />

      <Link to="/obras">
        Volver a la galeria
      </Link>
    </main>
  );
}

export default ObraDetalle;
