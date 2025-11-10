<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { MagnifyingGlassIcon, BellIcon, PlusIcon } from '@heroicons/vue/24/outline'
import { useUserStore } from '@/store/userStore'

const userStore = useUserStore()
</script>

<template>
  <header class="bg-white border-b border-gray-200 h-16 flex items-center px-4 lg:px-6 fixed top-0 left-0 right-0 z-40">
    <div class="flex items-center flex-1 gap-4">
      <div class="font-bold text-xl text-primary">Izarseg</div>

      <div class="hidden md:flex items-center flex-1 max-w-md">
        <div class="relative w-full">
          <MagnifyingGlassIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar clientes, apólices..."
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <button class="hidden lg:flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90">
        <PlusIcon class="w-5 h-5" />
        <span>Novo</span>
      </button>

      <button class="relative p-2 rounded-lg hover:bg-gray-100">
        <BellIcon class="w-6 h-6 text-gray-700" />
        <span class="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">5</span>
      </button>

      <img :src="userStore.user.avatar" alt="User" class="w-9 h-9 rounded-full" />
    </div>
  </header>
</template>
