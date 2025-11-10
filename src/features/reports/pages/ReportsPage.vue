<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import {
  ChartBarIcon,
  ChartPieIcon,
  DocumentChartBarIcon,
  BanknotesIcon,
  UsersIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/vue/24/outline'

const reportTypes = [
  {
    id: 'portfolio',
    title: 'Carteira por Operadora',
    description: 'Análise completa da distribuição de apólices por seguradora',
    icon: ChartPieIcon,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'conversion',
    title: 'Taxa de Conversão',
    description: 'Acompanhe a conversão de leads em clientes',
    icon: ArrowTrendingUpIcon,
    color: 'bg-green-100 text-green-600',
  },
  {
    id: 'default',
    title: 'Inadimplência',
    description: 'Relatório de pagamentos em atraso',
    icon: BanknotesIcon,
    color: 'bg-red-100 text-red-600',
  },
  {
    id: 'production',
    title: 'Produção Mensal',
    description: 'Volume de vendas e comissões por mês',
    icon: ChartBarIcon,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 'retention',
    title: 'Retenção de Clientes',
    description: 'Análise de renovações e cancelamentos',
    icon: UsersIcon,
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    id: 'performance',
    title: 'Performance Geral',
    description: 'Dashboard executivo com principais métricas',
    icon: DocumentChartBarIcon,
    color: 'bg-indigo-100 text-indigo-600',
  },
]
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Relatórios</h1>
      <p class="text-sm text-gray-600 mt-1">Análises e insights do seu negócio</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="report in reportTypes"
        :key="report.id"
        class="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer"
      >
        <div class="flex items-start gap-4">
          <div :class="['p-3 rounded-lg', report.color]">
            <component :is="report.icon" class="w-6 h-6" />
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-base mb-1">{{ report.title }}</h3>
            <p class="text-sm text-gray-600">{{ report.description }}</p>
          </div>
        </div>

        <div class="mt-6 pt-4 border-t border-gray-200">
          <button class="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 text-sm font-medium">
            Gerar Relatório
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
