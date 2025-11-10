<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockPolicies } from '@/lib/mocks'
import { ref } from 'vue'
import StatusBadge from '@/components/shared/StatusBadge.vue'

const selectedProduct = ref('all')
const selectedInsurer = ref('all')
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Apólices</h1>
      <p class="text-sm text-gray-600 mt-1">Gerencie todas as apólices ativas</p>
    </div>

    <div class="flex gap-4 flex-wrap">
      <select v-model="selectedProduct" class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
        <option value="all">Todos os Produtos</option>
        <option value="auto">Seguro Auto</option>
        <option value="vida">Seguro de Vida</option>
        <option value="residencial">Seguro Residencial</option>
        <option value="saude">Plano de Saúde</option>
      </select>

      <select v-model="selectedInsurer" class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
        <option value="all">Todas as Seguradoras</option>
        <option value="porto">Porto Seguro</option>
        <option value="bradesco">Bradesco</option>
        <option value="itau">Itaú</option>
        <option value="unimed">Unimed</option>
      </select>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produto</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seguradora</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nº Apólice</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vigência</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="policy in mockPolicies" :key="policy.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-base">{{ policy.clientName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ policy.product }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ policy.insurer }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ policy.policyNumber }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ new Date(policy.startDate).toLocaleDateString('pt-BR') }} - {{ new Date(policy.endDate).toLocaleDateString('pt-BR') }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ policy.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <StatusBadge
                  :status="policy.status === 'active' ? 'Ativo' : policy.status === 'expiring' ? 'A Vencer' : 'Vencido'"
                  :variant="policy.status === 'active' ? 'success' : policy.status === 'expiring' ? 'warning' : 'danger'"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
