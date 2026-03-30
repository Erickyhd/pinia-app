<script setup>
import { onMounted, ref } from "vue";
import { useProductoStore } from "./stores/TareaStore";
import Header from "./components/Layout/Header.vue";
import Sidebar from "./components/Sidebar.vue";
import ProductosModule from "./modules/Productos/index.vue";

const store = useProductoStore();
const vistaActual = ref('formulario'); // 'formulario' o 'lista'
const sidebarAbierto = ref(true);

// Cargar productos al montar el componente
onMounted(() => {
  store.listarProductos();
});

const cambiarVista = (vista) => {
  vistaActual.value = vista;
};

const toggleSidebar = () => {
  sidebarAbierto.value = !sidebarAbierto.value;
};
</script>

<template>
  <v-app>
    <Header 
      :sidebarAbierto="sidebarAbierto"
      @toggleSidebar="toggleSidebar"
    />
    
    <Sidebar 
      :sidebarAbierto="sidebarAbierto"
      @toggleSidebar="toggleSidebar"
      @cambiar-vista="cambiarVista"
    />
    
    <v-main class="main-content">
      <div class="content-wrapper">
        <h1 class="app-title">Sistema de Gestión de Productos</h1>
        <p class="app-subtitle">Utiliza el sidebar para registrar y gestionar tus productos</p>
        
        <!-- Mensajes de estado -->
        <div class="status-container">
          <v-alert
            v-if="store.loading"
            type="info"
            variant="tonal"
            class="loading"
            icon="mdi-loading"
            border="start"
            border-color="primary"
          >
            Cargando productos...
          </v-alert>
          
          <v-alert
            v-if="store.error"
            type="error"
            variant="tonal"
            class="error"
            icon="mdi-alert-circle"
            border="start"
            border-color="error"
          >
            {{ store.error }}
          </v-alert>
        </div>

        <!-- Contenido según la vista -->
        <div class="content-card">
          <ProductosModule @cambiar-vista="cambiarVista" />
        </div>
      </div>
    </v-main>
  </v-app>
</template>

<style scoped>
.main-content {
  padding: 40px;
  margin-left: 280px; /* Ancho del sidebar */
  transition: margin-left 0.3s ease;
  min-height: calc(100vh - 64px); /* Altura menos header */
}

/* Cuando el sidebar está cerrado */
:deep(.v-navigation-drawer--mini-variant) ~ .main-content {
  margin-left: 70px;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}

.app-title {
  color: #111827;
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 10px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.app-subtitle {
  color: #6b7280;
  font-size: 1.1rem;
  margin-bottom: 40px;
  font-weight: 500;
}

.status-container {
  margin-bottom: 30px;
}

.loading {
  background: #ffffff !important;
  border-radius: 10px !important;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1) !important;
  text-align: center !important;
  font-weight: 600 !important;
}

.error {
  background: #ffffff !important;
  border-radius: 10px !important;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1) !important;
  text-align: center !important;
  font-weight: 600 !important;
}

.content-card {
  background: #ffffff;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #e5e7eb;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  min-height: 600px;
}

.content-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
}

/* Responsive design */
@media (max-width: 960px) {
  .main-content {
    margin-left: 260px;
  }
}

@media (max-width: 600px) {
  .main-content {
    margin-left: 0;
    padding: 24px;
  }
  
  :deep(.v-navigation-drawer--mini-variant) ~ .main-content {
    margin-left: 0;
  }
  
  .app-title {
    font-size: 2rem;
  }
  
  .content-card {
    padding: 24px;
  }
}

@media (max-width: 480px) {
  .app-title {
    font-size: 1.5rem;
  }
  
  .content-card {
    padding: 20px;
  }
}
</style>
