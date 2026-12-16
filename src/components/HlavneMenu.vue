<!-- Horné menu – zobrazuje sa na každej stránke (vložené v App.vue).
     RouterLink prepne podstránku bez obnovenia celej stránky. -->
<template>
  <header class="menu">
    <span class="logo">🏍️ MotoDenník</span>
    <nav>
      <RouterLink to="/">Prehľad</RouterLink>
      <RouterLink to="/motorky">Motorky</RouterLink>
      <RouterLink to="/jazdy">Jazdy</RouterLink>
      <RouterLink to="/servis">Servis</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.menu {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 15px 30px;
  background: #1f2937;
}

.logo {
  font-size: 22px;
  font-weight: bold;
  color: #f97316;
}

nav a {
  margin-left: 20px;
  color: white;
  text-decoration: none;
}

/* Túto triedu pridá router odkazu na práve otvorenú stránku */
nav a.router-link-exact-active {
  color: #f97316;
  font-weight: bold;
}
</style>
