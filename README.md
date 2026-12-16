# 🏍️ MotoDenník

Projekt na zápočet z predmetu **Frontendové technológie**.
Webová aplikácia na evidenciu motoriek, jázd a servisu.

**Živá stránka:** https://samueljuran.github.io/moto-dennik/

## Technológie
- Vue.js 3 (Composition API, `<script setup>`)
- Vue Router (podstránky)
- Pinia (state management, dáta sa ukladajú do localStorage)
- HTML 5, CSS 3
- Vite

## Podstránky
| Adresa | Čo robí |
|---|---|
| `/` | Prehľad – štatistiky a motorky, ktorým treba vymeniť olej |
| `/motorky` | Zoznam motoriek, pridanie a zmazanie |
| `/motorky/:id` | Detail motorky s jej jazdami a servisom |
| `/jazdy` | Zoznam jázd, pridanie jazdy (pripočíta km motorke) |
| `/servis` | Servisné záznamy, výmena oleja |

## Znovu použiteľné komponenty
| Komponent | Kde sa používa |
|---|---|
| `HlavneMenu` | hore na každej stránke |
| `StatKarta` | Prehľad, Detail motorky |
| `MotorkaKarta` | Prehľad, Motorky |
| `JazdaRiadok` | Jazdy, Detail motorky |
| `ServisRiadok` | Servis, Detail motorky |
| `VyberMotorky` (v-model) | Jazdy, Servis |
| `PrazdnyStav` | všetky podstránky so zoznamom |

## Štruktúra
```
src/
  main.js            – spustenie aplikácie
  App.vue            – kostra stránky (menu + RouterView)
  router/index.js    – zoznam podstránok
  stores/garaz.js    – Pinia store so všetkými dátami
  components/        – znovu použiteľné komponenty
  views/             – podstránky
  style.css          – spoločné štýly
```

## Spustenie
```
npm install
npm run dev
```

## Nasadenie na GitHub Pages
```
npm run deploy
```
Príkaz zostaví projekt (priečinok `dist`) a nahrá ho do vetvy `gh-pages`.
