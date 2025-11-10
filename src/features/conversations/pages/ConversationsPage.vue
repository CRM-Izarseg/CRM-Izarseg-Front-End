<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockConversations } from '@/lib/mocks'
import { ChatBubbleLeftRightIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-base">Conversas</h1>
      <p class="text-sm text-gray-600 mt-1">Centralize todas as conversas com seus clientes</p>
    </div>

    <div class="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
      <div
        v-for="conversation in mockConversations"
        :key="conversation.id"
        class="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
      >
        <div class="flex items-start gap-4">
          <div
            :class="[
              'w-10 h-10 rounded-full flex items-center justify-center',
              conversation.channel === 'whatsapp' ? 'bg-green-100' :
              conversation.channel === 'email' ? 'bg-blue-100' :
              'bg-purple-100'
            ]"
          >
            <ChatBubbleLeftRightIcon
              v-if="conversation.channel === 'whatsapp'"
              :class="['w-5 h-5', 'text-green-600']"
            />
            <EnvelopeIcon
              v-else-if="conversation.channel === 'email'"
              :class="['w-5 h-5', 'text-blue-600']"
            />
            <PhoneIcon
              v-else
              :class="['w-5 h-5', 'text-purple-600']"
            />
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between mb-1">
              <h3 class="font-semibold text-base">{{ conversation.clientName }}</h3>
              <span class="text-xs text-gray-500">{{ conversation.lastMessageDate }}</span>
            </div>

            <p class="text-sm text-gray-600 truncate">{{ conversation.lastMessage }}</p>

            <div class="flex items-center gap-2 mt-2">
              <span
                :class="[
                  'text-xs px-2 py-0.5 rounded-full',
                  conversation.channel === 'whatsapp' ? 'bg-green-100 text-green-800' :
                  conversation.channel === 'email' ? 'bg-blue-100 text-blue-800' :
                  'bg-purple-100 text-purple-800'
                ]"
              >
                {{ conversation.channel === 'whatsapp' ? 'WhatsApp' : conversation.channel === 'email' ? 'Email' : 'Telefone' }}
              </span>

              <span
                v-if="conversation.unread > 0"
                class="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold"
              >
                {{ conversation.unread }} não lida{{ conversation.unread > 1 ? 's' : '' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
