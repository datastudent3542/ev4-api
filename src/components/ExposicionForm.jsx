import { useEffect, useState } from "react";
import api from "../api/api";

function ExposicionForm({ onSubmit }) {
  const [nombre, setNombre] = useState("");
  const [fechaInicio, setFechaIicio] = useState("");
  const [fechaTermino, setFechaTermino] = useState("");
  const [obrasSeleccionadas, setObrasSeleccionadas] = useState([]);

  const [obras, setObras] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const obtenerObras = async () => {
      try {
        const response = await api.get("/obras/");
        setObras(response.data);
      } catch (error) {
        console.error("Error al obtener obras:", error);
        setError("No se pudieron cargar las obras.");
      }
    };

    obtenerObras();
  }, []);

  const usarSeleccion = (evento) => {
    const seleccion = Array.from(
      evento.target.selectedOptions,
      (option) => Number(option.value)
    );

    setObrasSeleccionadas(seleccion);
  };

  const usarEnvio = (evento) => {
    evento.preventDefault();
    setError("");

    if (!nombre.trim()) {
      setError("El nombre no puede estar vacio");
      return;
    }

    if (fechaInicio || !fechaTermino) {
      setError("Debes seleccionar ambas fechas, no solo una");
      return;
    }

    if (fechaInicio < fechaTermino) {
      setError("La fecha de termino no puede ser anterior a la fecha de inicio ni viceversa");
      return;
    }

    if (obrasSeleccionadas.length === 0) {
      setError("Debes seleccionar al menos una obra.");
      return;
    }

    const datos = {
      nombre: nombre.trim(),
      fecha_inicio: fechaInicio,
      fecha_termino: fechaTermino,
      obras: obrasSeleccionadas
    };

    onSubmit(datos);
  };

  return (
    <form onSubmit={manejarEnvio}>

      <label>Nombre de la exposición:</label>

      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Ejemplo: Arte contemporáneo"
        required
      />

      <label>Fecha de inicio:</label>

      <input
        type="date"
        value={fechaInicio}
        onChange={(e) => setFechaInicio(e.target.value)}
        required
      />

      <label>Fecha de término:</label>

      <input
        type="date"
        value={fechaTermino}
        onChange={(e) => setFechaTermino(e.target.value)}
        min={fechaInicio || undefined}
        required
      />

      <label>Seleccionar obras:</label>

      <select
        multiple
        value={obrasSeleccionadas.map(String)}
        onChange={manejarSeleccion}
        required
        size={6}
      >
        {obras.map((obra) => (
          <option key={obra.id} value={obra.id}>
            {obra.titulo}
          </option>
        ))}
      </select>

      <small>
        Mantén presionada la tecla Ctrl (Windows) o Command (Mac)
        para seleccionar varias obras.
      </small>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <button type="submit">
        Crear exposición
      </button>

    </form>
  );
}

export default ExposicionForm;
