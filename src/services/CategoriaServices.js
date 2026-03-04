import api from "../api/api";

export const listarCategoriaService = () => {
  return api.get("/listarCategoria");
};

export const listarCategoriaIdService = (id) => {
  return api.get(`/listarCategoria/${id}`);
};

export const crearCategoriaService = (data) => {
  return api.post(`/crearRegistro`, data);
};

export const actualizarCategoriaService = (id) => {
  return api.put(`/actualizarRegistro/${id}`);
};

export const borrarCategoriaService = (id) => {
  return api.put(`/eliminarRegistro/${id}`);
};
