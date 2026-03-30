<script setup>
import { ref } from 'vue'
import RegistrarProductos from './RegistrarProductos.vue'
import ListaProductos from './ListaProductos.vue'

const vistaActual = ref('formulario') // 'formulario' o 'lista'

const cambiarVista = (vista) => {
  vistaActual.value = vista
}

// Emitir evento para que App.vue cambie la vista
const emit = defineEmits(['cambiar-vista'])
</script>

<template>
  <div class="productos-module">
    <!-- Contenido según la vista -->
    <RegistrarProductos 
      v-if="vistaActual === 'formulario'" 
      @editar="cambiarVista('formulario')"
    />
    
    <ListaProductos 
      v-else-if="vistaActual === 'lista'" 
      @editar="cambiarVista('formulario')"
      @eliminar="emit('eliminar', $event)"
    />
  </div>
</template>

<style scoped>
.productos-module {
  width: 100%;
}
</style>
