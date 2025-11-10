<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { computed } from 'vue'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Component } from 'vue'

interface Props {
  title: string
  value: string | number
  icon?: Component
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  description?: string
  variant?: 'default' | 'warning' | 'success' | 'destructive'
}

const props = withDefaults(defineProps<Props>(), {
  trend: 'neutral',
  variant: 'default'
})

const variantClasses: Record<string, string> = {
  default: 'border-l-primary',
  warning: 'border-l-yellow-500',
  success: 'border-l-green-500',
  destructive: 'border-l-destructive',
}

const borderClass = computed(() => variantClasses[props.variant])
</script>

<template>
  <Card :class="['border-l-4', borderClass]">
    <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle class="text-sm font-medium text-muted-foreground">
        {{ title }}
      </CardTitle>
      <component v-if="icon" :is="icon" class="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div class="text-3xl font-bold">{{ value }}</div>
      <div v-if="trendValue || description" class="flex items-center gap-2 mt-2">
        <Badge v-if="trendValue" :variant="trend === 'up' ? 'default' : trend === 'down' ? 'destructive' : 'secondary'" class="text-xs">
          {{ trendValue }}
        </Badge>
        <p v-if="description" class="text-xs text-muted-foreground">{{ description }}</p>
      </div>
    </CardContent>
  </Card>
</template>
