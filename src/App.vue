<!-- Kostra stránky: hore menu, pod ním aktuálna podstránka z routera. -->
<script setup>
import HlavneMenu from './components/HlavneMenu.vue'
</script>

<template>
  <HlavneMenu />

  <main class="obsah">
    <!-- Sem router vkladá podstránku podľa adresy (pozri router/index.js) -->
    <RouterView />
  </main>
</template>
