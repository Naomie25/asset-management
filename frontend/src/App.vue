<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="sidebar-title">📦 Asset Manager</div>
      <nav>
        <RouterLink to="/materials">🖥️ Matériels</RouterLink>
        <RouterLink to="/entities">👤 Entités</RouterLink>
      </nav>
    </aside>
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>
