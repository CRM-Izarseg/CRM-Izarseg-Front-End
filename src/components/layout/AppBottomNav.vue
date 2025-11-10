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
  <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
    <div class="flex justify-around items-center h-16">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="flex flex-col items-center justify-center flex-1 h-full text-gray-600 hover:text-primary"
        active-class="text-primary"
      >
        <component :is="item.icon" class="w-6 h-6" />
        <span class="text-xs mt-1">{{ item.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>
