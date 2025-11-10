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
  <div class="min-h-screen bg-background">
    <AppHeader />
    <AppSidebar />

    <main class="pt-16 lg:pl-64 pb-16 lg:pb-0 min-h-screen">
      <div class="container mx-auto p-4 lg:p-6 max-w-[1600px]">
        <RouterView />
      </div>
    </main>

    <AppBottomNav />
  </div>
</template>
