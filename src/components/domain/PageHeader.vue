<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { Button } from '@/components/ui/button'
import type { Component } from 'vue'

interface Props {
  title: string
  description?: string
  actionLabel?: string
  actionIcon?: Component
  showAction?: boolean
}

withDefaults(defineProps<Props>(), {
  showAction: true
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="flex items-center justify-between mb-6 pb-4 border-b border-border">
    <div>
      <h1 class="text-3xl font-bold tracking-tight text-foreground">{{ title }}</h1>
      <p v-if="description" class="text-muted-foreground mt-1">{{ description }}</p>
    </div>

    <Button v-if="showAction && actionLabel" @click="emit('action')" class="gap-2">
      <component v-if="actionIcon" :is="actionIcon" class="h-4 w-4" />
      {{ actionLabel }}
    </Button>
  </div>
</template>
