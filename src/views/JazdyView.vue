<!-- Podstránka Jazdy (adresa /jazdy): formulár na pridanie jazdy a tabuľka všetkých jázd. -->
<script setup>
import { ref } from 'vue'
import { useGarazStore } from '../stores/garaz'
import VyberMotorky from '../components/VyberMotorky.vue'
import JazdaRiadok from '../components/JazdaRiadok.vue'
import PrazdnyStav from '../components/PrazdnyStav.vue'

const garaz = useGarazStore()

// Hodnoty z formulára (v-model)
const motorkaId = ref(null)
const datum = ref('')
const trasa = ref('')
const km = ref(0)

// Skontroluje formulár a pridá jazdu do store (store pripočíta km motorke)
function pridat() {
  if (motorkaId.value === null || datum.value === '' || km.value <= 0) {
    alert('Vyplň motorku, dátum a počet km.')
    return
  }
  garaz.pridatJazdu(motorkaId.value, datum.value, trasa.value, km.value)

  trasa.value = ''
  km.value = 0
}
</script>

<template>
  <h1>Jazdy</h1>

  <form class="formular" @submit.prevent="pridat">
    <label>
      Motorka
      <VyberMotorky v-model="motorkaId" />
    </label>
    <label>
      Dátum
      <input v-model="datum" type="date" />
    </label>
    <label>
      Trasa
      <input v-model="trasa" type="text" placeholder="odkiaľ – kam" />
    </label>
    <label>
      Km
      <input v-model.number="km" type="number" />
    </label>
    <button class="btn" type="submit">Pridať jazdu</button>
  </form>

  <table v-if="garaz.jazdy.length > 0">
    <thead>
      <tr>
        <th>Dátum</th>
        <th>Motorka</th>
        <th>Trasa</th>
        <th>Km</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <JazdaRiadok
        v-for="jazda in garaz.jazdy"
        :key="jazda.id"
        :jazda="jazda"
        @zmazat="garaz.zmazatJazdu"
      />
    </tbody>
  </table>
  <PrazdnyStav v-else text="Zatiaľ žiadne jazdy." />
</template>
