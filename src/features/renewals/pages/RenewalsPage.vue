<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { computed } from 'vue'
import { mockRenewals } from '@/lib/mocks'
import { CalendarIcon, UserIcon, BuildingOfficeIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { toast } from 'vue-sonner'

const columns = [
  { id: '60d', title: '60 dias', variant: 'default' as const },
  { id: '30d', title: '30 dias', variant: 'secondary' as const },
  { id: '15d', title: '15 dias', variant: 'secondary' as const },
  { id: '7d', title: '7 dias', variant: 'destructive' as const },
  { id: '1d', title: '1 dia', variant: 'destructive' as const },
  { id: 'expired', title: 'Vencidos', variant: 'destructive' as const },
]

const groupedRenewals = computed(() => {
  return columns.map(col => ({
    ...col,
    renewals: mockRenewals.filter(r => r.status === col.id)
  }))
})

function handleRenewalClick(renewal: typeof mockRenewals[0]) {
  toast.info(`Abrindo renovação de ${renewal.clientName}...`)
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Renovações"
      description="Acompanhe as renovações por janela temporal"
      :show-action="false"
    />

    <!-- Kanban Board -->
    <div class="grid grid-cols-1 lg:grid-cols-6 gap-4">
      <div v-for="column in groupedRenewals" :key="column.id" class="flex flex-col">
        <!-- Column Header -->
        <div class="p-3 bg-muted rounded-t-lg border-b-2 border-border text-center">
          <div class="flex items-center justify-center gap-2">
            <span class="font-semibold text-sm text-foreground">{{ column.title }}</span>
            <Badge :variant="column.variant" class="text-xs">
              {{ column.renewals.length }}
            </Badge>
          </div>
        </div>

        <!-- Column Content -->
        <ScrollArea class="bg-card border border-border rounded-b-lg min-h-[400px]">
          <div class="p-2 space-y-2">
            <Card
              v-for="renewal in column.renewals"
              :key="renewal.id"
              class="cursor-pointer hover:shadow-md transition-shadow"
              @click="handleRenewalClick(renewal)"
            >
              <CardContent class="p-3">
                <!-- Cliente -->
                <div class="flex items-start gap-2 mb-2">
                  <UserIcon class="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <p class="font-semibold text-sm text-foreground">{{ renewal.clientName }}</p>
                </div>

                <!-- Produto -->
                <p class="text-xs text-muted-foreground mb-1">{{ renewal.product }}</p>

                <!-- Seguradora -->
                <div class="flex items-center gap-2 mb-2">
                  <BuildingOfficeIcon class="h-3 w-3 text-muted-foreground" />
                  <p class="text-xs text-muted-foreground">{{ renewal.insurer }}</p>
                </div>

                <!-- Vencimento -->
                <div class="pt-2 border-t border-border">
                  <div class="flex items-center gap-2">
                    <CalendarIcon class="h-3 w-3 text-muted-foreground" />
                    <div>
                      <p class="text-xs text-muted-foreground">Vencimento:</p>
                      <p class="text-xs font-medium text-foreground">
                        {{ new Date(renewal.endDate).toLocaleDateString('pt-BR') }}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  </div>
</template>
