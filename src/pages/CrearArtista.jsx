
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import ArtistaForm from "../components/ArtistaForm";

function CrearArtista() {
  const navigate = useNavigate();

  const crearArtista = async (datos) => {
    try {
      await api.post("/artistas/", datos);

      alert("Artista registrado correctamente.");

      navigate("/artistas");

    } catch (error) {
      console.error("Error al crear artista:", error);
      alert("No se pudo registrar el artista.");
    }
  };

  return (
    <main className="container">
      <h1>Registrar artista</h1>

      <ArtistaForm
        onSubmit={crearArtista}
        textoBoton="Guardar artista"
      />
    </main>
  );
}

export default CrearArtista;
