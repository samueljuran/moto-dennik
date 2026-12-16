// Spúšťa aplikáciu: vytvorí Vue aplikáciu, pripojí k nej Piniu (dáta)
// a router (podstránky) a vloží ju do <div id="app"> v index.html.

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
