import { defineStore } from "pinia";

import {
  listarProductosService,
  crearProductoService,
  actualizarProductoService,
  eliminarProductoService,
  mostrarProductoIdService,
} from "../services/ProductoServices";

export const useProductoStore = defineStore("producto", {
  state: () => ({
    listaProductos: [],
    productoSeleccionado: null,

    loading: false,
    error: null,
  }),

  getters: {
    totalProductos: (state) => state.listaProductos.length,
  },

  actions: {
    // =========================
    // LISTAR
    // =========================
    async listarProductos() {
      this.loading = true;
      this.error = null;

      try {
        const { data } = await listarProductosService();
        this.listaProductos = data;
      } catch (error) {
        this.error =
          error.response?.data?.message || "Error al cargar productos";
      } finally {
        this.loading = false;
      }
    },

    // =========================
    // CREAR
    // =========================
    async crearNuevoProducto(data) {
      this.error = null;

      try {
        const { data: nuevoProducto } = await crearProductoService(data);

        // Actualización local profesional
        this.listaProductos.push(nuevoProducto);

        return nuevoProducto;
      } catch (error) {
        this.error = error.response?.data?.message || "Error al crear producto";
        throw error;
      }
    },

    // =========================
    // MOSTRAR POR ID
    // =========================
    async mostrarProductoId(id) {
      this.error = null;

      try {
        const { data } = await mostrarProductoIdService(id);
        this.productoSeleccionado = data;
      } catch (error) {
        this.error =
          error.response?.data?.message || "Error al obtener producto";
      }
    },

    // =========================
    // ACTUALIZAR (SIN volver a listar)
    // =========================
    async actualizarProductoAPI(id, data) {
      this.error = null;

      try {
        const { data: productoActualizado } = await actualizarProductoService(
          id,
          data,
        );

        // Actualizar en lista
        const index = this.listaProductos.findIndex((p) => p.id === id);
        if (index !== -1) {
          this.listaProductos[index] = productoActualizado;
        }

        // Si está seleccionado, actualizarlo también
        if (this.productoSeleccionado?.id === id) {
          this.productoSeleccionado = productoActualizado;
        }

        return productoActualizado;
      } catch (error) {
        this.error =
          error.response?.data?.message || "Error al actualizar producto";
        throw error;
      }
    },

    // =========================
    // ELIMINAR
    // =========================
    async eliminarProductoAPI(id) {
      this.error = null;

      try {
        await eliminarProductoService(id);

        // Eliminar del state
        this.listaProductos = this.listaProductos.filter(
          (producto) => producto.id !== id,
        );

        // Si estaba seleccionado, limpiarlo
        if (this.productoSeleccionado?.id === id) {
          this.productoSeleccionado = null;
        }
      } catch (error) {
        this.error =
          error.response?.data?.message || "Error al eliminar producto";
        throw error;
      }
    },
  },
});
