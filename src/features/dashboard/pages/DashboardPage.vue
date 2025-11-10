<!--
  @author professional.andrefranceschini@proton.me
-->
<script setup lang="ts">
import { mockDashboardKPI, mockRenewals } from '@/lib/mocks'
import { ArrowPathIcon, ExclamationTriangleIcon, ChatBubbleLeftRightIcon, DocumentTextIcon, ArrowTrendingUpIcon } from '@heroicons/vue/24/outline'
import PageHeader from '@/components/domain/PageHeader.vue'
import KpiCard from '@/components/domain/KpiCard.vue'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { toast } from 'vue-sonner'
import { VisXYContainer, VisLine, VisAxis, VisArea, VisGroupedBar } from '@unovis/vue'

const kpis = mockDashboardKPI
const urgentRenewals = mockRenewals.filter(r => ['7d', '1d', 'expired'].includes(r.status)).slice(0, 5)

// Dados do gráfico de evolução de renovações
const renewalsChartData = [
  { month: 'Jan', renovacoes: 45, meta: 50 },
  { month: 'Fev', renovacoes: 52, meta: 50 },
  { month: 'Mar', renovacoes: 48, meta: 50 },
  { month: 'Abr', renovacoes: 61, meta: 55 },
  { month: 'Mai', renovacoes: 55, meta: 55 },
  { month: 'Jun', renovacoes: 67, meta: 60 },
]

// Dados do gráfico de carteira por seguradora
const portfolioChartData = [
  { seguradora: 'Bradesco', apolices: 145 },
  { seguradora: 'Porto Seguro', apolices: 98 },
  { seguradora: 'SulAmérica', apolices: 87 },
  { seguradora: 'Allianz', apolices: 76 },
  { seguradora: 'Tokio Marine', apolices: 54 },
]

function handleRenewalClick(renewal: typeof urgentRenewals[0]) {
  toast.info(`Abrindo renovação de ${renewal.clientName}...`)
}

function handleAlertClick(type: string) {
  toast.info(`Abrindo ${type}...`)
}
</script>

<template>
  <div class="space-y-6">
    <PageHeader
      title="Dashboard"
      description="Visão geral das suas operações"
      :show-action="false"
    />

    <!-- KPIs Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <KpiCard
        title="Renovações 30d"
        :value="kpis.renewals30d"
        :icon="ArrowPathIcon"
        variant="warning"
        trend-value="+12%"
        description="vs. mês anterior"
      />

      <KpiCard
        title="Renovações 15d"
        :value="kpis.renewals15d"
        :icon="ArrowPathIcon"
        variant="warning"
        trend-value="+8%"
        description="vs. mês anterior"
      />

      <KpiCard
        title="Renovações 7d"
        :value="kpis.renewals7d"
        :icon="ExclamationTriangleIcon"
        variant="destructive"
        trend="down"
        trend-value="Atenção"
        description="Requer ação imediata"
      />

      <KpiCard
        title="Boletos Vencidos"
        :value="kpis.overdueInvoices"
        :icon="ExclamationTriangleIcon"
        variant="destructive"
        trend="down"
        trend-value="Crítico"
        description="Cobrança necessária"
      />
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Evolução de Renovações -->
      <Card>
        <CardHeader>
          <CardTitle>Evolução de Renovações</CardTitle>
          <CardDescription>Acompanhe o desempenho mensal vs meta</CardDescription>
        </CardHeader>
        <CardContent>
          <VisXYContainer :data="renewalsChartData" :height="300">
            <VisArea
              :x="(d: any) => d.month"
              :y="(d: any) => d.renovacoes"
              color="var(--vis-primary-color)"
              :opacity="0.2"
            />
            <VisLine
              :x="(d: any) => d.month"
              :y="(d: any) => d.renovacoes"
              color="var(--vis-primary-color)"
              :lineWidth="2"
            />
            <VisLine
              :x="(d: any) => d.month"
              :y="(d: any) => d.meta"
              color="hsl(var(--muted-foreground))"
              :lineWidth="2"
              :lineDashArray="[4, 4]"
            />
            <VisAxis type="x" :tickFormat="(d: any) => d" />
            <VisAxis type="y" :tickFormat="(d: number) => d.toString()" />
          </VisXYContainer>
          <div class="flex items-center justify-center gap-6 mt-4">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full" style="background: var(--vis-primary-color)"></div>
              <span class="text-sm text-muted-foreground">Renovações</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-0.5 bg-muted-foreground" style="width: 16px; border-top: 2px dashed hsl(var(--muted-foreground))"></div>
              <span class="text-sm text-muted-foreground">Meta</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Carteira por Seguradora -->
      <Card>
        <CardHeader>
          <CardTitle>Carteira por Seguradora</CardTitle>
          <CardDescription>Distribuição de apólices ativas</CardDescription>
        </CardHeader>
        <CardContent>
          <VisXYContainer :data="portfolioChartData" :height="300">
            <VisGroupedBar
              :x="(d: any) => d.seguradora"
              :y="(d: any) => d.apolices"
              :color="() => 'var(--vis-primary-color)'"
              :roundedCorners="4"
            />
            <VisAxis type="x" :tickFormat="(d: any) => d" />
            <VisAxis type="y" :tickFormat="(d: number) => d.toString()" />
          </VisXYContainer>
        </CardContent>
      </Card>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Renovações Urgentes -->
      <Card>
        <CardHeader>
          <CardTitle class="flex items-center justify-between">
            <span>Renovações Urgentes</span>
            <Badge variant="destructive">{{ urgentRenewals.length }}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent class="space-y-3">
          <button
            v-for="renewal in urgentRenewals"
            :key="renewal.id"
            @click="handleRenewalClick(renewal)"
            class="w-full flex items-center justify-between p-4 bg-muted hover:bg-accent rounded-lg transition-colors border border-border"
          >
            <div class="text-left">
              <p class="font-medium text-foreground">{{ renewal.clientName }}</p>
              <p class="text-sm text-muted-foreground">{{ renewal.product }} - {{ renewal.insurer }}</p>
            </div>
            <Badge
              :variant="
                renewal.status === 'expired' || renewal.status === '1d' ? 'destructive' : 'secondary'
              "
            >
              {{ renewal.daysToExpire > 0 ? `${renewal.daysToExpire}d` : 'Vencido' }}
            </Badge>
          </button>

          <Separator class="my-2" />

          <Button variant="outline" class="w-full" @click="toast.info('Abrindo todas as renovações...')">
            Ver todas as renovações
          </Button>
        </CardContent>
      </Card>

      <!-- Alertas Rápidos -->
      <Card>
        <CardHeader>
          <CardTitle>Alertas Rápidos</CardTitle>
        </CardHeader>
        <CardContent class="space-y-3">
          <button
            @click="handleAlertClick('mensagens')"
            class="w-full flex items-start gap-4 p-4 bg-muted hover:bg-accent rounded-lg transition-colors border border-border"
          >
            <div class="flex-shrink-0 mt-1">
              <ChatBubbleLeftRightIcon class="w-5 h-5 text-info" />
            </div>
            <div class="flex-1 text-left">
              <p class="font-medium text-foreground">{{ kpis.unreadMessages }} mensagens não lidas</p>
              <p class="text-sm text-muted-foreground">Responder o quanto antes</p>
            </div>
            <Badge variant="default" class="flex-shrink-0 bg-info text-info-foreground">{{ kpis.unreadMessages }}</Badge>
          </button>

          <button
            @click="handleAlertClick('documentos')"
            class="w-full flex items-start gap-4 p-4 bg-muted hover:bg-accent rounded-lg transition-colors border border-border"
          >
            <div class="flex-shrink-0 mt-1">
              <DocumentTextIcon class="w-5 h-5 text-warning" />
            </div>
            <div class="flex-1 text-left">
              <p class="font-medium text-foreground">{{ kpis.pendingDocuments }} documentos pendentes</p>
              <p class="text-sm text-muted-foreground">Revisar e aprovar</p>
            </div>
            <Badge variant="default" class="flex-shrink-0 bg-warning text-warning-foreground">{{ kpis.pendingDocuments }}</Badge>
          </button>

          <button
            @click="handleAlertClick('performance')"
            class="w-full flex items-start gap-4 p-4 bg-muted hover:bg-accent rounded-lg transition-colors border border-border"
          >
            <div class="flex-shrink-0 mt-1">
              <ArrowTrendingUpIcon class="w-5 h-5 text-success" />
            </div>
            <div class="flex-1 text-left">
              <p class="font-medium text-foreground">Performance do mês</p>
              <p class="text-sm text-muted-foreground">+15% comparado ao mês anterior</p>
            </div>
            <Badge variant="default" class="flex-shrink-0 bg-success text-success-foreground">Ótimo</Badge>
          </button>

          <Separator class="my-2" />

          <Button variant="outline" class="w-full" @click="toast.info('Abrindo relatório completo...')">
            Ver relatório completo
          </Button>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
