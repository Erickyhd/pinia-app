import api from "../api/api";

// CREAR
export const crearProducto = (data) => {
  return api.post("/crearProducto", data);
};

// LISTAR
export const listarProductos = () => {
  return api.get("/listarProductos");
};

// MOSTRAR POR ID
export const mostrarProductoId = (id) => {
  return api.get(`/mostraPrducto/${id}`);
};

// ACTUALIZAR
export const actualizarProducto = (id, data) => {
  return api.put(`/actualizarProducto/${id}`, data);
};

// ELIMINAR (actualizar estado auditoria)
export const eliminarProducto = (id) => {
  return api.put(`/eliminarProducto/${id}`);
};
