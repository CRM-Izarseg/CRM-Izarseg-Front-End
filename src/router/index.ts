/**
 * @author professional.andrefranceschini@proton.me
 */
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', component: () => import('@/features/dashboard/pages/DashboardPage.vue') },
  { path: '/leads', component: () => import('@/features/leads/pages/LeadsPage.vue') },
  { path: '/clientes', component: () => import('@/features/clients/pages/ClientsPage.vue') },
  { path: '/apolices', component: () => import('@/features/policies/pages/PoliciesPage.vue') },
  { path: '/renovacoes', component: () => import('@/features/renewals/pages/RenewalsPage.vue') },
  { path: '/propostas', component: () => import('@/features/proposals/pages/ProposalsPage.vue') },
  { path: '/conversas', component: () => import('@/features/conversations/pages/ConversationsPage.vue') },
  { path: '/documentos', component: () => import('@/features/documents/pages/DocumentsPage.vue') },
  { path: '/autorizacoes', component: () => import('@/features/authorizations/pages/AuthorizationsPage.vue') },
  { path: '/financeiro', component: () => import('@/features/financial/pages/FinancialPage.vue') },
  { path: '/relatorios', component: () => import('@/features/reports/pages/ReportsPage.vue') },
  { path: '/configuracoes', component: () => import('@/features/settings/pages/SettingsPage.vue') },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
