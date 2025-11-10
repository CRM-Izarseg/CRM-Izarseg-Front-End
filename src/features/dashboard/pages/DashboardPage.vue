<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockDashboardKPI, mockRenewals } from '@/lib/mocks'
import { ArrowPathIcon, ExclamationTriangleIcon, ChatBubbleLeftRightIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'

const kpis = mockDashboardKPI
const urgentRenewals = mockRenewals.filter(r => ['7d', '1d', 'expired'].includes(r.status)).slice(0, 5)
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Dashboard</h1>
      <p class="text-sm text-gray-600 mt-1">Visão geral das suas operações</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Renovações 30d</p>
            <p class="text-3xl font-bold text-base mt-2">{{ kpis.renewals30d }}</p>
          </div>
          <div class="bg-yellow-100 p-3 rounded-lg">
            <ArrowPathIcon class="w-6 h-6 text-yellow-600" />
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Renovações 15d</p>
            <p class="text-3xl font-bold text-base mt-2">{{ kpis.renewals15d }}</p>
          </div>
          <div class="bg-orange-100 p-3 rounded-lg">
            <ArrowPathIcon class="w-6 h-6 text-orange-600" />
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Renovações 7d</p>
            <p class="text-3xl font-bold text-base mt-2">{{ kpis.renewals7d }}</p>
          </div>
          <div class="bg-red-100 p-3 rounded-lg">
            <ExclamationTriangleIcon class="w-6 h-6 text-red-600" />
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Boletos Vencidos</p>
            <p class="text-3xl font-bold text-base mt-2">{{ kpis.overdueInvoices }}</p>
          </div>
          <div class="bg-red-100 p-3 rounded-lg">
            <ExclamationTriangleIcon class="w-6 h-6 text-red-600" />
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <h2 class="text-lg font-semibold text-base mb-4">Renovações Urgentes</h2>
        <div class="space-y-3">
          <div v-for="renewal in urgentRenewals" :key="renewal.id" class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p class="font-medium text-base">{{ renewal.clientName }}</p>
              <p class="text-sm text-gray-600">{{ renewal.product }} - {{ renewal.insurer }}</p>
            </div>
            <span
              :class="[
                'px-3 py-1 rounded-full text-xs font-semibold',
                renewal.status === 'expired' ? 'bg-red-100 text-red-800' :
                renewal.status === '1d' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              ]"
            >
              {{ renewal.daysToExpire > 0 ? `${renewal.daysToExpire}d` : 'Vencido' }}
            </span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg border border-gray-200 p-5">
        <h2 class="text-lg font-semibold text-base mb-4">Alertas Rápidos</h2>
        <div class="space-y-3">
          <div class="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
            <ChatBubbleLeftRightIcon class="w-5 h-5 text-blue-600" />
            <div>
              <p class="font-medium text-base">{{ kpis.unreadMessages }} mensagens não lidas</p>
              <p class="text-sm text-gray-600">Responder o quanto antes</p>
            </div>
          </div>

          <div class="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
            <DocumentTextIcon class="w-5 h-5 text-yellow-600" />
            <div>
              <p class="font-medium text-base">{{ kpis.pendingDocuments }} documentos pendentes</p>
              <p class="text-sm text-gray-600">Revisar e aprovar</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
