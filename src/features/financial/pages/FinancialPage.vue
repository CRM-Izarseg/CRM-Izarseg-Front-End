<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { computed } from 'vue'
import { mockCommissions } from '@/lib/mocks'
import { CurrencyDollarIcon, BanknotesIcon, CalendarIcon, DocumentTextIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import KpiCard from '@/components/domain/KpiCard.vue'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const totalCommissions = computed(() => {
  return mockCommissions.reduce((sum, commission) => sum + commission.value, 0)
})

const totalPaid = computed(() => {
  return mockCommissions.filter(c => c.status === 'paid').reduce((sum, c) => sum + c.value, 0)
})

const totalPending = computed(() => {
  return mockCommissions.filter(c => c.status === 'pending').reduce((sum, c) => sum + c.value, 0)
})

const totalOverdue = computed(() => {
  return mockCommissions.filter(c => c.status === 'overdue').reduce((sum, c) => sum + c.value, 0)
})

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'info' {
  switch (status) {
    case 'paid':
      return 'success'
    case 'pending':
      return 'warning'
    case 'overdue':
      return 'destructive'
    default:
      return 'secondary'
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'paid':
      return 'Pago'
    case 'pending':
      return 'Pendente'
    case 'overdue':
      return 'Vencido'
    default:
      return status
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Financeiro"
      description="Gerencie comissões e recebimentos"
      :show-action="false"
    />

    <!-- KPIs Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <KpiCard
        title="Total de Comissões"
        :value="totalCommissions.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })"
        :icon="BanknotesIcon"
        variant="default"
      />

      <KpiCard
        title="Recebido"
        :value="totalPaid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })"
        :icon="CurrencyDollarIcon"
        variant="success"
        trend="up"
        trend-value="+15%"
        description="vs. mês anterior"
      />

      <KpiCard
        title="A Receber"
        :value="totalPending.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })"
        :icon="CalendarIcon"
        variant="warning"
      />

      <KpiCard
        title="Vencido"
        :value="totalOverdue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })"
        :icon="ExclamationTriangleIcon"
        variant="destructive"
        trend="down"
        trend-value="Atenção"
        description="Cobrança necessária"
      />
    </div>

    <!-- Table -->
    <div class="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Apólice</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Seguradora</TableHead>
            <TableHead>Valor</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Vencimento</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="commission in mockCommissions" :key="commission.id">
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <DocumentTextIcon class="h-3 w-3" />
                <span class="font-mono">{{ commission.policyNumber }}</span>
              </div>
            </TableCell>
            <TableCell class="font-medium">{{ commission.clientName }}</TableCell>
            <TableCell class="text-muted-foreground">{{ commission.insurer }}</TableCell>
            <TableCell>
              <div class="flex items-center gap-2 font-semibold">
                <CurrencyDollarIcon class="h-4 w-4 text-primary" />
                <span class="text-primary">
                  {{ commission.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
                </span>
              </div>
            </TableCell>
            <TableCell>
              <Badge :variant="getStatusVariant(commission.status)">
                {{ getStatusLabel(commission.status) }}
              </Badge>
            </TableCell>
            <TableCell>
              <div class="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarIcon class="h-3 w-3" />
                <span>{{ new Date(commission.dueDate).toLocaleDateString('pt-BR') }}</span>
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </div>
</template>
