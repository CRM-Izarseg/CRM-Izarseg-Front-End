<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockConversations } from '@/lib/mocks'
import { ChatBubbleLeftRightIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'vue-sonner'

function handleConversationClick(clientName: string) {
  toast.info(`Abrindo conversa com ${clientName}...`)
}

function getAvatarClasses(channel: string) {
  switch (channel) {
    case 'whatsapp':
      return 'bg-success/10 text-success border-2 border-success/20'
    case 'email':
      return 'bg-info/10 text-info border-2 border-info/20'
    default:
      return 'bg-primary/10 text-primary border-2 border-primary/20'
  }
}

function getChannelIcon(channel: string) {
  switch (channel) {
    case 'whatsapp':
      return ChatBubbleLeftRightIcon
    case 'email':
      return EnvelopeIcon
    default:
      return PhoneIcon
  }
}

function getChannelLabel(channel: string) {
  switch (channel) {
    case 'whatsapp':
      return 'WhatsApp'
    case 'email':
      return 'Email'
    default:
      return 'Telefone'
  }
}

function getChannelBadgeVariant(channel: string): 'default' | 'secondary' | 'success' | 'info' {
  switch (channel) {
    case 'whatsapp':
      return 'success'
    case 'email':
      return 'info'
    default:
      return 'default'
  }
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Conversas"
      description="Centralize todas as conversas com seus clientes"
      :show-action="false"
    />

    <!-- Lista de Conversas -->
    <Card>
      <CardContent class="p-0 divide-y divide-border">
        <div
          v-for="conversation in mockConversations"
          :key="conversation.id"
          class="p-4 hover:bg-accent cursor-pointer transition-colors"
          @click="handleConversationClick(conversation.clientName)"
        >
          <div class="flex items-start gap-4">
            <!-- Avatar com ícone do canal -->
            <Avatar class="w-12 h-12">
              <AvatarFallback :class="getAvatarClasses(conversation.channel)">
                <component :is="getChannelIcon(conversation.channel)" class="w-6 h-6" />
              </AvatarFallback>
            </Avatar>

            <!-- Conteúdo -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between mb-1">
                <h3 class="font-semibold text-foreground">{{ conversation.clientName }}</h3>
                <span class="text-xs text-muted-foreground">{{ conversation.lastMessageDate }}</span>
              </div>

              <p class="text-sm text-muted-foreground truncate">{{ conversation.lastMessage }}</p>

              <!-- Tags -->
              <div class="flex items-center gap-2 mt-2">
                <Badge :variant="getChannelBadgeVariant(conversation.channel)" class="text-xs">
                  {{ getChannelLabel(conversation.channel) }}
                </Badge>

                <Badge
                  v-if="conversation.unread > 0"
                  variant="destructive"
                  class="text-xs"
                >
                  {{ conversation.unread }} não lida{{ conversation.unread > 1 ? 's' : '' }}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
