<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { onMounted } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import { Toaster } from '@/components/ui/sonner'
import { useTheme } from '@/composables/useTheme'

// Inicializa o tema
const { theme } = useTheme()

onMounted(() => {
  // Tema já é inicializado automaticamente pelo composable
})
</script>

<template>
  <div>
    <AppLayout />
    <Toaster position="top-right" :theme="theme" richColors />
  </div>
</template>
