<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { ref } from 'vue'
import {
  ChartBarIcon,
  ChartPieIcon,
  DocumentChartBarIcon,
  BanknotesIcon,
  UsersIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { toast } from 'vue-sonner'

const generatingReport = ref<string | null>(null)

const reportTypes = [
  {
    id: 'portfolio',
    title: 'Carteira por Operadora',
    description: 'Análise completa da distribuição de apólices por seguradora',
    icon: ChartPieIcon,
    color: 'bg-muted border-info text-info',
  },
  {
    id: 'conversion',
    title: 'Taxa de Conversão',
    description: 'Acompanhe a conversão de leads em clientes',
    icon: ArrowTrendingUpIcon,
    color: 'bg-muted border-success text-success',
  },
  {
    id: 'default',
    title: 'Inadimplência',
    description: 'Relatório de pagamentos em atraso',
    icon: BanknotesIcon,
    color: 'bg-muted border-destructive text-destructive',
  },
  {
    id: 'production',
    title: 'Produção Mensal',
    description: 'Volume de vendas e comissões por mês',
    icon: ChartBarIcon,
    color: 'bg-muted border-primary text-primary',
  },
  {
    id: 'retention',
    title: 'Retenção de Clientes',
    description: 'Análise de renovações e cancelamentos',
    icon: UsersIcon,
    color: 'bg-muted border-warning text-warning',
  },
  {
    id: 'performance',
    title: 'Performance Geral',
    description: 'Dashboard executivo com principais métricas',
    icon: DocumentChartBarIcon,
    color: 'bg-muted border-border text-foreground',
  },
]

async function handleGenerateReport(reportId: string, reportTitle: string) {
  generatingReport.value = reportId
  toast.info(`Gerando relatório: ${reportTitle}...`)

  // Simula geração do relatório
  await new Promise(resolve => setTimeout(resolve, 2000))

  toast.success(`Relatório "${reportTitle}" gerado com sucesso!`)
  generatingReport.value = null
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Relatórios"
      description="Análises e insights do seu negócio"
      :show-action="false"
    />

    <!-- Grid de Relatórios -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card
        v-for="report in reportTypes"
        :key="report.id"
        class="hover:shadow-lg transition-shadow"
      >
        <CardContent class="p-6">
          <!-- Header com ícone -->
          <div class="flex items-start gap-4">
            <div :class="['p-3 rounded-lg border-2', report.color]">
              <component :is="report.icon" class="w-6 h-6" />
            </div>
            <div class="flex-1">
              <h3 class="font-semibold text-foreground mb-1">{{ report.title }}</h3>
              <p class="text-sm text-muted-foreground">{{ report.description }}</p>
            </div>
          </div>

          <!-- Action Button -->
          <div class="mt-6 pt-4 border-t border-border">
            <Button
              class="w-full"
              :disabled="generatingReport === report.id"
              @click="handleGenerateReport(report.id, report.title)"
            >
              {{ generatingReport === report.id ? 'Gerando...' : 'Gerar Relatório' }}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
