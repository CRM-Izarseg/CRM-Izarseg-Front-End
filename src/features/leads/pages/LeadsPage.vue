<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { PlusIcon } from '@heroicons/vue/24/outline'

const mockLeads = [
  { id: '1', name: 'Lucas Mendes', email: 'lucas.mendes@email.com', phone: '(11) 99887-7654', origin: 'Website', status: 'Novo' },
  { id: '2', name: 'Carla Freitas', email: 'carla.freitas@email.com', phone: '(21) 98776-6543', origin: 'Indicação', status: 'Em Contato' },
  { id: '3', name: 'Rodrigo Lima', email: 'rodrigo.lima@email.com', phone: '(19) 97665-5432', origin: 'Facebook', status: 'Qualificado' },
  { id: '4', name: 'Mariana Costa', email: 'mariana.costa@email.com', phone: '(11) 96554-4321', origin: 'Instagram', status: 'Novo' },
  { id: '5', name: 'Paulo Santos', email: 'paulo.santos@email.com', phone: '(21) 95443-3210', origin: 'Google Ads', status: 'Perdido' },
]
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-base">Leads</h1>
        <p class="text-sm text-gray-600 mt-1">Gerencie seus leads e oportunidades</p>
      </div>
      <button class="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90">
        <PlusIcon class="w-5 h-5" />
        <span>Novo Lead</span>
      </button>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telefone</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Origem</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="lead in mockLeads" :key="lead.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-base">{{ lead.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ lead.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ lead.phone }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ lead.origin }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  :class="[
                    'px-2.5 py-0.5 rounded-full text-xs font-medium',
                    lead.status === 'Novo' ? 'bg-green-100 text-green-800' :
                    lead.status === 'Em Contato' ? 'bg-blue-100 text-blue-800' :
                    lead.status === 'Qualificado' ? 'bg-purple-100 text-purple-800' :
                    'bg-red-100 text-red-800'
                  ]"
                >
                  {{ lead.status }}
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
