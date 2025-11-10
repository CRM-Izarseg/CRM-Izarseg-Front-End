<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { mockClients } from '@/lib/mocks'
import { PlusIcon, MagnifyingGlassIcon, EyeIcon, EnvelopeIcon, PhoneIcon, EllipsisVerticalIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { toast } from 'vue-sonner'

const searchQuery = ref('')
const dialogOpen = ref(false)

// Form data
const formData = ref({
  name: '',
  email: '',
  phone: '',
  cpf: '',
})

function handleNewClient() {
  dialogOpen.value = true
}

function handleSubmit() {
  if (!formData.value.name || !formData.value.email) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  toast.success(`Cliente ${formData.value.name} criado com sucesso!`)
  dialogOpen.value = false

  // Reset form
  formData.value = {
    name: '',
    email: '',
    phone: '',
    cpf: '',
  }
}

function handleClientAction(clientName: string, action: string) {
  toast.info(`${action}: ${clientName}`)
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Clientes"
      description="Gerencie sua base de clientes"
      action-label="Novo Cliente"
      :action-icon="PlusIcon"
      @action="handleNewClient"
    />

    <!-- Search -->
    <div class="flex items-center gap-3">
      <div class="relative flex-1">
        <MagnifyingGlassIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar por nome, CPF, email..."
          class="pl-9"
        />
      </div>
      <Button variant="outline">
        Filtros
      </Button>
    </div>

    <!-- Table -->
    <div class="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Cliente</TableHead>
            <TableHead>Contato</TableHead>
            <TableHead>CPF</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead>Status</TableHead>
            <TableHead class="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="client in mockClients" :key="client.id">
            <TableCell>
              <div class="flex items-center gap-3">
                <Avatar class="h-10 w-10">
                  <AvatarImage :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(client.name)}&background=4D40D8&color=fff`" :alt="client.name" />
                  <AvatarFallback>{{ getInitials(client.name) }}</AvatarFallback>
                </Avatar>
                <div>
                  <p class="font-medium text-foreground">{{ client.name }}</p>
                  <p class="text-sm text-muted-foreground">Cliente</p>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div class="space-y-1">
                <div class="flex items-center gap-2 text-sm">
                  <EnvelopeIcon class="h-3 w-3 text-muted-foreground" />
                  <span>{{ client.email }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <PhoneIcon class="h-3 w-3 text-muted-foreground" />
                  <span>{{ client.phone }}</span>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <span class="text-sm font-mono">{{ client.cpf }}</span>
            </TableCell>
            <TableCell>
              <div class="flex gap-1 flex-wrap">
                <Badge v-for="tag in client.tags" :key="tag" variant="secondary">
                  {{ tag }}
                </Badge>
              </div>
            </TableCell>
            <TableCell>
              <Badge :variant="client.status === 'active' ? 'default' : 'secondary'">
                {{ client.status === 'active' ? 'Ativo' : 'Inativo' }}
              </Badge>
            </TableCell>
            <TableCell class="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger as-child>
                  <Button variant="ghost" size="icon">
                    <EllipsisVerticalIcon class="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Ações</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem @click="handleClientAction(client.name, 'Ver perfil')">
                    <EyeIcon class="mr-2 h-4 w-4" />
                    Ver Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem @click="handleClientAction(client.name, 'Enviar email')">
                    <EnvelopeIcon class="mr-2 h-4 w-4" />
                    Enviar E-mail
                  </DropdownMenuItem>
                  <DropdownMenuItem @click="handleClientAction(client.name, 'Ligar')">
                    <PhoneIcon class="mr-2 h-4 w-4" />
                    Ligar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <!-- Dialog Novo Cliente -->
    <Dialog v-model:open="dialogOpen">
      <DialogContent class="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Novo Cliente</DialogTitle>
          <DialogDescription>
            Preencha as informações do novo cliente. Clique em salvar quando terminar.
          </DialogDescription>
        </DialogHeader>

        <div class="grid gap-4 py-4">
          <div class="grid gap-2">
            <Label for="name">Nome Completo *</Label>
            <Input
              id="name"
              v-model="formData.name"
              placeholder="João Silva"
            />
          </div>

          <div class="grid gap-2">
            <Label for="email">E-mail *</Label>
            <Input
              id="email"
              v-model="formData.email"
              type="email"
              placeholder="joao@example.com"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="grid gap-2">
              <Label for="phone">Telefone</Label>
              <Input
                id="phone"
                v-model="formData.phone"
                placeholder="(11) 99999-9999"
              />
            </div>

            <div class="grid gap-2">
              <Label for="cpf">CPF</Label>
              <Input
                id="cpf"
                v-model="formData.cpf"
                placeholder="000.000.000-00"
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" @click="dialogOpen = false">
            Cancelar
          </Button>
          <Button @click="handleSubmit">
            Salvar Cliente
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
