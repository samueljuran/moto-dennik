// Pinia store – všetky dáta aplikácie (motorky, jazdy, servis) na jednom mieste.
// Podstránky a komponenty si ho načítajú cez useGarazStore().

import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const INTERVAL_OLEJA = 6000 // po koľkých km sa mení olej

// Ukážkové dáta pre prvé spustenie, aby stránka nebola prázdna
const ukazkoveData = {
  motorky: [
    { id: 1, nazov: 'Honda CB500F', rok: 2019, km: 18400, olejKm: 14000 },
    { id: 2, nazov: 'Yamaha MT-07', rok: 2021, km: 9200, olejKm: 8000 }
  ],
  jazdy: [
    { id: 1, motorkaId: 1, datum: '2026-06-14', trasa: 'Trnava – Smolenice – Dobrá Voda', km: 85 },
    { id: 2, motorkaId: 2, datum: '2026-07-02', trasa: 'Bratislava – Pezinská Baba', km: 62 }
  ],
  servis: [
    { id: 1, motorkaId: 1, datum: '2026-04-10', popis: 'Výmena oleja a filtra', cena: 75 },
    { id: 2, motorkaId: 2, datum: '2026-05-03', popis: 'Nová reťaz a rozety', cena: 180 }
  ]
}

// Načíta uložené dáta z localStorage, ak tam nie sú, použije ukážkové
function nacitajData() {
  const ulozene = localStorage.getItem('moto-dennik')
  if (ulozene) {
    return JSON.parse(ulozene)
  }
  return ukazkoveData
}

export const useGarazStore = defineStore('garaz', () => {
  // --- STATE: samotné dáta ---
  const data = nacitajData()
  const motorky = ref(data.motorky)
  const jazdy = ref(data.jazdy)
  const servis = ref(data.servis)

  // Pri každej zmene uloží dáta do localStorage, aby prežili obnovenie stránky
  watch(
    [motorky, jazdy, servis],
    () => {
      const naUlozenie = {
        motorky: motorky.value,
        jazdy: jazdy.value,
        servis: servis.value
      }
      localStorage.setItem('moto-dennik', JSON.stringify(naUlozenie))
    },
    { deep: true }
  )

  // --- GETTERS: hodnoty vypočítané z dát (používa ich Prehľad) ---
  const celkoveKm = computed(() => {
    let sucet = 0
    for (const jazda of jazdy.value) {
      sucet = sucet + jazda.km
    }
    return sucet
  })

  const celkovaCenaServisu = computed(() => {
    let sucet = 0
    for (const zaznam of servis.value) {
      sucet = sucet + zaznam.cena
    }
    return sucet
  })

  // --- Pomocné funkcie na vyhľadanie dát (používa ich detail motorky a riadky tabuliek) ---
  function najdiMotorku(id) {
    return motorky.value.find((m) => m.id === id)
  }

  function jazdyMotorky(motorkaId) {
    return jazdy.value.filter((j) => j.motorkaId === motorkaId)
  }

  function servisMotorky(motorkaId) {
    return servis.value.filter((s) => s.motorkaId === motorkaId)
  }

  // Koľko km zostáva do výmeny oleja (záporné číslo = už po termíne)
  function kmDoVymenyOleja(motorka) {
    return motorka.olejKm + INTERVAL_OLEJA - motorka.km
  }

  // --- ACTIONS: funkcie, ktoré menia dáta (volajú ich formuláre a tlačidlá Zmazať) ---
  function pridatMotorku(nazov, rok, km) {
    motorky.value.push({
      id: Date.now(), // aktuálny čas ako jedinečné id
      nazov: nazov,
      rok: rok,
      km: km,
      olejKm: km
    })
  }

  // Zmaže motorku aj s jej jazdami a servisom
  function zmazatMotorku(id) {
    motorky.value = motorky.value.filter((m) => m.id !== id)
    jazdy.value = jazdy.value.filter((j) => j.motorkaId !== id)
    servis.value = servis.value.filter((s) => s.motorkaId !== id)
  }

  // Pridá jazdu a motorke pripočíta najazdené km
  function pridatJazdu(motorkaId, datum, trasa, km) {
    jazdy.value.push({
      id: Date.now(),
      motorkaId: motorkaId,
      datum: datum,
      trasa: trasa,
      km: km
    })
    const motorka = najdiMotorku(motorkaId)
    motorka.km = motorka.km + km
  }

  function zmazatJazdu(id) {
    jazdy.value = jazdy.value.filter((j) => j.id !== id)
  }

  // Pridá servis; pri výmene oleja si zapamätá aktuálny stav km
  function pridatServis(motorkaId, datum, popis, cena, vymenaOleja) {
    servis.value.push({
      id: Date.now(),
      motorkaId: motorkaId,
      datum: datum,
      popis: popis,
      cena: cena
    })
    if (vymenaOleja) {
      const motorka = najdiMotorku(motorkaId)
      motorka.olejKm = motorka.km
    }
  }

  function zmazatServis(id) {
    servis.value = servis.value.filter((s) => s.id !== id)
  }

  // Čo tu vrátime, môžu používať komponenty
  return {
    motorky,
    jazdy,
    servis,
    celkoveKm,
    celkovaCenaServisu,
    najdiMotorku,
    jazdyMotorky,
    servisMotorky,
    kmDoVymenyOleja,
    pridatMotorku,
    zmazatMotorku,
    pridatJazdu,
    zmazatJazdu,
    pridatServis,
    zmazatServis
  }
})
