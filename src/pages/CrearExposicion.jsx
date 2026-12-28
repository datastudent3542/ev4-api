import { useNavigate } from "react-router-dom";
import api from "../api/api";
import ExposicionForm from "../components/ExposicionForm";

function CrearExposicion() {
  const navigate = useNavigate();
  const crearExposicion = async (datos) => {
    try {
      await api.post("/exposiciones/", datos);

      alert("Exposicion creada correctamente");

      navigate("/exposiciones");

    } catch (error) {
      console.error("Error al crear exposicion:", error);

      alert("No se pudo crear la exposicion");
    }
  };

   return (
    <main className="container">

      <h1>Crear nueva exposición</h1>

      <ExposicionForm
        onSubmit={crearExposicion}
      />

    </main>
  );
}

export default CrearExposicion;
