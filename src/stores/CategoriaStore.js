import { defineStore } from "pinia";

import {
  listarCategoriaService,
  listarCategoriaIdService,
  crearCategoriaService,
  actualizarCategoriaService,
  borrarCategoriaService,
} from "../services/CategoriaServices";

export const useCategoria = defineStore("categoria", {
  state: () => ({
    todasCategorias: [],
    categoriaSeleccionada: null,

    loading: false,
    error: null,
  }),
  getters: {
    totalCategorias: (state) => todasCategorias.length,
  },
  actions: {
    //Listar las categorias
    async listarCategorias() {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await listarCategoriaService();
        this.todasCategorias = data;
      } catch (error) {
        this.error =
          error.response.data.message || "Error al cargar las categorias";
      } finally {
        this.loading = false;
      }
    },

    //Listar categoria
    async listarCategoriaId(id) {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await listarCategoriaIdService(id);
        this.todasCategorias = data;
      } catch (error) {
        this.error =
          error.response.data.message ||
          "Error al cargar la categoria en especifica";
      } finally {
        this.loading = false;
      }
    },
  },
});
