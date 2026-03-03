<script setup>

import { useListaPokemones } from '../stores/TareaStore';
const listarPokemonesSegundaVez = useListaPokemones();

</script>
<template>
  <h1>Hola  </h1>

  <p v-if="listarPokemonesSegundaVez.cargarPokemones">
    Cargando datos...
  </p>

  <p v-else-if="listarPokemonesSegundaVez.errorDeCargaPokemones">
    {{ listarPokemonesSegundaVez.errorDeCargaPokemones }}
  </p>

  <ul v-else>
    <li
      v-for="pok in listarPokemonesSegundaVez.listaPokemones"
      :key="pok.url"
    >
      {{ pok.nombre }}
    </li>
  </ul>
</template>