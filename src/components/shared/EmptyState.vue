<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
interface Props {
  title: string
  description: string
  icon?: any
  actionLabel?: string
  actionHref?: string
}

const props = defineProps<Props>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-12 px-4">
    <component v-if="icon" :is="icon" class="w-16 h-16 text-gray-400 mb-4" />

    <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ title }}</h3>
    <p class="text-sm text-gray-500 text-center mb-6 max-w-sm">{{ description }}</p>

    <a
      v-if="actionLabel && actionHref"
      :href="actionHref"
      class="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90"
    >
      {{ actionLabel }}
    </a>
  </div>
</template>
