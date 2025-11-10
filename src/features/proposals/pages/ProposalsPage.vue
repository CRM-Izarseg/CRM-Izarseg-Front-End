<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockProposals } from '@/lib/mocks'
import { PlusIcon } from '@heroicons/vue/24/outline'
import StatusBadge from '@/components/shared/StatusBadge.vue'
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-base">Propostas</h1>
        <p class="text-sm text-gray-600 mt-1">Gerencie suas propostas comerciais</p>
      </div>
      <button class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90">
        <PlusIcon class="w-5 h-5" />
        <span>Nova Proposta</span>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="proposal in mockProposals"
        :key="proposal.id"
        class="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-lg transition-shadow"
      >
        <div class="flex items-start justify-between mb-3">
          <div class="flex-1">
            <h3 class="font-semibold text-base">{{ proposal.clientName }}</h3>
            <p class="text-sm text-gray-600 mt-1">{{ proposal.product }}</p>
          </div>
          <StatusBadge
            :status="
              proposal.status === 'draft' ? 'Rascunho' :
              proposal.status === 'sent' ? 'Enviado' :
              proposal.status === 'approved' ? 'Aprovado' :
              'Rejeitado'
            "
            :variant="
              proposal.status === 'approved' ? 'success' :
              proposal.status === 'rejected' ? 'danger' :
              proposal.status === 'sent' ? 'warning' :
              'info'
            "
          />
        </div>

        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600">Seguradora:</span>
            <span class="font-medium text-base">{{ proposal.insurer }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Valor:</span>
            <span class="font-semibold text-primary">
              {{ proposal.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}
            </span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">Criado em:</span>
            <span class="text-gray-700">{{ new Date(proposal.createdAt).toLocaleDateString('pt-BR') }}</span>
          </div>
        </div>

        <div class="mt-4 pt-4 border-t border-gray-200 flex gap-2">
          <button class="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
            Ver Detalhes
          </button>
          <button class="flex-1 px-3 py-2 text-sm bg-primary text-white rounded-lg hover:bg-opacity-90">
            Editar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
