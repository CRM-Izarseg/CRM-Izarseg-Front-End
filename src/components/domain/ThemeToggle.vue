<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { computed } from 'vue'
import { SunIcon, MoonIcon, ComputerDesktopIcon } from '@heroicons/vue/24/outline'
import { useTheme } from '@/composables/useTheme'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const { theme, setTheme } = useTheme()

const themeIcon = computed(() => {
  switch (theme.value) {
    case 'light':
      return SunIcon
    case 'dark':
      return MoonIcon
    default:
      return ComputerDesktopIcon
  }
})
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" class="rounded-full">
        <component :is="themeIcon" class="h-5 w-5" />
        <span class="sr-only">Alternar tema</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem @click="setTheme('light')" class="gap-2">
        <SunIcon class="h-4 w-4" />
        <span>Claro</span>
      </DropdownMenuItem>
      <DropdownMenuItem @click="setTheme('dark')" class="gap-2">
        <MoonIcon class="h-4 w-4" />
        <span>Escuro</span>
      </DropdownMenuItem>
      <DropdownMenuItem @click="setTheme('system')" class="gap-2">
        <ComputerDesktopIcon class="h-4 w-4" />
        <span>Sistema</span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
