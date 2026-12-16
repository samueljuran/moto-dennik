<!-- Karta s jedným číslom a popisom. Používa sa na Prehľade a v detaile motorky. -->
<script setup>
// Údaje, ktoré karta dostane od rodiča
defineProps({
  nazov: { type: String, required: true },
  hodnota: { type: [String, Number], required: true }
})
</script>

<template>
  <div class="stat-karta">
    <div class="hodnota">{{ hodnota }}</div>
    <div class="nazov">{{ nazov }}</div>
  </div>
</template>

<style scoped>
.stat-karta {
  background: white;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.hodnota {
  font-size: 28px;
  font-weight: bold;
  color: #f97316;
}

.nazov {
  color: #6b7280;
}
</style>
