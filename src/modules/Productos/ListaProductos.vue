<script setup>
import { useProductoStore } from "../../stores/TareaStore";
import { onMounted } from "vue";

const store = useProductoStore();

// Cargar productos al montar el componente
onMounted(() => {
  store.listarProductos();
});

// Definir las emisiones que este componente puede emitir
const emit = defineEmits(['editar', 'eliminar']);
</script>

<template>
  <div class="list-container">
    <div class="list-header">
      <div class="header-content">
        <h2>Lista de Productos</h2>
        <p>Gestiona y visualiza todos los productos de tu inventario</p>
      </div>
      <div class="stats-badge">
        <span class="stats-label">Total de Productos:</span>
        <span class="stats-value">{{ store.totalProductos }}</span>
      </div>
    </div>

    <div class="list-content">
      <div v-if="store.listaProductos.length === 0" class="empty-state">
        <div class="empty-icon">📦</div>
        <h3>No hay productos registrados</h3>
        <p>Comienza registrando tu primer producto para comenzar a gestionar tu inventario.</p>
      </div>

      <div v-else class="products-grid">
        <div
          v-for="producto in store.listaProductos"
          :key="producto.id"
          class="product-card"
        >
          <div class="product-info">
            <div class="product-main">
              <h3 class="product-name">{{ producto.nombre }}</h3>
              <span class="product-code">Código: {{ producto.codigo }}</span>
            </div>
            
            <div class="product-details">
              <div class="detail-item">
                <span class="detail-label">Precio:</span>
                <span class="detail-value">S/ {{ producto.precio }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Stock:</span>
                <span class="detail-value">{{ producto.stock }}</span>
              </div>
            </div>
          </div>

          <div class="product-actions">
            <button
              @click="emit('editar', producto)"
              class="action-btn edit-btn"
            >
              <span class="btn-icon">✏️</span>
              <span>Editar</span>
            </button>

            <button
              @click="emit('eliminar', producto.id)"
              class="action-btn delete-btn"
            >
              <span class="btn-icon">🗑️</span>
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.list-container {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  border-bottom: 2px solid #f3f4f6;
  padding-bottom: 24px;
}

.header-content h2 {
  color: #111827;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 8px 0;
}

.header-content p {
  color: #6b7280;
  font-size: 0.95rem;
  margin: 0;
}

.stats-badge {
  background: #f8fafc;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stats-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stats-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
}

.list-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 48px 24px;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.empty-state h3 {
  color: #374151;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 8px 0;
}

.empty-state p {
  color: #6b7280;
  font-size: 0.95rem;
  margin: 0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.product-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  border-color: #3b82f6;
}

.product-info {
  flex: 1;
}

.product-main {
  margin-bottom: 16px;
  border-bottom: 1px solid #f3f4f6;
  padding-bottom: 12px;
}

.product-name {
  color: #111827;
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0 0 6px 0;
}

.product-code {
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 500;
}

.product-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}

.detail-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.detail-value {
  font-size: 0.9rem;
  font-weight: 700;
  color: #111827;
}

.product-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 8px;
  border: 2px solid #e5e7eb;
  background: #ffffff;
  color: #374151;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.edit-btn:hover {
  border-color: #10b981;
  color: #059669;
  background: #ecfdf5;
}

.delete-btn:hover {
  border-color: #ef4444;
  color: #dc2626;
  background: #fef2f2;
}

/* Responsive design */
@media (max-width: 768px) {
  .list-container {
    padding: 24px;
    border-radius: 12px;
  }
  
  .list-header {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
  
  .stats-badge {
    align-self: flex-start;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .product-actions {
    justify-content: center;
  }
  
  .action-btn {
    flex: 1;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .list-container {
    padding: 20px;
    border-radius: 10px;
  }
  
  .header-content h2 {
    font-size: 1.25rem;
  }
  
  .product-card {
    padding: 16px;
  }
  
  .product-name {
    font-size: 1rem;
  }
}
</style>