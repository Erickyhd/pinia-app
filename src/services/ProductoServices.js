import api from "../api/api";

// CREAR
export const crearProductoService = (data) => {
  return api.post("/crearProducto", data);
};

// LISTAR
export const listarProductosService = () => {
  return api.get("/listarProductos");
};

// MOSTRAR POR ID
export const mostrarProductoIdService = (id) => {
  return api.get(`/mostraPrducto/${id}`);
};

// ACTUALIZAR
export const actualizarProductoService = (id, data) => {
  return api.put(`/actualizarProducto/${id}`, data);
};

// ELIMINAR (actualizar estado auditoria)
export const eliminarProductoService = (id) => {
  return api.put(`/eliminarProducto/${id}`);
};
