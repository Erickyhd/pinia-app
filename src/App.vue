<script setup>
import { onMounted, ref } from "vue";
import { useProductoStore } from "./stores/TareaStore";

const store = useProductoStore();

onMounted(() => {
  store.listarProductos();
});

const idEditando = ref(null);
const nombre = ref("");
const codigo = ref("");
const precio = ref(0);
const stock = ref(0);

const limpiarFormulario = () => {
  idEditando.value = null;
  nombre.value = "";
  codigo.value = "";
  precio.value = 0;
  stock.value = 0;
};

const guardarProducto = async () => {
  const data = {
    nombre: nombre.value,
    codigo: codigo.value,
    precio: precio.value,
    stock: stock.value,
  };

  try {
    if (idEditando.value) {
      await store.actualizarProductoAPI(idEditando.value, data);
    } else {
      await store.crearNuevoProducto(data);
    }

    limpiarFormulario();
  } catch (error) {
    console.error(error);
  }
};

const editarProducto = (producto) => {
  idEditando.value = producto.id;
  nombre.value = producto.nombre;
  codigo.value = producto.codigo;
  precio.value = producto.precio;
  stock.value = producto.stock;
};

const eliminarProducto = async (id) => {
  if (confirm("¿Seguro que deseas eliminar este producto?")) {
    await store.eliminarProductoAPI(id);
  }
};
</script>

<template>
  <div class="container">

    <h1 class="titulo">Gestión de Productos</h1>

    <!-- LOADING -->
    <p v-if="store.loading" class="loading">
      Cargando productos...
    </p>

    <!-- ERROR -->
    <p v-if="store.error" class="error">
      {{ store.error }}
    </p>

    <div class="grid">

      <!-- ========================= -->
      <!-- FORMULARIO -->
      <!-- ========================= -->
      <div class="card">
        <h2>{{ idEditando ? "Editar Producto" : "Registrar Producto" }}</h2>

        <form @submit.prevent="guardarProducto" class="form">

          <div class="form-group">
            <label>Nombre</label>
            <input v-model="nombre" type="text" required />
          </div>

          <div class="form-group">
            <label>Código</label>
            <input v-model="codigo" type="text" required />
          </div>

          <div class="form-group">
            <label>Precio</label>
            <input v-model.number="precio" type="number" required />
          </div>

          <div class="form-group">
            <label>Stock</label>
            <input v-model.number="stock" type="number" required />
          </div>

          <div class="botones">
            <button type="submit" class="btn-primary">
              {{ idEditando ? "Actualizar" : "Registrar" }}
            </button>

            <button
              type="button"
              v-if="idEditando"
              @click="limpiarFormulario"
              class="btn-secondary"
            >
              Cancelar
            </button>
          </div>

        </form>
      </div>

      <!-- ========================= -->
      <!-- LISTA -->
      <!-- ========================= -->
      <div class="card">
        <h2>Lista de Productos</h2>

        <p class="total">
          Total: {{ store.totalProductos }}
        </p>

        <div v-if="store.listaProductos.length === 0">
          No hay productos registrados.
        </div>

        <ul class="lista">
          <li
            v-for="producto in store.listaProductos"
            :key="producto.id"
            class="item"
          >
            <div class="info">
              <strong>{{ producto.nombre }}</strong>
              <span>Código: {{ producto.codigo }}</span>
              <span>Precio: S/ {{ producto.precio }}</span>
              <span>Stock: {{ producto.stock }}</span>
            </div>

            <div class="acciones">
              <button
                @click="editarProducto(producto)"
                class="btn-warning"
              >
                Editar
              </button>

              <button
                @click="eliminarProducto(producto.id)"
                class="btn-danger"
              >
                Eliminar
              </button>
            </div>
          </li>
        </ul>
      </div>

    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 1100px;
  margin: auto;
  padding: 30px;
  font-family: Arial, sans-serif;
}

.titulo {
  text-align: center;
  margin-bottom: 30px;
}

.loading {
  color: #2563eb;
  text-align: center;
}

.error {
  color: #dc2626;
  text-align: center;
  margin-bottom: 20px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
}

.card {
  background: #ffffff;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.08);
}

.form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

input {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
  transition: 0.2s;
}

input:focus {
  border-color: #2563eb;
  outline: none;
}

.botones {
  display: flex;
  gap: 10px;
}

button {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s;
}

.btn-primary {
  background: #2563eb;
  color: white;
}

.btn-primary:hover {
  background: #1d4ed8;
}

.btn-secondary {
  background: #9ca3af;
  color: white;
}

.btn-warning {
  background: #f59e0b;
  color: white;
}

.btn-danger {
  background: #dc2626;
  color: white;
}

.lista {
  list-style: none;
  padding: 0;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 10px;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.acciones {
  display: flex;
  gap: 8px;
}

.total {
  margin-bottom: 15px;
  font-weight: bold;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>