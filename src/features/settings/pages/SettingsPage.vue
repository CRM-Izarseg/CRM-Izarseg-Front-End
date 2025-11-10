<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { BellIcon, MoonIcon, EnvelopeIcon, PlusIcon, UserIcon, UserGroupIcon, ClockIcon, ShieldCheckIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { useTheme } from '@/composables/useTheme'
import { toast } from 'vue-sonner'

const { isDark, toggleTheme } = useTheme()

// Configurações gerais
const emailNotifications = ref(true)
const pushNotifications = ref(true)
const autoSaveEnabled = ref(true)
const twoFactorAuth = ref(false)
const showDisableDialog = ref(false)
const pendingToggle = ref<{ type: string; value: boolean } | null>(null)

// Drawer states
const showUserDrawer = ref(false)
const showTeamDrawer = ref(false)

// Form states
const newUser = ref({
  name: '',
  email: '',
  role: '',
})

const newTeam = ref({
  name: '',
  description: '',
})

function handleThemeToggle() {
  toggleTheme()
  toast.success(`Tema ${isDark.value ? 'escuro' : 'claro'} ativado`, {
    description: 'A interface foi atualizada'
  })
}

function requestNotificationToggle(type: string, value: boolean) {
  if (!value) {
    // Desativando - pedir confirmação
    pendingToggle.value = { type, value }
    showDisableDialog.value = true
  } else {
    // Ativando - sem confirmação
    confirmNotificationToggle()
  }
}

function confirmNotificationToggle() {
  if (pendingToggle.value) {
    const { type, value } = pendingToggle.value

    if (type === 'email') {
      emailNotifications.value = value
      toast.success(`Notificações por email ${value ? 'ativadas' : 'desativadas'}`)
    } else if (type === 'push') {
      pushNotifications.value = value
      toast.success(`Notificações push ${value ? 'ativadas' : 'desativadas'}`)
    }

    pendingToggle.value = null
    showDisableDialog.value = false
  }
}

function cancelNotificationToggle() {
  pendingToggle.value = null
  showDisableDialog.value = false
}

function handleAddUser() {
  if (!newUser.value.name || !newUser.value.email) {
    toast.error('Preencha todos os campos obrigatórios')
    return
  }

  toast.success('Usuário adicionado com sucesso!', {
    description: `${newUser.value.name} foi adicionado ao sistema`
  })

  // Reset form
  newUser.value = { name: '', email: '', role: '' }
  showUserDrawer.value = false
}

function handleAddTeam() {
  if (!newTeam.value.name) {
    toast.error('Preencha o nome da equipe')
    return
  }

  toast.success('Equipe criada com sucesso!', {
    description: `Equipe "${newTeam.value.name}" foi criada`
  })

  // Reset form
  newTeam.value = { name: '', description: '' }
  showTeamDrawer.value = false
}
</script>

<template>
  <TooltipProvider>
    <div class="space-y-6">
      <PageHeader
        title="Configurações"
        description="Gerencie as configurações do sistema"
        :show-action="false"
      />

      <Tabs default-value="users" class="w-full">
        <TabsList class="grid w-full grid-cols-4">
          <TabsTrigger value="users" class="flex items-center justify-center gap-2">
            <UserIcon class="w-4 h-4" />
            <span>Usuários</span>
          </TabsTrigger>
          <TabsTrigger value="teams" class="flex items-center justify-center gap-2">
            <UserGroupIcon class="w-4 h-4" />
            <span>Equipes</span>
          </TabsTrigger>
          <TabsTrigger value="templates" class="flex items-center justify-center gap-2">
            <span>Modelos</span>
          </TabsTrigger>
          <TabsTrigger value="general" class="flex items-center justify-center gap-2">
            <span>Geral</span>
          </TabsTrigger>
        </TabsList>

        <!-- Aba Usuários -->
        <TabsContent value="users" class="space-y-4">
          <Card>
            <CardHeader>
              <div class="flex items-center justify-between">
                <div>
                  <CardTitle>Gerenciamento de Usuários</CardTitle>
                  <CardDescription>
                    Configure permissões e acesso dos usuários ao sistema.
                  </CardDescription>
                </div>

                <Drawer v-model:open="showUserDrawer">
                  <DrawerTrigger as-child>
                    <Button>
                      <PlusIcon class="w-4 h-4 mr-2" />
                      Adicionar Usuário
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Novo Usuário</DrawerTitle>
                      <DrawerDescription>
                        Preencha os dados do novo usuário do sistema
                      </DrawerDescription>
                    </DrawerHeader>

                    <div class="p-4 space-y-4">
                      <div class="space-y-2">
                        <Label for="user-name">Nome Completo *</Label>
                        <Input
                          id="user-name"
                          v-model="newUser.name"
                          placeholder="João Silva"
                        />
                      </div>

                      <div class="space-y-2">
                        <Label for="user-email">Email *</Label>
                        <Input
                          id="user-email"
                          v-model="newUser.email"
                          type="email"
                          placeholder="joao@empresa.com"
                        />
                      </div>

                      <div class="space-y-2">
                        <Label for="user-role">Cargo</Label>
                        <Input
                          id="user-role"
                          v-model="newUser.role"
                          placeholder="Corretor"
                        />
                      </div>
                    </div>

                    <DrawerFooter>
                      <Button @click="handleAddUser">Adicionar Usuário</Button>
                      <DrawerClose as-child>
                        <Button variant="outline">Cancelar</Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </div>
            </CardHeader>
            <CardContent>
              <div class="bg-muted p-8 rounded-lg text-center">
                <UserIcon class="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p class="text-sm text-muted-foreground mb-4">
                  Nenhum usuário cadastrado ainda
                </p>
                <Button variant="outline" @click="showUserDrawer = true">
                  <PlusIcon class="w-4 h-4 mr-2" />
                  Adicionar Primeiro Usuário
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <!-- Aba Equipes -->
        <TabsContent value="teams" class="space-y-4">
          <Card>
            <CardHeader>
              <div class="flex items-center justify-between">
                <div>
                  <CardTitle>Equipes</CardTitle>
                  <CardDescription>
                    Organize usuários em equipes e defina hierarquias.
                  </CardDescription>
                </div>

                <Drawer v-model:open="showTeamDrawer">
                  <DrawerTrigger as-child>
                    <Button>
                      <PlusIcon class="w-4 h-4 mr-2" />
                      Criar Equipe
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Nova Equipe</DrawerTitle>
                      <DrawerDescription>
                        Configure uma nova equipe de trabalho
                      </DrawerDescription>
                    </DrawerHeader>

                    <div class="p-4 space-y-4">
                      <div class="space-y-2">
                        <Label for="team-name">Nome da Equipe *</Label>
                        <Input
                          id="team-name"
                          v-model="newTeam.name"
                          placeholder="Equipe de Vendas"
                        />
                      </div>

                      <div class="space-y-2">
                        <Label for="team-description">Descrição</Label>
                        <Input
                          id="team-description"
                          v-model="newTeam.description"
                          placeholder="Equipe responsável por..."
                        />
                      </div>
                    </div>

                    <DrawerFooter>
                      <Button @click="handleAddTeam">Criar Equipe</Button>
                      <DrawerClose as-child>
                        <Button variant="outline">Cancelar</Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </div>
            </CardHeader>
            <CardContent>
              <div class="bg-muted p-8 rounded-lg text-center">
                <UserGroupIcon class="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                <p class="text-sm text-muted-foreground mb-4">
                  Nenhuma equipe criada ainda
                </p>
                <Button variant="outline" @click="showTeamDrawer = true">
                  <PlusIcon class="w-4 h-4 mr-2" />
                  Criar Primeira Equipe
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <!-- Aba Modelos -->
        <TabsContent value="templates" class="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Modelos de Mensagem</CardTitle>
              <CardDescription>
                Crie e edite templates para comunicação com clientes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div class="bg-muted p-4 rounded-lg">
                <p class="text-sm text-muted-foreground">Funcionalidade em desenvolvimento...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <!-- Aba Geral -->
        <TabsContent value="general" class="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configurações Gerais</CardTitle>
              <CardDescription>
                Ajustes gerais do sistema e preferências.
              </CardDescription>
            </CardHeader>
            <CardContent class="space-y-3">
              <!-- Notificações por Email -->
              <div class="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div class="flex items-center gap-3 flex-1">
                  <EnvelopeIcon class="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div class="flex-1 min-w-0">
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <Label for="email-notifications" class="font-medium cursor-help text-sm">
                          Alertas por Email
                        </Label>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Receba emails sobre leads, renovações e vencimentos</p>
                      </TooltipContent>
                    </Tooltip>
                    <p class="text-xs text-muted-foreground">
                      Notificações de negócios importantes
                    </p>
                  </div>
                </div>
                <Switch
                  id="email-notifications"
                  :checked="emailNotifications"
                  @update:checked="requestNotificationToggle('email', $event)"
                />
              </div>

              <!-- Notificações Push -->
              <div class="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div class="flex items-center gap-3 flex-1">
                  <BellIcon class="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div class="flex-1 min-w-0">
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <Label for="push-notifications" class="font-medium cursor-help text-sm">
                          Notificações em Tempo Real
                        </Label>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Alertas instantâneos no navegador sobre novas conversas e atualizações</p>
                      </TooltipContent>
                    </Tooltip>
                    <p class="text-xs text-muted-foreground">
                      Avisos instantâneos no navegador
                    </p>
                  </div>
                </div>
                <Switch
                  id="push-notifications"
                  :checked="pushNotifications"
                  @update:checked="requestNotificationToggle('push', $event)"
                />
              </div>

              <!-- Auto-save -->
              <div class="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div class="flex items-center gap-3 flex-1">
                  <ClockIcon class="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div class="flex-1 min-w-0">
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <Label for="auto-save" class="font-medium cursor-help text-sm">
                          Salvamento Automático
                        </Label>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Salve automaticamente rascunhos de propostas e anotações</p>
                      </TooltipContent>
                    </Tooltip>
                    <p class="text-xs text-muted-foreground">
                      Evite perder trabalho não salvo
                    </p>
                  </div>
                </div>
                <Switch
                  id="auto-save"
                  :checked="autoSaveEnabled"
                  @update:checked="autoSaveEnabled = $event; toast.success('Salvamento automático ' + ($event ? 'ativado' : 'desativado'))"
                />
              </div>

              <!-- Autenticação em 2 fatores -->
              <div class="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div class="flex items-center gap-3 flex-1">
                  <ShieldCheckIcon class="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div class="flex-1 min-w-0">
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <Label for="two-factor" class="font-medium cursor-help text-sm">
                          Autenticação em 2 Fatores
                        </Label>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Adicione uma camada extra de segurança ao login</p>
                      </TooltipContent>
                    </Tooltip>
                    <p class="text-xs text-muted-foreground">
                      Proteção adicional de conta
                    </p>
                  </div>
                </div>
                <Switch
                  id="two-factor"
                  :checked="twoFactorAuth"
                  @update:checked="twoFactorAuth = $event; toast.success('Autenticação 2FA ' + ($event ? 'ativada' : 'desativada'))"
                />
              </div>

              <!-- Modo Escuro -->
              <div class="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div class="flex items-center gap-3 flex-1">
                  <MoonIcon class="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <div class="flex-1 min-w-0">
                    <Tooltip>
                      <TooltipTrigger as-child>
                        <Label for="dark-mode" class="font-medium cursor-help text-sm">
                          Modo Escuro
                        </Label>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Reduza a fadiga ocular com tema escuro</p>
                      </TooltipContent>
                    </Tooltip>
                    <p class="text-xs text-muted-foreground">
                      Interface com menos brilho
                    </p>
                  </div>
                </div>
                <Switch
                  id="dark-mode"
                  :checked="isDark"
                  @update:checked="handleThemeToggle"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <!-- Alert Dialog de Confirmação -->
      <AlertDialog v-model:open="showDisableDialog">
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Desativar notificações?</AlertDialogTitle>
            <AlertDialogDescription>
              Você pode perder atualizações importantes sobre seus clientes e processos.
              Tem certeza que deseja desativar as notificações?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel @click="cancelNotificationToggle">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction @click="confirmNotificationToggle">
              Desativar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  </TooltipProvider>
</template>
