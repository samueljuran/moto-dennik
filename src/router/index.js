// Zoznam podstránok – ktorá adresa zobrazí ktorý súbor z priečinka views.

import { createRouter, createWebHashHistory } from 'vue-router'

import PrehladView from '../views/PrehladView.vue'
import MotorkyView from '../views/MotorkyView.vue'
import MotorkaDetailView from '../views/MotorkaDetailView.vue'
import JazdyView from '../views/JazdyView.vue'
import ServisView from '../views/ServisView.vue'

const routes = [
  { path: '/', name: 'prehlad', component: PrehladView },
  { path: '/motorky', name: 'motorky', component: MotorkyView },
  { path: '/motorky/:id', name: 'motorka-detail', component: MotorkaDetailView }, // :id = id motorky
  { path: '/jazdy', name: 'jazdy', component: JazdyView },
  { path: '/servis', name: 'servis', component: ServisView }
]

// Hash história (adresy s #) – na GitHub Pages funguje aj obnovenie stránky
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
