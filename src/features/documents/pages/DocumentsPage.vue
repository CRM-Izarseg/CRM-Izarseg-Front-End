<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockDocuments } from '@/lib/mocks'
import { PlusIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'
import StatusBadge from '@/components/shared/StatusBadge.vue'
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-base">Documentos</h1>
        <p class="text-sm text-gray-600 mt-1">Gerencie documentos dos clientes</p>
      </div>
      <button class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90">
        <PlusIcon class="w-5 h-5" />
        <span>Anexar Documento</span>
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <div
        v-for="document in mockDocuments"
        :key="document.id"
        class="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-shadow cursor-pointer"
      >
        <div class="flex items-start gap-3">
          <div class="bg-blue-100 p-3 rounded-lg">
            <DocumentTextIcon class="w-6 h-6 text-blue-600" />
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-sm text-base truncate">{{ document.name }}</h3>
            <p class="text-xs text-gray-600 mt-1">{{ document.type }}</p>
          </div>
        </div>

        <div class="mt-3 space-y-2 text-xs">
          <div>
            <p class="text-gray-600">Cliente:</p>
            <p class="font-medium text-base">{{ document.clientName }}</p>
          </div>
          <div>
            <p class="text-gray-600">Upload:</p>
            <p class="text-gray-700">{{ new Date(document.uploadDate).toLocaleDateString('pt-BR') }}</p>
          </div>
        </div>

        <div class="mt-3 pt-3 border-t border-gray-200">
          <StatusBadge
            :status="
              document.status === 'approved' ? 'Aprovado' :
              document.status === 'pending' ? 'Pendente' :
              'Expirado'
            "
            :variant="
              document.status === 'approved' ? 'success' :
              document.status === 'pending' ? 'warning' :
              'danger'
            "
          />
        </div>
      </div>
    </div>
  </div>
</template>
