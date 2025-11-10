<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { mockDocuments } from '@/lib/mocks'
import { PlusIcon, DocumentTextIcon, CalendarIcon, UserIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
  name: '',
  type: '',
  clientName: '',
  file: null as File | null,
  status: 'pending',
})

function handleNewDocument() {
  dialogOpen.value = true
}

function handleSubmit() {
  if (!formData.value.name || !formData.value.clientName) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  toast.success(`Documento ${formData.value.name} anexado com sucesso!`)
  dialogOpen.value = false

  // Reset form
  formData.value = {
    name: '',
    type: '',
    clientName: '',
    file: null,
    status: 'pending',
  }
}

function handleDocumentClick(docName: string) {
  toast.info(`Abrindo ${docName}...`)
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info' {
  switch (status) {
    case 'approved':
      return 'success'
    case 'pending':
      return 'warning'
    case 'expired':
      return 'destructive'
    default:
      return 'secondary'
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'approved':
      return 'Aprovado'
    case 'pending':
      return 'Pendente'
    case 'expired':
      return 'Expirado'
    default:
      return status
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Documentos"
      description="Gerencie documentos dos clientes"
      action-label="Anexar Documento"
      :action-icon="PlusIcon"
      @action="handleNewDocument"
    />

    <!-- Grid de Documentos -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <Card
        v-for="document in mockDocuments"
        :key="document.id"
        class="hover:shadow-lg transition-shadow cursor-pointer"
        @click="handleDocumentClick(document.name)"
      >
        <CardContent class="p-4">
          <!-- Header com ícone -->
          <div class="flex items-start gap-3">
            <div class="bg-muted p-3 rounded-lg border border-border">
              <DocumentTextIcon class="w-6 h-6 text-primary" />
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-sm text-foreground truncate">
                {{ document.name }}
              </h3>
              <p class="text-xs text-muted-foreground mt-1">{{ document.type }}</p>
            </div>
          </div>

          <!-- Informações -->
          <div class="mt-3 space-y-2 text-xs">
            <div class="flex items-center gap-2">
              <UserIcon class="h-3 w-3 text-muted-foreground" />
              <span class="text-muted-foreground">Cliente:</span>
              <span class="font-medium text-foreground">{{ document.clientName }}</span>
            </div>
            <div class="flex items-center gap-2">
              <CalendarIcon class="h-3 w-3 text-muted-foreground" />
              <span class="text-muted-foreground">Upload:</span>
              <span class="text-foreground">
                {{ new Date(document.uploadDate).toLocaleDateString('pt-BR') }}
              </span>
            </div>
          </div>

          <!-- Status -->
          <div class="mt-3 pt-3 border-t border-border">
            <Badge :variant="getStatusVariant(document.status)" class="w-full justify-center">
              {{ getStatusLabel(document.status) }}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Dialog Anexar Documento -->
    <Dialog v-model:open="dialogOpen">
      <DialogContent class="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Anexar Documento</DialogTitle>
          <DialogDescription>
            Preencha as informações do documento. Clique em salvar quando terminar.
          </DialogDescription>
        </DialogHeader>

        <div class="grid gap-4 py-4">
          <div class="grid gap-2">
            <Label for="name">Nome do Documento *</Label>
            <Input
              id="name"
              v-model="formData.name"
              placeholder="RG - João Silva"
            />
          </div>

          <div class="grid gap-2">
            <Label for="type">Tipo de Documento</Label>
            <Select v-model="formData.type">
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="RG">RG</SelectItem>
                <SelectItem value="CPF">CPF</SelectItem>
                <SelectItem value="CNH">CNH</SelectItem>
                <SelectItem value="Comprovante Residência">Comprovante Residência</SelectItem>
                <SelectItem value="Laudo Médico">Laudo Médico</SelectItem>
                <SelectItem value="Outros">Outros</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="grid gap-2">
            <Label for="clientName">Cliente *</Label>
            <Input
              id="clientName"
              v-model="formData.clientName"
              placeholder="João Silva"
            />
          </div>

          <div class="grid gap-2">
            <Label for="file">Arquivo</Label>
            <Input
              id="file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>

          <div class="grid gap-2">
            <Label for="status">Status</Label>
            <Select v-model="formData.status">
              <SelectTrigger>
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="approved">Aprovado</SelectItem>
                <SelectItem value="expired">Expirado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" @click="dialogOpen = false">
            Cancelar
          </Button>
          <Button @click="handleSubmit">
            Salvar Documento
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
