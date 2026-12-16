<!-- Karta jednej motorky. Používa sa na stránke Motorky a na Prehľade.
     Pri kliknutí na Zmazať pošle rodičovi udalosť "zmazat" s id motorky. -->
<script setup>
import { computed } from 'vue'
import { useGarazStore } from '../stores/garaz'

const props = defineProps({
  motorka: { type: Object, required: true }
})

const emit = defineEmits(['zmazat'])

const garaz = useGarazStore()

// Počet km do výmeny oleja – počíta sa vo store
const kmDoOleja = computed(() => garaz.kmDoVymenyOleja(props.motorka))
</script>

<template>
  <div class="karta">
    <h3>{{ motorka.nazov }}</h3>
    <p>Rok výroby: {{ motorka.rok }}</p>
    <p>Stav tachometra: {{ motorka.km }} km</p>

    <!-- Zelená správa, ak je olej OK, inak červené varovanie -->
    <p v-if="kmDoOleja > 0" class="ok">Olej: o {{ kmDoOleja }} km</p>
    <p v-else class="varovanie">⚠️ Treba vymeniť olej!</p>

    <div class="tlacidla">
      <RouterLink :to="'/motorky/' + motorka.id" class="btn">Detail</RouterLink>
      <button class="btn cervene" @click="emit('zmazat', motorka.id)">Zmazať</button>
    </div>
  </div>
</template>

<style scoped>
.ok {
  color: #16a34a;
}

.varovanie {
  color: #dc2626;
  font-weight: bold;
}

.tlacidla {
  display: flex;
  gap: 10px;
}
</style>
