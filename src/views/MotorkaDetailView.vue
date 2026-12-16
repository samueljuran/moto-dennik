<!-- Podstránka Detail motorky (adresa /motorky/:id): údaje, jazdy a servis jednej motorky. -->
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useGarazStore } from '../stores/garaz'
import StatKarta from '../components/StatKarta.vue'
import JazdaRiadok from '../components/JazdaRiadok.vue'
import ServisRiadok from '../components/ServisRiadok.vue'
import PrazdnyStav from '../components/PrazdnyStav.vue'

const route = useRoute()
const garaz = useGarazStore()

// id motorky z adresy (napr. /motorky/1); z adresy prichádza ako text
const id = computed(() => Number(route.params.id))

// Podľa id si zo store vytiahneme motorku, jej jazdy a servis
const motorka = computed(() => garaz.najdiMotorku(id.value))
const jazdy = computed(() => garaz.jazdyMotorky(id.value))
const servis = computed(() => garaz.servisMotorky(id.value))
</script>

<template>
  <PrazdnyStav v-if="!motorka" text="Takúto motorku nemáš." />

  <div v-else>
    <RouterLink to="/motorky">← späť na motorky</RouterLink>
    <h1>{{ motorka.nazov }} ({{ motorka.rok }})</h1>

    <div class="mriezka">
      <StatKarta nazov="Stav km" :hodnota="motorka.km" />
      <StatKarta nazov="Km do výmeny oleja" :hodnota="garaz.kmDoVymenyOleja(motorka)" />
      <StatKarta nazov="Počet jázd" :hodnota="jazdy.length" />
    </div>

    <h2>Jazdy</h2>
    <table v-if="jazdy.length > 0">
      <tbody>
        <JazdaRiadok
          v-for="jazda in jazdy"
          :key="jazda.id"
          :jazda="jazda"
          @zmazat="garaz.zmazatJazdu"
        />
      </tbody>
    </table>
    <PrazdnyStav v-else text="S touto motorkou ešte nebola žiadna jazda." />

    <h2>Servis</h2>
    <table v-if="servis.length > 0">
      <tbody>
        <ServisRiadok
          v-for="zaznam in servis"
          :key="zaznam.id"
          :zaznam="zaznam"
          @zmazat="garaz.zmazatServis"
        />
      </tbody>
    </table>
    <PrazdnyStav v-else text="Žiadny servisný záznam." />
  </div>
</template>
