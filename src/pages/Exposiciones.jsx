import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

function Exposiciones () {
  const [exposiciones, setExposiciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerExposiciones = async () => {
      try {
        const response = await api.get("/exposiciones/");

        setExposiciones(responde.data);
      } catch (error) {
        console.error(
          "Error al obtener exposiciones:",
          error
        );
      } finally {
        setCargando(false);
      }
    };

    obtenerExposiciones();
  }, []);

  if (cargando) {
    return <p>Cargando exposiciones...</p>;
  }

  return (
    <main className="container">

      <h1>Exposiciones</h1>

      <Link to="/exposiciones/nueva">
        <button>+ Crear exposición</button>
      </Link>

      {exposiciones.length === 0 ? (
        <p>No hay exposiciones registradas.</p>
      ) : (
        <section className="galeria">

          {exposiciones.map((exposicion) => (
            <article
              className="obra-card"
              key={exposicion.id}
            >

              <h2>{exposicion.nombre}</h2>

              <p>
                <strong>Fecha de inicio:</strong>{" "}
                {exposicion.fecha_inicio}
              </p>

              <p>
                <strong>Fecha de término:</strong>{" "}
                {exposicion.fecha_termino}
              </p>

              <h3>Obras incluidas</h3>

              {exposicion.obras?.length > 0 ? (
                <ul>
                  {exposicion.obras.map((obra) => (
                    <li key={obra.id}>
                      {obra.titulo}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No hay obras asociadas.</p>
              )}

            </article>
          ))}

        </section>
      )}

    </main>
  );
}

export default Exposiciones;
