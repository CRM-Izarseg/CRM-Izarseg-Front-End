<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { PlusIcon, EyeIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'vue-sonner'

const mockLeads = [
  { id: '1', name: 'Lucas Mendes', email: 'lucas.mendes@email.com', phone: '(11) 99887-7654', origin: 'Website', status: 'Novo' },
  { id: '2', name: 'Carla Freitas', email: 'carla.freitas@email.com', phone: '(21) 98776-6543', origin: 'Indicação', status: 'Em Contato' },
  { id: '3', name: 'Rodrigo Lima', email: 'rodrigo.lima@email.com', phone: '(19) 97665-5432', origin: 'Facebook', status: 'Qualificado' },
  { id: '4', name: 'Mariana Costa', email: 'mariana.costa@email.com', phone: '(11) 96554-4321', origin: 'Instagram', status: 'Novo' },
  { id: '5', name: 'Paulo Santos', email: 'paulo.santos@email.com', phone: '(21) 95443-3210', origin: 'Google Ads', status: 'Perdido' },
]

const dialogOpen = ref(false)

// Form data
const formData = ref({
  name: '',
  email: '',
  phone: '',
  origin: '',
  status: 'Novo',
})

function handleNewLead() {
  dialogOpen.value = true
}

function handleSubmit() {
  if (!formData.value.name || !formData.value.email) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  toast.success(`Lead ${formData.value.name} criado com sucesso!`)
  dialogOpen.value = false

  // Reset form
  formData.value = {
    name: '',
    email: '',
    phone: '',
    origin: '',
    status: 'Novo',
  }
}

function handleLeadAction(leadName: string, action: string) {
  toast.info(`${action}: ${leadName}`)
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' {
  switch (status) {
    case 'Novo':
      return 'default'
    case 'Em Contato':
      return 'secondary'
    case 'Qualificado':
      return 'default'
    case 'Perdido':
      return 'destructive'
    default:
      return 'secondary'
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Leads"
      description="Gerencie seus leads e oportunidades"
      action-label="Novo Lead"
      :action-icon="PlusIcon"
      @action="handleNewLead"
    />

    <!-- Table -->
    <div class="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Telefone</TableHead>
            <TableHead>Origem</TableHead>
            <TableHead>Status</TableHead>
            <TableHead class="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="lead in mockLeads" :key="lead.id">
            <TableCell class="font-medium">{{ lead.name }}</TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <EnvelopeIcon class="h-3 w-3" />
                <span>{{ lead.email }}</span>
              </div>
            </TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <PhoneIcon class="h-3 w-3" />
                <span>{{ lead.phone }}</span>
              </div>
            </TableCell>
            <TableCell class="text-muted-foreground">{{ lead.origin }}</TableCell>
            <TableCell>
              <Badge :variant="getStatusVariant(lead.status)">
                {{ lead.status }}
              </Badge>
            </TableCell>
            <TableCell class="text-right">
              <Button
                variant="ghost"
                size="sm"
                @click="handleLeadAction(lead.name, 'Ver detalhes')"
              >
                <EyeIcon class="h-4 w-4 mr-2" />
                Ver
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <!-- Dialog Novo Lead -->
    <Dialog v-model:open="dialogOpen">
      <DialogContent class="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Novo Lead</DialogTitle>
          <DialogDescription>
            Preencha as informações do novo lead. Clique em salvar quando terminar.
          </DialogDescription>
        </DialogHeader>

        <div class="grid gap-4 py-4">
          <div class="grid gap-2">
            <Label for="name">Nome Completo *</Label>
            <Input
              id="name"
              v-model="formData.name"
              placeholder="Lucas Mendes"
            />
          </div>

          <div class="grid gap-2">
            <Label for="email">E-mail *</Label>
            <Input
              id="email"
              v-model="formData.email"
              type="email"
              placeholder="lucas@example.com"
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
              <Label for="origin">Origem</Label>
              <Input
                id="origin"
                v-model="formData.origin"
                placeholder="Website"
              />
            </div>
          </div>

          <div class="grid gap-2">
            <Label for="status">Status</Label>
            <Select v-model="formData.status">
              <SelectTrigger>
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Novo">Novo</SelectItem>
                <SelectItem value="Em Contato">Em Contato</SelectItem>
                <SelectItem value="Qualificado">Qualificado</SelectItem>
                <SelectItem value="Perdido">Perdido</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" @click="dialogOpen = false">
            Cancelar
          </Button>
          <Button @click="handleSubmit">
            Salvar Lead
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
