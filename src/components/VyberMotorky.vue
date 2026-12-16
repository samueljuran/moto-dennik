<!-- Rozbaľovací zoznam motoriek so zabudovaným v-model.
     Používa sa vo formulároch na stránkach Jazdy a Servis: <VyberMotorky v-model="motorkaId" /> -->
<script setup>
import { useGarazStore } from '../stores/garaz'

// v-model na vlastnom komponente = prop modelValue + emit update:modelValue
defineProps({
  modelValue: { type: Number, default: null }
})

const emit = defineEmits(['update:modelValue'])

const garaz = useGarazStore()

// Pošle rodičovi vybrané id (select vracia text, preto Number)
function zmena(event) {
  emit('update:modelValue', Number(event.target.value))
}
</script>

<template>
  <select :value="modelValue" @change="zmena">
    <option :value="null" disabled>-- vyber motorku --</option>
    <option v-for="motorka in garaz.motorky" :key="motorka.id" :value="motorka.id">
      {{ motorka.nazov }}
    </option>
  </select>
</template>
