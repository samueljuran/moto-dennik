<!-- Podstránka Motorky (adresa /motorky): formulár na pridanie a zoznam kariet motoriek. -->
<script setup>
import { ref } from 'vue'
import { useGarazStore } from '../stores/garaz'
import MotorkaKarta from '../components/MotorkaKarta.vue'
import PrazdnyStav from '../components/PrazdnyStav.vue'

const garaz = useGarazStore()

// Hodnoty z formulára – prepojené s inputmi cez v-model
const nazov = ref('')
const rok = ref(2020)
const km = ref(0)

// Po odoslaní formulára pridá motorku do store a vyčistí formulár
function pridat() {
  if (nazov.value === '') {
    return
  }
  garaz.pridatMotorku(nazov.value, rok.value, km.value)

  nazov.value = ''
  rok.value = 2020
  km.value = 0
}
</script>

<template>
  <h1>Moje motorky</h1>

  <!-- .prevent zabráni obnoveniu stránky pri odoslaní -->
  <form class="formular" @submit.prevent="pridat">
    <label>
      Názov
      <input v-model="nazov" type="text" placeholder="napr. KTM Duke 390" />
    </label>
    <label>
      Rok výroby
      <input v-model.number="rok" type="number" />
    </label>
    <label>
      Stav km
      <input v-model.number="km" type="number" />
    </label>
    <button class="btn" type="submit">Pridať motorku</button>
  </form>

  <!-- Pre každú motorku jedna karta; Zmazať volá funkciu zo store -->
  <div class="mriezka">
    <MotorkaKarta
      v-for="motorka in garaz.motorky"
      :key="motorka.id"
      :motorka="motorka"
      @zmazat="garaz.zmazatMotorku"
    />
  </div>
  <PrazdnyStav v-if="garaz.motorky.length === 0" text="Garáž je prázdna. Pridaj prvú motorku." />
</template>
