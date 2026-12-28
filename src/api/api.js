import axios from "axios";

{/** Api creada para poder acceder al link */}
const api = axios.create({
  baseURL:"https://artistas.pythonanywhere.com/api/",
});

export default api;