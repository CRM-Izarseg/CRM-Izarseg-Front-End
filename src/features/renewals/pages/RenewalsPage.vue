<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockRenewals } from '@/lib/mocks'
import { computed } from 'vue'

const columns = [
  { id: '60d', title: '60 dias', color: 'bg-blue-100 border-blue-300' },
  { id: '30d', title: '30 dias', color: 'bg-yellow-100 border-yellow-300' },
  { id: '15d', title: '15 dias', color: 'bg-orange-100 border-orange-300' },
  { id: '7d', title: '7 dias', color: 'bg-red-100 border-red-300' },
  { id: '1d', title: '1 dia', color: 'bg-red-200 border-red-400' },
  { id: 'expired', title: 'Vencidos', color: 'bg-gray-100 border-gray-300' },
]

const groupedRenewals = computed(() => {
  return columns.map(col => ({
    ...col,
    renewals: mockRenewals.filter(r => r.status === col.id)
  }))
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Renovações</h1>
      <p class="text-sm text-gray-600 mt-1">Acompanhe as renovações por janela temporal</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-6 gap-4">
      <div v-for="column in groupedRenewals" :key="column.id" class="flex flex-col">
        <div :class="['rounded-t-lg p-3 border-b-2 text-center font-semibold text-sm', column.color]">
          {{ column.title }} ({{ column.renewals.length }})
        </div>
        <div class="bg-white border border-gray-200 rounded-b-lg min-h-[400px] p-2 space-y-2">
          <div
            v-for="renewal in column.renewals"
            :key="renewal.id"
            class="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          >
            <p class="font-semibold text-sm text-base">{{ renewal.clientName }}</p>
            <p class="text-xs text-gray-600 mt-1">{{ renewal.product }}</p>
            <p class="text-xs text-gray-500">{{ renewal.insurer }}</p>
            <div class="mt-2 pt-2 border-t border-gray-200">
              <p class="text-xs text-gray-500">Vencimento:</p>
              <p class="text-xs font-medium text-gray-700">{{ new Date(renewal.endDate).toLocaleDateString('pt-BR') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
