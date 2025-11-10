<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ChartBarIcon,
  UserPlusIcon,
  UsersIcon,
  DocumentTextIcon,
  ArrowPathIcon,
  DocumentDuplicateIcon,
  ChatBubbleLeftRightIcon,
  FolderIcon,
  ShieldCheckIcon,
  BanknotesIcon,
  ChartPieIcon,
  Cog6ToothIcon,
} from '@heroicons/vue/24/outline'

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: ChartBarIcon },
  { path: '/leads', label: 'Leads', icon: UserPlusIcon },
  { path: '/clientes', label: 'Clientes', icon: UsersIcon },
  { path: '/apolices', label: 'Apólices', icon: DocumentTextIcon },
  { path: '/renovacoes', label: 'Renovações', icon: ArrowPathIcon },
  { path: '/propostas', label: 'Propostas', icon: DocumentDuplicateIcon },
  { path: '/conversas', label: 'Conversas', icon: ChatBubbleLeftRightIcon },
  { path: '/documentos', label: 'Documentos', icon: FolderIcon },
  { path: '/autorizacoes', label: 'Autorizações', icon: ShieldCheckIcon },
  { path: '/financeiro', label: 'Financeiro', icon: BanknotesIcon },
  { path: '/relatorios', label: 'Relatórios', icon: ChartPieIcon },
  { path: '/configuracoes', label: 'Configurações', icon: Cog6ToothIcon },
]
</script>

<template>
  <aside class="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto">
    <nav class="flex-1 px-3 py-4 space-y-1">
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
        active-class="bg-primary text-white hover:bg-primary"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span class="text-sm font-medium">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
