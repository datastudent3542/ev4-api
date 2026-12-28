import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from "./components/Navbar";

import Inicio from "./pages/Inicio";

import Categorias from "./pages/Categorias";

import Obras from "./pages/Obras";
import ObraDetalle from "./pages/ObraDetalle";
import CrearObra from "./pages/CrearObra";
import EditarObra from "./pages/EditarObra";

import Artistas from "./pages/Artistas";
import ArtistaDetalle from "./pages/ArtistaDetalle";
import CrearArtista from "./pages/CrearArtista";
import EditarArtista from "./pages/EditarArtista";

import Comentarios from "./pages/Comentarios";

import Exposiciones from "./pages/Exposiciones";
import CrearExposicion from './pages/CrearExposicion';
{/** Luego de importar los archivos mencionados anteriormente, crear la funcion de la App */}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />}/>
        
        {/* Rutas de obras */}
        <Route path="/obras/" element={<Obras/>} />
        <Route path="/obras/nueva" element={<CrearObra />} />
        <Route path="/obras/:id" element={<ObraDetalle />} />
        <Route path="/obras/:id/editar" element={<EditarObra />} />

        {/* Rutas de artistas */}
        <Route path="/artistas" element={<Artistas />} />
        <Route path="/artistas/:id" element={<ArtistaDetalle />} />
        <Route path="/artistas/nuevo" element={<CrearArtista />} />
        <Route path="/artistas/:id/editar" element={<EditarArtista />} />

        {/* Ruta de categoria */}
        <Route path="/categorias/:id" element={<Categorias />} />
        
        {/* Ruta de comentario */}
        <Route path="/comentarios/:id" element={<Comentarios/>} />

        {/* Rutas de las exposiciones */}
        <Route path="/exposiciones/:id" element={<Exposiciones />}/>
        <Route path="/exposiciones/nueva" element={<CrearExposicion />}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
