<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { mockAuthorizations } from '@/lib/mocks'
import { PlusIcon, EyeIcon, ClipboardDocumentListIcon, CalendarIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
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

const dialogOpen = ref(false)

// Form data
const formData = ref({
  clientName: '',
  protocol: '',
  type: 'authorization',
  insurer: '',
  description: '',
  status: 'sent',
  date: '',
})

function handleNewAuthorization() {
  dialogOpen.value = true
}

function handleSubmit() {
  if (!formData.value.clientName || !formData.value.insurer || !formData.value.type) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  toast.success(`Autorização ${formData.value.protocol || 'nova'} criada com sucesso!`)
  dialogOpen.value = false

  // Reset form
  formData.value = {
    clientName: '',
    protocol: '',
    type: 'authorization',
    insurer: '',
    description: '',
    status: 'sent',
    date: '',
  }
}

function handleAuthAction(clientName: string, action: string) {
  toast.info(`${action}: ${clientName}`)
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info' {
  switch (status) {
    case 'approved':
      return 'success'
    case 'analyzing':
      return 'warning'
    case 'sent':
      return 'info'
    case 'denied':
      return 'destructive'
    default:
      return 'secondary'
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'approved':
      return 'Aprovado'
    case 'analyzing':
      return 'Em Análise'
    case 'sent':
      return 'Enviado'
    case 'denied':
      return 'Negado'
    default:
      return status
  }
}

function getTypeLabel(type: string): string {
  return type === 'authorization' ? 'Autorização' : 'Reembolso'
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Autorizações"
      description="Acompanhe autorizações e reembolsos"
      action-label="Nova Autorização"
      :action-icon="PlusIcon"
      @action="handleNewAuthorization"
    />

    <!-- Table -->
    <div class="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Cliente</TableHead>
            <TableHead>Protocolo</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead>Seguradora</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Data</TableHead>
            <TableHead class="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="auth in mockAuthorizations" :key="auth.id">
            <TableCell class="font-medium">{{ auth.clientName }}</TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <ClipboardDocumentListIcon class="h-3 w-3" />
                <span class="font-mono">{{ auth.protocol }}</span>
              </div>
            </TableCell>
            <TableCell class="text-muted-foreground">
              {{ getTypeLabel(auth.type) }}
            </TableCell>
            <TableCell class="text-muted-foreground">{{ auth.insurer }}</TableCell>
            <TableCell>
              <Badge :variant="getStatusVariant(auth.status)">
                {{ getStatusLabel(auth.status) }}
              </Badge>
            </TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarIcon class="h-3 w-3" />
                <span>{{ new Date(auth.date).toLocaleDateString('pt-BR') }}</span>
              </div>
            </TableCell>
            <TableCell class="text-right">
              <Button
                variant="ghost"
                size="sm"
                @click="handleAuthAction(auth.clientName, 'Ver detalhes')"
              >
                <EyeIcon class="h-4 w-4 mr-2" />
                Ver
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <!-- Dialog Nova Autorização -->
    <Dialog v-model:open="dialogOpen">
      <DialogContent class="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Nova Autorização</DialogTitle>
          <DialogDescription>
            Preencha as informações da nova autorização. Clique em salvar quando terminar.
          </DialogDescription>
        </DialogHeader>

        <div class="grid gap-4 py-4">
          <div class="grid gap-2">
            <Label for="clientName">Nome do Cliente *</Label>
            <Input
              id="clientName"
              v-model="formData.clientName"
              placeholder="João Silva"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="grid gap-2">
              <Label for="protocol">Protocolo</Label>
              <Input
                id="protocol"
                v-model="formData.protocol"
                placeholder="AUTO-2024-001"
              />
            </div>

            <div class="grid gap-2">
              <Label for="type">Tipo *</Label>
              <Select v-model="formData.type">
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="authorization">Autorização</SelectItem>
                  <SelectItem value="reimbursement">Reembolso</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="grid gap-2">
              <Label for="insurer">Seguradora *</Label>
              <Input
                id="insurer"
                v-model="formData.insurer"
                placeholder="Porto Seguro"
              />
            </div>

            <div class="grid gap-2">
              <Label for="date">Data</Label>
              <Input
                id="date"
                v-model="formData.date"
                type="date"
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
                <SelectItem value="sent">Enviado</SelectItem>
                <SelectItem value="analyzing">Em Análise</SelectItem>
                <SelectItem value="approved">Aprovado</SelectItem>
                <SelectItem value="denied">Negado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="grid gap-2">
            <Label for="description">Descrição</Label>
            <Textarea
              id="description"
              v-model="formData.description"
              placeholder="Detalhes da autorização..."
              rows="3"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" @click="dialogOpen = false">
            Cancelar
          </Button>
          <Button @click="handleSubmit">
            Salvar Autorização
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
