<script setup>
import { onMounted, ref } from "vue";
import { useProductoStore } from "../../stores/TareaStore";

const store = useProductoStore();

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

// Cargar productos al montar el componente
onMounted(() => {
  store.listarProductos();
});
</script>

<template>
  <div class="form-container">
    <div class="form-header">
      <h2>{{ idEditando ? "Editar Producto" : "Registrar Producto" }}</h2>
      <p>{{ idEditando ? "Modifica los datos del producto seleccionado" : "Agrega un nuevo producto a tu inventario" }}</p>
    </div>

    <form @submit.prevent="guardarProducto" class="product-form">
      <div class="form-grid">
        <div class="form-group">
          <label for="nombre">Nombre del Producto</label>
          <input 
            id="nombre"
            v-model="nombre" 
            type="text" 
            required 
            class="form-input"
            placeholder="Ingrese el nombre del producto"
          />
        </div>

        <div class="form-group">
          <label for="codigo">Código del Producto</label>
          <input 
            id="codigo"
            v-model="codigo" 
            type="text" 
            required 
            class="form-input"
            placeholder="Ingrese el código del producto"
          />
        </div>

        <div class="form-group">
          <label for="precio">Precio (S/)</label>
          <input 
            id="precio"
            v-model.number="precio" 
            type="number" 
            required 
            min="0"
            step="0.01"
            class="form-input"
            placeholder="0.00"
          />
        </div>

        <div class="form-group">
          <label for="stock">Stock Disponible</label>
          <input 
            id="stock"
            v-model.number="stock" 
            type="number" 
            required 
            min="0"
            class="form-input"
            placeholder="0"
          />
        </div>
      </div>

      <div class="form-actions">
        <button type="submit" class="btn-submit">
          {{ idEditando ? "Actualizar Producto" : "Registrar Producto" }}
        </button>

        <button
          type="button"
          v-if="idEditando"
          @click="limpiarFormulario"
          class="btn-cancel"
        >
          Cancelar Edición
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
}

.form-header {
  margin-bottom: 32px;
  border-bottom: 2px solid #f3f4f6;
  padding-bottom: 24px;
}

.form-header h2 {
  color: #111827;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 8px 0;
}

.form-header p {
  color: #6b7280;
  font-size: 0.95rem;
  margin: 0;
}

.product-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  letter-spacing: 0.02em;
}

.form-input {
  padding: 14px 16px;
  border-radius: 10px;
  border: 2px solid #e5e7eb;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: #ffffff;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input::placeholder {
  color: #9ca3af;
}

.form-actions {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
  padding-top: 24px;
  border-top: 1px solid #f3f4f6;
}

.btn-submit {
  padding: 14px 28px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.btn-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(59, 130, 246, 0.4);
}

.btn-cancel {
  padding: 14px 28px;
  border-radius: 10px;
  border: 2px solid #e5e7eb;
  background: #ffffff;
  color: #6b7280;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-cancel:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: #eff6ff;
}

/* Responsive design */
@media (max-width: 768px) {
  .form-container {
    padding: 24px;
    border-radius: 12px;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .btn-submit,
  .btn-cancel {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .form-container {
    padding: 20px;
    border-radius: 10px;
  }
  
  .form-header h2 {
    font-size: 1.25rem;
  }
  
  .form-input {
    padding: 12px 14px;
    font-size: 1rem;
  }
}
</style>