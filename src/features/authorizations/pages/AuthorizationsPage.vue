<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockAuthorizations } from '@/lib/mocks'
import StatusBadge from '@/components/shared/StatusBadge.vue'
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Autorizações</h1>
      <p class="text-sm text-gray-600 mt-1">Acompanhe autorizações e reembolsos</p>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Protocolo</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seguradora</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="auth in mockAuthorizations" :key="auth.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-base">{{ auth.clientName }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-mono">{{ auth.protocol }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ auth.type === 'authorization' ? 'Autorização' : 'Reembolso' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ auth.insurer }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <StatusBadge
                  :status="
                    auth.status === 'approved' ? 'Aprovado' :
                    auth.status === 'analyzing' ? 'Em Análise' :
                    auth.status === 'sent' ? 'Enviado' :
                    'Negado'
                  "
                  :variant="
                    auth.status === 'approved' ? 'success' :
                    auth.status === 'denied' ? 'danger' :
                    auth.status === 'analyzing' ? 'warning' :
                    'info'
                  "
                />
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ new Date(auth.date).toLocaleDateString('pt-BR') }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-primary hover:underline">Ver</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
