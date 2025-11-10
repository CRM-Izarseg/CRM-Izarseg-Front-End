<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  HomeIcon,
  UsersIcon,
  ArrowPathIcon,
  ChatBubbleLeftRightIcon,
  EllipsisHorizontalIcon,
} from '@heroicons/vue/24/outline'

const navItems = [
  { path: '/dashboard', label: 'Início', icon: HomeIcon },
  { path: '/clientes', label: 'Clientes', icon: UsersIcon },
  { path: '/renovacoes', label: 'Renovações', icon: ArrowPathIcon },
  { path: '/conversas', label: 'Conversas', icon: ChatBubbleLeftRightIcon },
  { path: '/configuracoes', label: 'Mais', icon: EllipsisHorizontalIcon },
]
</script>

<template>
  <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 shadow-lg">
    <div class="flex justify-around items-center h-16">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="flex flex-col items-center justify-center flex-1 h-full text-muted-foreground hover:text-primary transition-colors"
        active-class="text-primary font-semibold"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span class="text-xs mt-1">{{ item.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>
