<!-- Jeden riadok tabuľky so servisom. Používa sa na stránke Servis a v detaile motorky. -->
<script setup>
import { useGarazStore } from '../stores/garaz'

const props = defineProps({
  zaznam: { type: Object, required: true }
})

const emit = defineEmits(['zmazat'])

// Záznam má uložené len id motorky, názov si nájdeme v store
const garaz = useGarazStore()
const motorka = garaz.najdiMotorku(props.zaznam.motorkaId)
</script>

<template>
  <tr>
    <td>{{ zaznam.datum }}</td>
    <td>{{ motorka ? motorka.nazov : '-' }}</td>
    <td>{{ zaznam.popis }}</td>
    <td>{{ zaznam.cena }} €</td>
    <td>
      <button class="btn cervene" @click="emit('zmazat', zaznam.id)">X</button>
    </td>
  </tr>
</template>
