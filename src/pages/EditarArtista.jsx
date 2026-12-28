import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

const [artista, setArtista] = useState(null);
const [cargando, setCargando] = useState(true);

function EditarArtista() {

  const { id } = useParams();
  const navigate = useNavigate();

  {/** Para poder editar el artista, se necesita GET para obtenerlo */}
  useEffect(() => {
    const obtenerArtista = async () => {
      try {
        const response = await api.get(`/artistas/${id}/`);
        setArtista(response.data);
      } catch (error) {
        console.error("Error al obtener artista:", error);
      
        alert("No se pudo cargar el artista");
      } finally {
        setCargando(false);
      }
    };

    obtenerArtista();
  }, [id]);

  {/** Con actualizar, puedes editar los datos del artista */}
  const actualizarArtista = async (datos) => {
      try {
        await api.patch(`/artistas/${id}/`, datos);

        alert("Artista actualizado correctamente.");

        navigate(`/artistas/${id}`);

      } catch (error) {
        console.error("Error al actualizar artista:", error);
        alert("No se pudo actualizar el artista.");
      }
  };

  actualizarArtista();

  if (cargando) return <p>Cargando artista...</p>;
  if (!artista) return <p>Artista no encontrado.</p>;
  
}

export default EditarArtista;