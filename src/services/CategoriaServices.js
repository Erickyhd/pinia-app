import api from "../api/api";

export const listarCategoria = () => {
  return api.get("/listarCategoria");
};

export const listarCategoriaId = (id) => {
  return api.get(`/listarCategoria/${id}`);
};

export const crearCategoria = (data) => {
  return api.post(`/crearRegistro`, data);
};

export const actualizarCategoria = (id) => {
  return api.put(`/actualizarRegistro/${id}`);
};

export const borrarCategoria = (id) => {
  return api.put(`/eliminarRegistro/${id}`);
};
