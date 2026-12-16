<!-- Správa, ktorá sa zobrazí, keď je zoznam prázdny. Používa sa na všetkých podstránkach. -->
<script setup>
defineProps({
  text: { type: String, default: 'Zatiaľ tu nič nie je.' }
})
</script>

<template>
  <p class="prazdny">{{ text }}</p>
</template>

<style scoped>
.prazdny {
  padding: 20px;
  text-align: center;
  color: #6b7280;
  font-style: italic;
}
</style>
