<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
import AppBottomNav from './AppBottomNav.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <AppHeader />
    <AppSidebar />

    <main class="pt-16 lg:pl-64 pb-16 lg:pb-0">
      <div class="p-4 lg:p-6">
        <RouterView />
      </div>
    </main>

    <AppBottomNav />
  </div>
</template>
