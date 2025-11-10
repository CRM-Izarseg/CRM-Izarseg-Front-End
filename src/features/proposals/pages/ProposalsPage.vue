<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { mockProposals } from '@/lib/mocks'
import { PlusIcon, EyeIcon, PencilIcon, CurrencyDollarIcon, CalendarIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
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
  product: '',
  insurer: '',
  value: '',
  description: '',
  status: 'draft',
})

function handleNewProposal() {
  dialogOpen.value = true
}

function handleSubmit() {
  if (!formData.value.clientName || !formData.value.product || !formData.value.insurer) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  toast.success(`Proposta para ${formData.value.clientName} criada com sucesso!`)
  dialogOpen.value = false

  // Reset form
  formData.value = {
    clientName: '',
    product: '',
    insurer: '',
    value: '',
    description: '',
    status: 'draft',
  }
}

function handleProposalAction(clientName: string, action: string) {
  toast.info(`${action}: ${clientName}`)
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info' {
  switch (status) {
    case 'approved':
      return 'success'
    case 'sent':
      return 'info'
    case 'draft':
      return 'secondary'
    case 'rejected':
      return 'destructive'
    default:
      return 'secondary'
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'draft':
      return 'Rascunho'
    case 'sent':
      return 'Enviado'
    case 'approved':
      return 'Aprovado'
    case 'rejected':
      return 'Rejeitado'
    default:
      return status
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Propostas"
      description="Gerencie suas propostas comerciais"
      action-label="Nova Proposta"
      :action-icon="PlusIcon"
      @action="handleNewProposal"
    />

    <!-- Grid de Propostas -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card
        v-for="proposal in mockProposals"
        :key="proposal.id"
        class="hover:shadow-lg transition-shadow"
      >
        <CardContent class="p-5">
          <!-- Header com status -->
          <div class="flex items-start justify-between mb-3">
            <div class="flex-1">
              <h3 class="font-semibold text-foreground">{{ proposal.clientName }}</h3>
              <p class="text-sm text-muted-foreground mt-1">{{ proposal.product }}</p>
            </div>
            <Badge :variant="getStatusVariant(proposal.status)">
              {{ getStatusLabel(proposal.status) }}
            </Badge>
          </div>

          <!-- Informações -->
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-muted-foreground">Seguradora:</span>
              <span class="font-medium text-foreground">{{ proposal.insurer }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-muted-foreground">Valor:</span>
              <div class="flex items-center gap-1">
                <CurrencyDollarIcon class="h-4 w-4 text-primary" />
                <span class="font-semibold text-primary">
                  {{ proposal.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
                </span>
              </div>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-muted-foreground">Criado em:</span>
              <div class="flex items-center gap-1">
                <CalendarIcon class="h-4 w-4 text-muted-foreground" />
                <span class="text-foreground">
                  {{ new Date(proposal.createdAt).toLocaleDateString('pt-BR') }}
                </span>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="mt-4 pt-4 border-t border-border flex gap-2">
            <Button
              variant="outline"
              size="sm"
              class="flex-1"
              @click="handleProposalAction(proposal.clientName, 'Ver detalhes')"
            >
              <EyeIcon class="h-4 w-4 mr-2" />
              Ver Detalhes
            </Button>
            <Button
              size="sm"
              class="flex-1"
              @click="handleProposalAction(proposal.clientName, 'Editar')"
            >
              <PencilIcon class="h-4 w-4 mr-2" />
              Editar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Dialog Nova Proposta -->
    <Dialog v-model:open="dialogOpen">
      <DialogContent class="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Nova Proposta</DialogTitle>
          <DialogDescription>
            Preencha as informações da nova proposta. Clique em salvar quando terminar.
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
              <Label for="product">Produto *</Label>
              <Input
                id="product"
                v-model="formData.product"
                placeholder="Seguro Auto"
              />
            </div>

            <div class="grid gap-2">
              <Label for="insurer">Seguradora *</Label>
              <Input
                id="insurer"
                v-model="formData.insurer"
                placeholder="Porto Seguro"
              />
            </div>
          </div>

          <div class="grid gap-2">
            <Label for="value">Valor Estimado</Label>
            <Input
              id="value"
              v-model="formData.value"
              placeholder="R$ 1.200,00"
            />
          </div>

          <div class="grid gap-2">
            <Label for="description">Descrição</Label>
            <Textarea
              id="description"
              v-model="formData.description"
              placeholder="Detalhes da proposta..."
              rows="3"
            />
          </div>

          <div class="grid gap-2">
            <Label for="status">Status</Label>
            <Select v-model="formData.status">
              <SelectTrigger>
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Rascunho</SelectItem>
                <SelectItem value="sent">Enviado</SelectItem>
                <SelectItem value="approved">Aprovado</SelectItem>
                <SelectItem value="rejected">Rejeitado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" @click="dialogOpen = false">
            Cancelar
          </Button>
          <Button @click="handleSubmit">
            Salvar Proposta
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
