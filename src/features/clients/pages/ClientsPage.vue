<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockClients } from '@/lib/mocks'
import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-base">Clientes</h1>
        <p class="text-sm text-gray-600 mt-1">Gerencie sua base de clientes</p>
      </div>
      <button class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90">
        <PlusIcon class="w-5 h-5" />
        <span>Novo Cliente</span>
      </button>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 p-4">
      <div class="relative">
        <MagnifyingGlassIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar por nome, CPF, email..."
          class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telefone</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CPF</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tags</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="client in mockClients" :key="client.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-base">{{ client.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ client.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ client.phone }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ client.cpf }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex gap-1 flex-wrap">
                  <span
                    v-for="tag in client.tags"
                    :key="tag"
                    class="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full"
                  >
                    {{ tag }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  :class="[
                    'px-2.5 py-0.5 rounded-full text-xs font-medium',
                    client.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  ]"
                >
                  {{ client.status === 'active' ? 'Ativo' : 'Inativo' }}
                </span>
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
