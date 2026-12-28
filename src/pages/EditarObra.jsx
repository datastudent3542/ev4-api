import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import ObraForm from "../components/ObraForm";

function EditarObra() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [obra, setObra] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Obtener información de la obra
  useEffect(() => {
    const obtenerObra = async () => {
      try {
        const response = await api.get(`/obras/${id}/`);
        setObra(response.data);
      } catch (error) {
        console.error("Error al obtener obra:", error);
        alert("No se pudo cargar la obra.");
      } finally {
        setCargando(false);
      }
    };

    obtenerObra();
  }, [id]);

  // Actualizar obra
  const actualizarObra = async (datos) => {
    try {
      await api.patch(`/obras/${id}/`, datos);

      alert("Obra actualizada correctamente.");

      navigate(`/obras/${id}`);
    } catch (error) {
      console.error("Error al actualizar:", error);
      alert("No se pudo actualizar la obra.");
    }
  };

  if (cargando) return <p>Cargando...</p>;

  if (!obra) return <p>Obra no encontrada.</p>;

  return (
    <main className="container">
      <h1>Editar obra</h1>

      <ObraForm
        obraInicial={obra}
        onSubmit={actualizarObra}
        textoBoton="Guardar cambios"
      />
    </main>
  );
}

export default EditarObra;
