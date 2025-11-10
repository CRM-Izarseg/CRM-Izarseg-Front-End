<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import { mockPolicies } from '@/lib/mocks'
import { PlusIcon, DocumentTextIcon, CalendarIcon, CurrencyDollarIcon } from '@heroicons/vue/24/outline'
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

const selectedProduct = ref('all')
const selectedInsurer = ref('all')
const dialogOpen = ref(false)

// Form data
const formData = ref({
  clientName: '',
  product: '',
  insurer: '',
  policyNumber: '',
  startDate: '',
  endDate: '',
  value: '',
  status: 'active',
})

function handleNewPolicy() {
  dialogOpen.value = true
}

function handleSubmit() {
  if (!formData.value.clientName || !formData.value.product || !formData.value.insurer) {
    toast.error('Preencha os campos obrigatórios')
    return
  }

  toast.success(`Apólice ${formData.value.policyNumber} criada com sucesso!`)
  dialogOpen.value = false

  // Reset form
  formData.value = {
    clientName: '',
    product: '',
    insurer: '',
    policyNumber: '',
    startDate: '',
    endDate: '',
    value: '',
    status: 'active',
  }
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info' {
  switch (status) {
    case 'active':
      return 'success'
    case 'expiring':
      return 'warning'
    case 'expired':
      return 'destructive'
    default:
      return 'secondary'
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'active':
      return 'Ativo'
    case 'expiring':
      return 'A Vencer'
    case 'expired':
      return 'Vencido'
    default:
      return status
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Apólices"
      description="Gerencie todas as apólices ativas"
      action-label="Nova Apólice"
      :action-icon="PlusIcon"
      @action="handleNewPolicy"
    />

    <!-- Filters -->
    <div class="flex gap-4 flex-wrap">
      <Select v-model="selectedProduct">
        <SelectTrigger class="w-[200px]">
          <SelectValue placeholder="Todos os Produtos" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os Produtos</SelectItem>
          <SelectItem value="auto">Seguro Auto</SelectItem>
          <SelectItem value="vida">Seguro de Vida</SelectItem>
          <SelectItem value="residencial">Seguro Residencial</SelectItem>
          <SelectItem value="saude">Plano de Saúde</SelectItem>
        </SelectContent>
      </Select>

      <Select v-model="selectedInsurer">
        <SelectTrigger class="w-[200px]">
          <SelectValue placeholder="Todas as Seguradoras" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas as Seguradoras</SelectItem>
          <SelectItem value="porto">Porto Seguro</SelectItem>
          <SelectItem value="bradesco">Bradesco</SelectItem>
          <SelectItem value="itau">Itaú</SelectItem>
          <SelectItem value="unimed">Unimed</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <!-- Table -->
    <div class="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Cliente</TableHead>
            <TableHead>Produto</TableHead>
            <TableHead>Seguradora</TableHead>
            <TableHead>Nº Apólice</TableHead>
            <TableHead>Vigência</TableHead>
            <TableHead>Valor</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="policy in mockPolicies" :key="policy.id">
            <TableCell class="font-medium">{{ policy.clientName }}</TableCell>
            <TableCell class="text-muted-foreground">{{ policy.product }}</TableCell>
            <TableCell class="text-muted-foreground">{{ policy.insurer }}</TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <DocumentTextIcon class="h-3 w-3" />
                <span class="font-mono">{{ policy.policyNumber }}</span>
              </div>
            </TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarIcon class="h-3 w-3" />
                <span>{{ new Date(policy.startDate).toLocaleDateString('pt-BR') }} - {{ new Date(policy.endDate).toLocaleDateString('pt-BR') }}</span>
              </div>
            </TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm font-medium">
                <CurrencyDollarIcon class="h-3 w-3 text-muted-foreground" />
                <span>{{ policy.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}</span>
              </div>
            </TableCell>
            <TableCell>
              <Badge :variant="getStatusVariant(policy.status)">
                {{ getStatusLabel(policy.status) }}
              </Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <!-- Dialog Nova Apólice -->
    <Dialog v-model:open="dialogOpen">
      <DialogContent class="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Nova Apólice</DialogTitle>
          <DialogDescription>
            Preencha as informações da nova apólice. Clique em salvar quando terminar.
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
            <Label for="policyNumber">Número da Apólice</Label>
            <Input
              id="policyNumber"
              v-model="formData.policyNumber"
              placeholder="AP-123456"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="grid gap-2">
              <Label for="startDate">Data Início</Label>
              <Input
                id="startDate"
                v-model="formData.startDate"
                type="date"
              />
            </div>

            <div class="grid gap-2">
              <Label for="endDate">Data Término</Label>
              <Input
                id="endDate"
                v-model="formData.endDate"
                type="date"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="grid gap-2">
              <Label for="value">Valor</Label>
              <Input
                id="value"
                v-model="formData.value"
                placeholder="R$ 1.200,00"
              />
            </div>

            <div class="grid gap-2">
              <Label for="status">Status</Label>
              <Select v-model="formData.status">
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="expiring">A Vencer</SelectItem>
                  <SelectItem value="expired">Vencido</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" @click="dialogOpen = false">
            Cancelar
          </Button>
          <Button @click="handleSubmit">
            Salvar Apólice
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
