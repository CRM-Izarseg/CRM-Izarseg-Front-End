<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'

const activeTab = ref('users')

const tabs = [
  { id: 'users', label: 'Usuários' },
  { id: 'teams', label: 'Equipes' },
  { id: 'templates', label: 'Modelos de Mensagem' },
  { id: 'general', label: 'Configurações Gerais' },
]
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Configurações</h1>
      <p class="text-sm text-gray-600 mt-1">Gerencie as configurações do sistema</p>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div class="border-b border-gray-200">
        <nav class="flex -mb-px">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'px-6 py-3 text-sm font-medium border-b-2 transition-colors',
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
            ]"
          >
            {{ tab.label }}
          </button>
        </nav>
      </div>

      <div class="p-6">
        <div v-if="activeTab === 'users'" class="space-y-4">
          <h2 class="text-lg font-semibold text-base">Gerenciamento de Usuários</h2>
          <p class="text-sm text-gray-600">Configure permissões e acesso dos usuários ao sistema.</p>
          <div class="bg-gray-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600">Funcionalidade em desenvolvimento...</p>
          </div>
        </div>

        <div v-if="activeTab === 'teams'" class="space-y-4">
          <h2 class="text-lg font-semibold text-base">Equipes</h2>
          <p class="text-sm text-gray-600">Organize usuários em equipes e defina hierarquias.</p>
          <div class="bg-gray-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600">Funcionalidade em desenvolvimento...</p>
          </div>
        </div>

        <div v-if="activeTab === 'templates'" class="space-y-4">
          <h2 class="text-lg font-semibold text-base">Modelos de Mensagem</h2>
          <p class="text-sm text-gray-600">Crie e edite templates para comunicação com clientes.</p>
          <div class="bg-gray-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600">Funcionalidade em desenvolvimento...</p>
          </div>
        </div>

        <div v-if="activeTab === 'general'" class="space-y-4">
          <h2 class="text-lg font-semibold text-base">Configurações Gerais</h2>
          <p class="text-sm text-gray-600">Ajustes gerais do sistema e preferências.</p>

          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p class="font-medium text-base">Notificações por Email</p>
                <p class="text-sm text-gray-600">Receba alertas importantes por email</p>
              </div>
              <input type="checkbox" class="w-5 h-5 text-primary" checked />
            </div>

            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p class="font-medium text-base">Notificações Push</p>
                <p class="text-sm text-gray-600">Receba notificações em tempo real</p>
              </div>
              <input type="checkbox" class="w-5 h-5 text-primary" checked />
            </div>

            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p class="font-medium text-base">Modo Escuro</p>
                <p class="text-sm text-gray-600">Ativar tema escuro na interface</p>
              </div>
              <input type="checkbox" class="w-5 h-5 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
