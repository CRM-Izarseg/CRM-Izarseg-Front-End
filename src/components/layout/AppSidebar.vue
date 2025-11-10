<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Squares2X2Icon,
  FlagIcon,
  UsersIcon,
  DocumentTextIcon,
  ArrowPathIcon,
  ClipboardDocumentListIcon,
  ChatBubbleLeftRightIcon,
  FolderOpenIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  Cog6ToothIcon,
} from '@heroicons/vue/24/outline'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Bars3Icon } from '@heroicons/vue/24/outline'
import { useUIStore } from '@/store/ui.store'

const uiStore = useUIStore()

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Squares2X2Icon },
  { path: '/leads', label: 'Leads', icon: FlagIcon, badge: 12 },
  { path: '/clientes', label: 'Clientes', icon: UsersIcon },
  { path: '/apolices', label: 'Apólices', icon: DocumentTextIcon },
  { path: '/renovacoes', label: 'Renovações', icon: ArrowPathIcon, badge: 8, variant: 'destructive' as const },
  { path: '/propostas', label: 'Propostas', icon: ClipboardDocumentListIcon, badge: 5 },
  { path: '/conversas', label: 'Conversas', icon: ChatBubbleLeftRightIcon, badge: 3 },
  { path: '/documentos', label: 'Documentos', icon: FolderOpenIcon },
  { path: '/autorizacoes', label: 'Autorizações', icon: ShieldCheckIcon },
  { path: '/financeiro', label: 'Financeiro', icon: CurrencyDollarIcon },
  { path: '/relatorios', label: 'Relatórios', icon: ChartBarIcon },
]

const settingsItem = { path: '/configuracoes', label: 'Configurações', icon: Cog6ToothIcon }

function handleMobileLinkClick() {
  uiStore.closeSidebar()
}
</script>

<template>
  <!-- Mobile Menu Button (visible only on mobile) -->
  <Button
    variant="ghost"
    size="icon"
    class="lg:hidden fixed top-4 left-4 z-50"
    @click="uiStore.toggleSidebar"
  >
    <Bars3Icon class="h-5 w-5" />
  </Button>

  <!-- Mobile Sidebar (Sheet) -->
  <Sheet v-model:open="uiStore.sidebarOpen">
    <SheetContent side="left" class="w-64 p-0">
      <SheetHeader class="px-4 py-6 border-b border-border">
        <SheetTitle class="text-primary font-bold text-xl">Izarseg</SheetTitle>
      </SheetHeader>
      <ScrollArea class="h-[calc(100vh-5rem)]">
        <nav class="px-3 py-4 space-y-1">
          <RouterLink
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            @click="handleMobileLinkClick"
            class="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors group"
            active-class="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
          >
            <div class="flex items-center gap-3">
              <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
              <span class="text-sm font-medium">{{ item.label }}</span>
            </div>
            <Badge
              v-if="item.badge"
              :variant="item.variant || 'secondary'"
              class="ml-auto h-5 w-auto min-w-[20px] px-1.5 text-xs"
            >
              {{ item.badge }}
            </Badge>
          </RouterLink>
        </nav>

        <Separator class="my-2" />

        <nav class="px-3 pb-4">
          <RouterLink
            :to="settingsItem.path"
            @click="handleMobileLinkClick"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            active-class="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
          >
            <component :is="settingsItem.icon" class="w-5 h-5" />
            <span class="text-sm font-medium">{{ settingsItem.label }}</span>
          </RouterLink>
        </nav>
      </ScrollArea>
    </SheetContent>
  </Sheet>

  <!-- Desktop Sidebar -->
  <aside class="hidden lg:flex flex-col w-64 bg-card border-r border-border fixed left-0 top-16 bottom-0">
    <ScrollArea class="flex-1">
      <nav class="px-3 py-4 space-y-1">
        <RouterLink
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors group"
          active-class="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
        >
          <div class="flex items-center gap-3">
            <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
            <span class="text-sm font-medium">{{ item.label }}</span>
          </div>
          <Badge
            v-if="item.badge"
            :variant="item.variant || 'secondary'"
            class="ml-auto h-5 w-auto min-w-[20px] px-1.5 text-xs"
          >
            {{ item.badge }}
          </Badge>
        </RouterLink>
      </nav>

      <Separator class="my-2" />

      <nav class="px-3 pb-4">
        <RouterLink
          :to="settingsItem.path"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          active-class="bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
        >
          <component :is="settingsItem.icon" class="w-5 h-5" />
          <span class="text-sm font-medium">{{ settingsItem.label }}</span>
        </RouterLink>
      </nav>
    </ScrollArea>
  </aside>
</template>
