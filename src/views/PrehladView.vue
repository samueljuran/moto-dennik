<!-- Podstránka Prehľad (adresa /): súhrnné čísla a motorky, ktorým treba meniť olej. -->
<script setup>
import { computed } from 'vue'
import { useGarazStore } from '../stores/garaz'
import StatKarta from '../components/StatKarta.vue'
import MotorkaKarta from '../components/MotorkaKarta.vue'
import PrazdnyStav from '../components/PrazdnyStav.vue'

const garaz = useGarazStore()

// Vyberie motorky, ktorým už prešiel interval výmeny oleja
const motorkyNaOlej = computed(() => {
  return garaz.motorky.filter((m) => garaz.kmDoVymenyOleja(m) <= 0)
})
</script>

<template>
  <h1>Prehľad</h1>

  <!-- Štyri štatistiky – hodnoty idú zo store -->
  <div class="mriezka">
    <StatKarta nazov="Motorky v garáži" :hodnota="garaz.motorky.length" />
    <StatKarta nazov="Počet jázd" :hodnota="garaz.jazdy.length" />
    <StatKarta nazov="Najazdené km" :hodnota="garaz.celkoveKm" />
    <StatKarta nazov="Servis spolu" :hodnota="garaz.celkovaCenaServisu + ' €'" />
  </div>

  <h2>Treba vymeniť olej</h2>
  <div class="mriezka">
    <MotorkaKarta
      v-for="motorka in motorkyNaOlej"
      :key="motorka.id"
      :motorka="motorka"
      @zmazat="garaz.zmazatMotorku"
    />
  </div>
  <PrazdnyStav v-if="motorkyNaOlej.length === 0" text="Všetky motorky majú olej v poriadku 👍" />
</template>
