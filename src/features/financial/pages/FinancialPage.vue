<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockCommissions } from '@/lib/mocks'
import { computed } from 'vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'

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
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Financeiro</h1>
      <p class="text-sm text-gray-600 mt-1">Gerencie comissões e recebimentos</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <p class="text-sm text-gray-600">Total de Comissões</p>
        <p class="text-2xl font-bold text-base mt-2">
          {{ totalCommissions.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
        </p>
      </div>

      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <p class="text-sm text-gray-600">Recebido</p>
        <p class="text-2xl font-bold text-green-600 mt-2">
          {{ totalPaid.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
        </p>
      </div>

      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <p class="text-sm text-gray-600">A Receber</p>
        <p class="text-2xl font-bold text-yellow-600 mt-2">
          {{ totalPending.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
        </p>
      </div>

      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <p class="text-sm text-gray-600">Vencido</p>
        <p class="text-2xl font-bold text-red-600 mt-2">
          {{ totalOverdue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
        </p>
      </div>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Apólice</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seguradora</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vencimento</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="commission in mockCommissions" :key="commission.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">{{ commission.policyNumber }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-base">{{ commission.clientName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ commission.insurer }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-primary">
                {{ commission.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <StatusBadge
                  :status="
                    commission.status === 'paid' ? 'Pago' :
                    commission.status === 'pending' ? 'Pendente' :
                    'Vencido'
                  "
                  :variant="
                    commission.status === 'paid' ? 'success' :
                    commission.status === 'pending' ? 'warning' :
                    'danger'
                  "
                />
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ new Date(commission.dueDate).toLocaleDateString('pt-BR') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
