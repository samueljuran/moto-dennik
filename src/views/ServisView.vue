<!-- Podstránka Servis (adresa /servis): formulár na pridanie servisu a tabuľka záznamov. -->
<script setup>
import { ref } from 'vue'
import { useGarazStore } from '../stores/garaz'
import VyberMotorky from '../components/VyberMotorky.vue'
import ServisRiadok from '../components/ServisRiadok.vue'
import PrazdnyStav from '../components/PrazdnyStav.vue'

const garaz = useGarazStore()

// Hodnoty z formulára (v-model)
const motorkaId = ref(null)
const datum = ref('')
const popis = ref('')
const cena = ref(0)
const vymenaOleja = ref(false)

// Skontroluje formulár a pridá servis do store (pri výmene oleja sa vynuluje odpočet)
function pridat() {
  if (motorkaId.value === null || datum.value === '' || popis.value === '') {
    alert('Vyplň motorku, dátum a popis.')
    return
  }
  garaz.pridatServis(motorkaId.value, datum.value, popis.value, cena.value, vymenaOleja.value)

  popis.value = ''
  cena.value = 0
  vymenaOleja.value = false
}
</script>

<template>
  <h1>Servis</h1>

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
      Čo sa robilo
      <input v-model="popis" type="text" placeholder="napr. nové pneumatiky" />
    </label>
    <label>
      Cena (€)
      <input v-model.number="cena" type="number" />
    </label>
    <label class="checkbox">
      <input v-model="vymenaOleja" type="checkbox" />
      Bola to výmena oleja
    </label>
    <button class="btn" type="submit">Pridať záznam</button>
  </form>

  <table v-if="garaz.servis.length > 0">
    <thead>
      <tr>
        <th>Dátum</th>
        <th>Motorka</th>
        <th>Popis</th>
        <th>Cena</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <ServisRiadok
        v-for="zaznam in garaz.servis"
        :key="zaznam.id"
        :zaznam="zaznam"
        @zmazat="garaz.zmazatServis"
      />
    </tbody>
  </table>
  <PrazdnyStav v-else text="Zatiaľ žiadny servis." />
</template>
