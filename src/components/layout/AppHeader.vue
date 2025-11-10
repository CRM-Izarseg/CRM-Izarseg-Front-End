<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { MagnifyingGlassIcon, BellIcon, PlusIcon, UserIcon, Cog6ToothIcon, ArrowRightOnRectangleIcon, UsersIcon, DocumentTextIcon, ShieldCheckIcon, CurrencyDollarIcon } from '@heroicons/vue/24/outline'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CommandDialog } from '@/components/ui/command'
import ThemeToggle from '@/components/domain/ThemeToggle.vue'
import { useUserStore } from '@/store/userStore'
import { useUIStore } from '@/store/ui.store'
import { toast } from 'vue-sonner'

const userStore = useUserStore()
const uiStore = useUIStore()

// Notificações mockadas
const notifications = [
  { id: 1, type: 'renewal', title: 'Renovação próxima', message: 'Apólice de João Silva vence em 3 dias', time: '5 min', unread: true },
  { id: 2, type: 'payment', title: 'Boleto vencido', message: 'Cliente Maria Santos - R$ 450,00', time: '1 h', unread: true },
  { id: 3, type: 'message', title: 'Nova mensagem', message: 'Pedro Oliveira respondeu sua proposta', time: '2 h', unread: true },
  { id: 4, type: 'document', title: 'Documento pendente', message: 'RG faltando - Ana Costa', time: '3 h', unread: false },
  { id: 5, type: 'authorization', title: 'Autorização aprovada', message: 'Protocolo #12345 - Carlos Dias', time: 'Ontem', unread: false },
]

const unreadCount = computed(() => notifications.filter(n => n.unread).length)

// Atalho Ctrl+K para busca
onMounted(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault()
      uiStore.toggleCommandPalette()
    }
  }
  document.addEventListener('keydown', handleKeydown)
  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown)
  })
})

// Ações rápidas
const quickActions = [
  { label: 'Novo Cliente', icon: UsersIcon, action: () => handleQuickAction('cliente') },
  { label: 'Nova Proposta', icon: DocumentTextIcon, action: () => handleQuickAction('proposta') },
  { label: 'Solicitar Autorização', icon: ShieldCheckIcon, action: () => handleQuickAction('autorizacao') },
  { label: 'Registrar Comissão', icon: CurrencyDollarIcon, action: () => handleQuickAction('comissao') },
]

function handleQuickAction(type: string) {
  toast.success(`Abrindo formulário de ${type}...`)
  // Aqui vai navegar para a página ou abrir dialog
}

function handleNotificationClick(notif: typeof notifications[0]) {
  toast.info(`Abrindo: ${notif.title}`)
  uiStore.closeNotifications()
}

function handleProfileAction(action: string) {
  if (action === 'logout') {
    toast.success('Até logo!')
  } else {
    toast.info(`Abrindo ${action}...`)
  }
}

function openCommandPalette() {
  uiStore.openCommandPalette()
}
</script>

<template>
  <header class="bg-background border-b border-border h-16 flex items-center px-4 lg:px-6 fixed top-0 left-0 right-0 z-40">
    <div class="flex items-center flex-1 gap-4">
      <!-- Logo -->
      <div class="font-bold text-xl text-primary">Izarseg</div>

      <!-- Search (Desktop) -->
      <button
        @click="openCommandPalette"
        class="hidden md:flex items-center flex-1 max-w-md px-3 py-2 text-sm text-muted-foreground border border-input rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
      >
        <MagnifyingGlassIcon class="mr-2 h-4 w-4" />
        <span>Buscar clientes, apólices...</span>
        <kbd class="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
          <span class="text-xs">⌘</span>K
        </kbd>
      </button>
    </div>

    <div class="flex items-center gap-2">
      <!-- Quick Actions Dropdown -->
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="default" size="sm" class="hidden lg:flex gap-2">
            <PlusIcon class="h-4 w-4" />
            Novo
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-56">
          <DropdownMenuLabel>Ações Rápidas</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem v-for="action in quickActions" :key="action.label" @click="action.action" class="cursor-pointer">
            <component :is="action.icon" class="mr-2 h-4 w-4" />
            {{ action.label }}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <!-- Theme Toggle -->
      <ThemeToggle />

      <!-- Notifications -->
      <DropdownMenu v-model:open="uiStore.notificationsOpen">
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" size="icon" class="relative rounded-full">
            <BellIcon class="h-5 w-5" />
            <Badge v-if="unreadCount > 0" variant="destructive" class="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
              {{ unreadCount }}
            </Badge>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-80">
          <DropdownMenuLabel class="flex items-center justify-between">
            <span>Notificações</span>
            <Badge variant="secondary">{{ unreadCount }} novas</Badge>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <ScrollArea class="h-[300px]">
            <div class="space-y-1">
              <button
                v-for="notif in notifications"
                :key="notif.id"
                @click="handleNotificationClick(notif)"
                class="w-full px-3 py-3 text-left hover:bg-accent rounded-md transition-colors flex gap-3"
              >
                <div class="flex-1 space-y-1">
                  <div class="flex items-start justify-between">
                    <p class="text-sm font-medium leading-none" :class="{ 'text-primary': notif.unread }">
                      {{ notif.title }}
                    </p>
                    <span v-if="notif.unread" class="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-1"></span>
                  </div>
                  <p class="text-sm text-muted-foreground line-clamp-2">{{ notif.message }}</p>
                  <p class="text-xs text-muted-foreground">{{ notif.time }}</p>
                </div>
              </button>
            </div>
          </ScrollArea>
          <DropdownMenuSeparator />
          <div class="p-2">
            <Button variant="ghost" size="sm" class="w-full">Ver todas as notificações</Button>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <!-- User Menu -->
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" size="icon" class="rounded-full">
            <Avatar class="h-9 w-9">
              <AvatarImage :src="userStore.user.avatar" :alt="userStore.user.name" />
              <AvatarFallback>{{ userStore.user.name.split(' ').map(n => n[0]).join('').slice(0, 2) }}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-56">
          <DropdownMenuLabel>
            <div class="flex flex-col space-y-1">
              <p class="text-sm font-medium leading-none">{{ userStore.user.name }}</p>
              <p class="text-xs leading-none text-muted-foreground">{{ userStore.user.email }}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem @click="handleProfileAction('perfil')" class="cursor-pointer">
            <UserIcon class="mr-2 h-4 w-4" />
            Meu Perfil
          </DropdownMenuItem>
          <DropdownMenuItem @click="handleProfileAction('configuracoes')" class="cursor-pointer">
            <Cog6ToothIcon class="mr-2 h-4 w-4" />
            Configurações
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem @click="handleProfileAction('logout')" class="cursor-pointer text-destructive focus:text-destructive">
            <ArrowRightOnRectangleIcon class="mr-2 h-4 w-4" />
            Sair
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>

    <!-- Command Palette -->
    <CommandDialog v-model:open="uiStore.commandPaletteOpen">
      <template #default>
        <div class="p-4 text-sm text-muted-foreground text-center">
          Busca global em desenvolvimento...
        </div>
      </template>
    </CommandDialog>
  </header>
</template>
