<script setup>
import { ref } from 'vue'

const props = defineProps({
  sidebarAbierto: {
    type: Boolean,
    default: true
  }
})

const moduloActual = ref('productos')
const submoduloActual = ref('formulario') // 'formulario' o 'lista'

const emit = defineEmits(['toggleSidebar', 'cambiar-vista'])
</script>

<template>
  <v-navigation-drawer
    v-model="props.sidebarAbierto"
    permanent
    app
    color="white"
    elevation="4"
    class="sidebar-container"
    :width="props.sidebarAbierto ? 280 : 70"
  >
    <!-- Encabezado -->
    <v-list-item
      class="sidebar-header"
      :class="{ 'sidebar-header-collapsed': !sidebarAbierto }"
    >
      <template v-slot:prepend>
        <v-avatar size="40" color="primary">
          <v-icon icon="mdi-store" size="24" color="white"></v-icon>
        </v-avatar>
      </template>
      
      <v-list-item-title v-if="sidebarAbierto" class="header-title">
        Sistema de Gestión
      </v-list-item-title>
    </v-list-item>

    <v-divider class="divider"></v-divider>

    <!-- Navegación -->
    <v-list class="sidebar-nav" nav>
      <!-- Módulo de Productos -->
      <v-list-group value="productos" class="nav-module">
        <template v-slot:activator="{ props }">
          <v-list-item
            v-bind="props"
            :class="{ 'module-active': moduloActual === 'productos' }"
            class="nav-module-btn"
          >
            <template v-slot:prepend>
              <v-icon icon="mdi-package-variant" size="20" color="primary"></v-icon>
            </template>
            <v-list-item-title v-if="sidebarAbierto">Productos</v-list-item-title>
          </v-list-item>
        </template>

        <!-- Submódulos -->
        <v-list-item
          link
          @click="emit('cambiar-vista', 'formulario')"
          :class="{ 'nav-active': submoduloActual === 'formulario' }"
          class="nav-btn"
          v-if="sidebarAbierto"
        >
          <template v-slot:prepend>
            <v-icon icon="mdi-plus-circle" size="18" color="success"></v-icon>
          </template>
          <v-list-item-title>Registrar Producto</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          @click="emit('cambiar-vista', 'lista')"
          :class="{ 'nav-active': submoduloActual === 'lista' }"
          class="nav-btn"
          v-if="sidebarAbierto"
        >
          <template v-slot:prepend>
            <v-icon icon="mdi-format-list-bulleted" size="18" color="info"></v-icon>
          </template>
          <v-list-item-title>Lista de Productos</v-list-item-title>
        </v-list-item>
      </v-list-group>
    </v-list>

    <!-- Información del módulo -->
    <div class="sidebar-info" v-if="sidebarAbierto">
      <v-card class="info-card" variant="tonal" color="primary" theme="light">
        <v-card-title class="info-title">
          {{ submoduloActual === 'formulario' ? 'Registrar Producto' : 'Lista de Productos' }}
        </v-card-title>
        <v-card-text class="info-text">
          {{ submoduloActual === 'formulario' ? 'Agrega nuevos productos a tu inventario' : 'Gestiona y visualiza tu catálogo de productos' }}
        </v-card-text>
      </v-card>
    </div>
  </v-navigation-drawer>
</template>

<style scoped>
.sidebar-container {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 300px;
  background: #ffffff;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #e5e7eb;
}

.sidebar-cerrado {
  width: 70px;
}

.sidebar-toggle {
  position: absolute;
  top: 20px;
  right: -35px;
  width: 35px;
  height: 35px;
  background: #374151;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  z-index: 1001;
  transition: all 0.3s ease;
}

.sidebar-toggle:hover {
  transform: scale(1.1);
  background: #1f2937;
}

.toggle-icon {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.toggle-icon span {
  width: 16px;
  height: 2px;
  background: white;
  transition: all 0.3s ease;
}

.sidebar-cerrado .toggle-icon span:nth-child(1) {
  transform: rotate(45deg) translate(4px, 4px);
}

.sidebar-cerrado .toggle-icon span:nth-child(2) {
  opacity: 0;
}

.sidebar-cerrado .toggle-icon span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

.toggle-text {
  margin-left: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #374151;
  white-space: nowrap;
}

.sidebar-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow-y: auto;
}

.sidebar-header {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f3f4f6;
}

.sidebar-header h2 {
  color: #111827;
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
  text-align: center;
}

.sidebar-nav {
  margin-bottom: 24px;
}

.nav-section {
  background: #f8fafc;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}

.nav-title {
  color: #6b7280;
  font-size: 0.75rem;
  font-weight: 600;
  margin: 0 0 12px 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 8px;
}

.nav-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-module {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-module-btn {
  background: #ffffff;
  border: 2px solid #e5e7eb;
  padding: 12px 14px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s ease;
  font-weight: 600;
  text-align: left;
  color: #374151;
}

.nav-module-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: #eff6ff;
}

.nav-module-btn.module-active {
  border-color: #3b82f6;
  color: #1e40af;
  background: #dbeafe;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
}

.module-icon {
  font-size: 1.1rem;
  width: 20px;
  text-align: center;
}

.module-arrow {
  margin-left: auto;
  font-size: 0.8rem;
  color: #9ca3af;
  transition: transform 0.2s ease;
}

.module-active .module-arrow {
  transform: rotate(180deg);
  color: #1e40af;
}

.submodule-items {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-left: 28px;
  padding-left: 12px;
  border-left: 2px solid #e5e7eb;
}

.nav-btn {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s ease;
  font-weight: 500;
  text-align: left;
  color: #6b7280;
  font-size: 0.9rem;
}

.nav-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: #eff6ff;
  transform: translateX(4px);
}

.nav-btn .nav-icon {
  font-size: 1rem;
  width: 20px;
  text-align: center;
}

.nav-active {
  border-color: #3b82f6;
  color: #1e40af;
  background: #dbeafe;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
  transform: translateX(4px);
}

.sidebar-info {
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid #f3f4f6;
}

.info-card {
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 16px;
}

.info-card h4 {
  color: #111827;
  font-size: 0.95rem;
  font-weight: 700;
  margin: 0 0 6px 0;
}

.info-card p {
  color: #6b7280;
  font-size: 0.8rem;
  margin: 0;
  line-height: 1.4;
}

/* Scrollbar styling */
.sidebar-content::-webkit-scrollbar {
  width: 6px;
}

.sidebar-content::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-content::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 3px;
}

.sidebar-content::-webkit-scrollbar-thumb:hover {
  background: #d1d5db;
}

/* Responsive design */
@media (max-width: 1024px) {
  .sidebar-container {
    width: 280px;
  }
  
  .sidebar-cerrado {
    width: 65px;
  }
}

@media (max-width: 768px) {
  .sidebar-container {
    width: 100%;
    height: auto;
    position: relative;
    box-shadow: none;
    margin-bottom: 20px;
    border-right: none;
    border-bottom: 1px solid #e5e7eb;
  }
  
  .sidebar-cerrado {
    width: 100%;
  }
  
  .sidebar-toggle {
    position: relative;
    top: 0;
    right: 0;
    margin-bottom: 16px;
  }
  
  .sidebar-content {
    padding: 16px;
  }
  
  .nav-section {
    padding: 12px;
  }
  
  .nav-btn {
    padding: 8px 10px;
    font-size: 0.85rem;
  }
  
  .submodule-items {
    margin-left: 20px;
    padding-left: 8px;
  }
}

@media (max-width: 480px) {
  .sidebar-container {
    width: 100%;
  }
  
  .sidebar-toggle {
    width: 30px;
    height: 30px;
  }
  
  .toggle-icon span {
    width: 14px;
    height: 2px;
  }
  
  .sidebar-header h2 {
    font-size: 1rem;
  }
  
  .nav-section {
    padding: 10px;
  }
  
  .nav-title {
    font-size: 0.7rem;
    margin-bottom: 8px;
    padding-bottom: 6px;
  }
  
  .nav-btn {
    padding: 7px 9px;
    font-size: 0.8rem;
  }
  
  .nav-module-btn {
    padding: 10px 12px;
    font-size: 0.85rem;
  }
}
</style>
