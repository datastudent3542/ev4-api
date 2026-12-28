import { useNavigate } from "react-router-dom";
import api from "../api/api";
import ObraForm from "../components/ObraForm";

function CrearObra() {
  const navigate = useNavigate();

  const crearObra = async (datos) => {
    try {
      await api.post("/obras/", datos);

      alert("Obra registrada correctamente.");

      navigate("/obras");
    } catch (error) {
      console.error("Error al registrar obra:", error);
      alert("No fue posible registrar la obra.");
    }
  };

  return (
    <main className="container">
      <h1>Registrar nueva obra</h1>

      <ObraForm
        onSubmit={crearObra}
        textoBoton="Guardar obra"
      />
    </main>
  );
}

export default CrearObra;
