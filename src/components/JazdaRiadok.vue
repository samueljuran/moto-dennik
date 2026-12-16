<!-- Jeden riadok tabuľky s jazdou. Používa sa na stránke Jazdy a v detaile motorky. -->
<script setup>
import { useGarazStore } from '../stores/garaz'

const props = defineProps({
  jazda: { type: Object, required: true }
})

const emit = defineEmits(['zmazat'])

// Jazda má uložené len id motorky, názov si nájdeme v store
const garaz = useGarazStore()
const motorka = garaz.najdiMotorku(props.jazda.motorkaId)
</script>

<template>
  <tr>
    <td>{{ jazda.datum }}</td>
    <td>{{ motorka ? motorka.nazov : '-' }}</td>
    <td>{{ jazda.trasa }}</td>
    <td>{{ jazda.km }} km</td>
    <td>
      <button class="btn cervene" @click="emit('zmazat', jazda.id)">X</button>
    </td>
  </tr>
</template>
