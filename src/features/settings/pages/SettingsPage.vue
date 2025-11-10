<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { BellIcon, MoonIcon, EnvelopeIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useTheme } from '@/composables/useTheme'
import { toast } from 'vue-sonner'

const { isDark, toggleTheme } = useTheme()

const emailNotifications = ref(true)
const pushNotifications = ref(true)

function handleThemeToggle() {
  toggleTheme()
  toast.success(`Tema ${isDark.value ? 'escuro' : 'claro'} ativado`)
}

function handleNotificationToggle(type: string, value: boolean) {
  toast.info(`Notificações ${type} ${value ? 'ativadas' : 'desativadas'}`)
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Configurações"
      description="Gerencie as configurações do sistema"
      :show-action="false"
    />

    <Tabs default-value="users" class="w-full">
      <TabsList class="grid w-full grid-cols-4">
        <TabsTrigger value="users">Usuários</TabsTrigger>
        <TabsTrigger value="teams">Equipes</TabsTrigger>
        <TabsTrigger value="templates">Modelos</TabsTrigger>
        <TabsTrigger value="general">Geral</TabsTrigger>
      </TabsList>

      <TabsContent value="users" class="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Gerenciamento de Usuários</CardTitle>
            <CardDescription>
              Configure permissões e acesso dos usuários ao sistema.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div class="bg-muted p-4 rounded-lg">
              <p class="text-sm text-muted-foreground">Funcionalidade em desenvolvimento...</p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="teams" class="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Equipes</CardTitle>
            <CardDescription>
              Organize usuários em equipes e defina hierarquias.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div class="bg-muted p-4 rounded-lg">
              <p class="text-sm text-muted-foreground">Funcionalidade em desenvolvimento...</p>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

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

      <TabsContent value="general" class="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Configurações Gerais</CardTitle>
            <CardDescription>
              Ajustes gerais do sistema e preferências.
            </CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <!-- Notificações por Email -->
            <div class="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div class="flex items-start gap-3 flex-1">
                <EnvelopeIcon class="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <Label for="email-notifications" class="font-medium cursor-pointer">
                    Notificações por Email
                  </Label>
                  <p class="text-sm text-muted-foreground">
                    Receba alertas importantes por email
                  </p>
                </div>
              </div>
              <Switch
                id="email-notifications"
                v-model:checked="emailNotifications"
                @update:checked="handleNotificationToggle('por email', $event)"
              />
            </div>

            <!-- Notificações Push -->
            <div class="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div class="flex items-start gap-3 flex-1">
                <BellIcon class="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <Label for="push-notifications" class="font-medium cursor-pointer">
                    Notificações Push
                  </Label>
                  <p class="text-sm text-muted-foreground">
                    Receba notificações em tempo real
                  </p>
                </div>
              </div>
              <Switch
                id="push-notifications"
                v-model:checked="pushNotifications"
                @update:checked="handleNotificationToggle('push', $event)"
              />
            </div>

            <!-- Modo Escuro -->
            <div class="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div class="flex items-start gap-3 flex-1">
                <MoonIcon class="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <Label for="dark-mode" class="font-medium cursor-pointer">
                    Modo Escuro
                  </Label>
                  <p class="text-sm text-muted-foreground">
                    Ativar tema escuro na interface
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
  </div>
</template>
