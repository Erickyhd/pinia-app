<script setup>
import { ref } from 'vue'

const sidebarAbierto = defineProps(['sidebarAbierto'])
const toggleSidebar = defineEmits(['toggleSidebar'])
</script>

<template>
  <v-app-bar
    color="white"
    elevation="2"
    app
    fixed
    class="header-app-bar"
  >
    <!-- Botón para toggle sidebar -->
    <v-app-bar-nav-icon
      @click="$emit('toggleSidebar')"
      class="sidebar-toggle-btn"
    ></v-app-bar-nav-icon>

    <!-- Logo y título -->
    <v-toolbar-title class="header-title">
      <v-icon icon="mdi-store" size="32" color="primary" class="header-icon"></v-icon>
      <span class="system-name">Sistema de Ventas Rick</span>
    </v-toolbar-title>

    <!-- Espaciador -->
    <v-spacer></v-spacer>

    <!-- Información del sistema -->
    <v-chip
      color="primary"
      variant="tonal"
      size="small"
      class="system-chip"
    >
      <v-icon icon="mdi-circle" size="12" class="status-dot"></v-icon>
      <span class="chip-text">Sistema Activo</span>
    </v-chip>

    <!-- Menú de usuario -->
    <v-menu
      location="bottom end"
      transition="slide-y-transition"
    >
      <template v-slot:activator="{ props }">
        <v-btn
          v-bind="props"
          icon
          size="small"
          class="user-menu-btn"
        >
          <v-avatar size="32" color="primary">
            <v-icon icon="mdi-account" size="18" color="white"></v-icon>
          </v-avatar>
        </v-btn>
      </template>

      <v-list class="user-dropdown">
        <v-list-item>
          <template v-slot:prepend>
            <v-avatar size="36" color="primary">
              <v-icon icon="mdi-account-circle" size="20" color="white"></v-icon>
            </v-avatar>
          </template>
          <v-list-item-title class="user-name">Usuario del Sistema</v-list-item-title>
          <v-list-item-subtitle class="user-role">Administrador</v-list-item-subtitle>
        </v-list-item>
        
        <v-divider class="divider"></v-divider>
        
        <v-list-item link>
          <template v-slot:prepend>
            <v-icon icon="mdi-cog" size="20" color="primary"></v-icon>
          </template>
          <v-list-item-title>Configuración</v-list-item-title>
        </v-list-item>
        
        <v-list-item link>
          <template v-slot:prepend>
            <v-icon icon="mdi-logout" size="20" color="error"></v-icon>
          </template>
          <v-list-item-title class="logout-text">Cerrar Sesión</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<style scoped>
.header-app-bar {
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.sidebar-toggle-btn {
  margin-right: 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.sidebar-toggle-btn:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

.header-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700 !important;
  letter-spacing: 0.5px !important;
}

.header-icon {
  margin-right: 8px;
}

.system-name {
  font-size: 1.25rem !important;
  font-weight: 800 !important;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.system-chip {
  margin-right: 16px;
  border-radius: 20px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-size: 0.75rem;
}

.status-dot {
  margin-right: 6px;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

.chip-text {
  font-weight: 600;
  letter-spacing: 0.02em;
}

.user-menu-btn {
  border-radius: 50%;
  transition: all 0.2s ease;
}

.user-menu-btn:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

.user-dropdown {
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  min-width: 240px;
}

.user-name {
  font-weight: 700;
  font-size: 0.9rem;
  color: #1f2937;
}

.user-role {
  font-size: 0.75rem;
  color: #6b7280;
  font-weight: 500;
}

.divider {
  margin: 8px 0;
}

.logout-text {
  color: #ef4444 !important;
  font-weight: 600 !important;
}

/* Responsive design */
@media (max-width: 960px) {
  .system-name {
    display: none;
  }
  
  .header-title {
    gap: 8px;
  }
  
  .header-icon {
    margin-right: 0;
  }
}

@media (max-width: 600px) {
  .system-chip {
    display: none;
  }
  
  .user-menu-btn {
    margin-left: 8px;
  }
}
</style>