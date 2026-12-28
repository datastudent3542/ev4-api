import { NavLink } from "react-router-dom";

{/** Agregando navbar para así tener acceso rápido al enlace */}
function Navbar() {
  return (
    <nav>
      <li>
        <NavLink to="/obras" >
          Obras
        </NavLink>
      </li>

      <li>
        <NavLink to="/artistas">
          Artistas
        </NavLink>
      </li>

      <li>
        <NavLink to="/categorias">
          Categorias
        </NavLink>
      </li>

      <li>
        <NavLink to="/comentarios">
          Comentarios
        </NavLink>
      </li>

      <li>
        <NavLink to="/exposiciones">
          Exposiciones
        </NavLink>
      </li>
    </nav>
  );
}

export default Navbar;