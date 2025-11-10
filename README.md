# 🏥 CRM Izarseg

> Sistema CRM interno para **Izarseg** — Corretora de Seguros e Planos de Saúde

Sistema completo de gestão de relacionamento com clientes, focado em **comunicação**, **alertas de vencimento**, **renovações** e **gestão documental** para corretoras de seguros e planos de saúde.

[![Vue 3](https://img.shields.io/badge/Vue-3.4-4FC08D?logo=vue.js)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38BDF8?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Private-red)](LICENSE)

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Stack Tecnológica](#-stack-tecnológica)
- [Funcionalidades](#-funcionalidades)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação](#-instalação)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Design System](#-design-system)
- [Navegação](#-navegação)
- [Arquitetura](#-arquitetura)
- [Configuração de Desenvolvimento](#-configuração-de-desenvolvimento)
- [Roadmap](#-roadmap)
- [Autor](#-autor)

---

## 🎯 Visão Geral

O **CRM Izarseg** é uma solução moderna e completa para gestão de corretoras de seguros, com foco especial em:

- 🔄 **Renovações Automáticas**: Sistema inteligente de alertas por janela temporal (60d, 30d, 15d, 7d, 1d)
- 💬 **Comunicação Unificada**: Inbox centralizada (WhatsApp, E-mail, Telefone)
- 📄 **Gestão Documental**: Controle completo de documentos com validação de vencimento
- 🏥 **Autorizações de Saúde**: Acompanhamento de protocolos e reembolsos
- 💰 **Controle Financeiro**: Gestão de comissões e repasses

---

## 🚀 Stack Tecnológica

### Core Framework
- **[Vue 3](https://vuejs.org/)** (Composition API + `<script setup>`)
- **[TypeScript](https://www.typescriptlang.org/)** (strict mode)
- **[Vite](https://vitejs.dev/)** (build tool + dev server)

### Estilização e UI
- **[Tailwind CSS v4](https://tailwindcss.com/)** (utility-first)
- **[shadcn-vue](https://www.shadcn-vue.com/)** - Sistema de componentes
- **[Radix Vue](https://www.radix-vue.com/)** - Primitivos de acessibilidade
- **[Heroicons](https://heroicons.com/)** - Biblioteca completa de ícones

### State Management & Routing
- **[Vue Router 4](https://router.vuejs.org/)** - Navegação
- **[Pinia](https://pinia.vuejs.org/)** - Store global
- **[VueUse](https://vueuse.org/)** - Composables utilitários

### Data Fetching & HTTP
- **[Axios](https://axios-http.com/)** - Cliente HTTP
- **[TanStack Query](https://tanstack.com/query/latest/docs/framework/vue/overview)** (Vue Query) - Cache, sincronização e estados

### Autenticação
- **[Auth.js](https://authjs.dev/)** - Gestão de sessões e tokens

### Code Quality & Dev Tools
- **[ESLint](https://eslint.org/)** - Linting
- **[Prettier](https://prettier.io/)** - Formatação de código
- **[vite-plugin-checker](https://github.com/fi3ework/vite-plugin-checker)** - Type checking em dev

---

## ✨ Funcionalidades

### 📊 Dashboard
- KPIs em tempo real (renovações, boletos, mensagens, documentos)
- Lista prioritária de alertas
- Feed de atividades recentes
- Ações rápidas

### 🎯 Leads
- Gestão completa de leads
- Pipeline de conversão
- Filtros por origem, produto e responsável
- Histórico de interações

### 👥 Clientes
- **Cadastro completo** (PF/PJ) com validação de CPF/CNPJ
- **Visão 360°** do cliente com abas:
  - Visão Geral
  - Apólices/Planos
  - Conversas
  - Documentos
  - Autorizações/Reembolsos
  - Tarefas/Agenda
- Tags personalizadas (PME, VIP, Inadimplente, etc.)
- Busca global avançada

### 📋 Apólices/Planos
- Controle de apólices de seguros e planos de saúde
- Filtros avançados (produto, operadora, vigência)
- Status de pagamento em tempo real
- Gestão de dependentes

### 🔄 Renovações
- **Kanban por janela temporal**: 60d → 30d → 15d → 7d → 1d → Vencido
- Alertas automáticos configuráveis
- Sugestões de upgrade/migração
- Conversão automática em nova apólice

### 📄 Propostas/Cotações
- Geração e envio de propostas
- Status (Rascunho, Enviada, Aprovada, Recusada)
- Histórico de propostas por cliente
- Duplicação e templates

### 💬 Conversas (Inbox Unificada)
- WhatsApp, E-mail, SMS em um só lugar
- Contador de mensagens não lidas
- Composer com anexos
- Modelos de resposta rápida

### 📁 Documentos
- Upload com drag-and-drop
- Categorização automática
- Controle de validade
- Pré-visualização inline
- Alertas de documentos faltantes

### 🏥 Autorizações/Reembolsos (Saúde)
- Solicitação de autorizações
- Acompanhamento de protocolos
- Status em tempo real (Enviado, Em análise, Aprovado, Negado)
- Upload de guias e notas fiscais

### 💰 Financeiro/Comissões
- Controle de comissões por apólice
- Status de recebimento (Pago, Pendente, Vencido)
- Cálculo automático de repasses
- Exportação de relatórios (CSV, Excel)

### 📈 Relatórios
- Carteira por operadora/produto
- Taxa de conversão de propostas
- Inadimplência
- Renovações por período
- Sinistralidade (opcional)

### ⚙️ Configurações
- Gestão de usuários e perfis
- Equipes e responsáveis
- Modelos de mensagens
- Categorias de documentos
- Regras de lembrete
- Tags e campos personalizados

---

## 📁 Estrutura do Projeto

```
CRM-Izarseg/
├── .vscode/                    # Configurações do VSCode
├── public/                     # Arquivos estáticos
├── src/
│   ├── assets/                 # Recursos estáticos
│   │   └── styles/
│   │       └── main.css        # Entry point do Tailwind
│   ├── components/
│   │   ├── layout/             # Header, Sidebar, BottomNav
│   │   └── shared/             # StatusBadge, EmptyState
│   ├── features/               # Módulos por domínio (DDD light)
│   │   ├── dashboard/
│   │   ├── leads/
│   │   ├── clients/
│   │   ├── policies/
│   │   ├── renewals/
│   │   ├── proposals/
│   │   ├── conversations/
│   │   ├── documents/
│   │   ├── authorizations/
│   │   ├── financial/
│   │   ├── reports/
│   │   └── settings/
│   ├── lib/                    # Configurações e utilitários
│   │   ├── axios.ts
│   │   ├── queryClient.ts
│   │   ├── mocks.ts
│   │   └── utils.ts
│   ├── router/                 # Configuração de rotas
│   │   └── index.ts
│   ├── store/                  # Pinia stores
│   │   └── userStore.ts
│   ├── types/                  # Tipos TypeScript globais
│   │   └── index.ts
│   ├── App.vue
│   └── main.ts
├── .env.example
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── components.json             # Configuração shadcn-vue
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🛠️ Instalação

### Pré-requisitos
- **Node.js** >= 18.x
- **npm** >= 9.x (ou yarn/pnpm)

### Passos

```bash
# 1. Clone o repositório
git clone git@github.com-pessoal:franceschinii/CRM-Izarseg.git
cd CRM-Izarseg

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

O aplicativo estará disponível em: **http://localhost:5173**

---

## 📜 Scripts Disponíveis

```bash
# Desenvolvimento (com hot-reload)
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview

# Lint e fix de código
npm run lint

# Formatação de código
npm run format
```

---

## 🎨 Design System

### Paleta de Cores Izarseg

```css
--color-primary: #4D40D8    /* CTAs, links, destaques e realces */
--color-base: #383336        /* Textos escuros e elementos principais */
--color-surface: #FFFFFF     /* Fundos claros e textos invertidos */
```

### Princípios Visuais
- ✅ Minimalismo e alta legibilidade
- ✅ Alto contraste (WCAG AAA)
- ✅ Espaçamento generoso (Tailwind spacing scale)
- ✅ Tipografia clara e hierarquizada
- ✅ Ícones Heroicons (outline/solid)
- ✅ Microinterações suaves (transitions, hover states)

### Componentes Base
- **Botões**: Primary, Secondary, Text, Destructive
- **Badges**: Status coloridos dinâmicos
- **Cards**: Elevation suave, cantos arredondados
- **Tabelas**: Header fixo, zebra striping, responsivas
- **Modais**: Overlay escuro, animações fluidas
- **Toasts**: 4 variantes (success, error, warning, info)
- **Skeletons**: Loading states com shimmer

---

## 🧭 Navegação

### Header Fixo (Desktop/Mobile)
- 🔍 Busca global (clientes, apólices, propostas, documentos)
- ➕ Botão "Novo" (dropdown com ações rápidas)
- 🔔 Notificações (badge com contadores)
- 👤 Avatar do usuário (menu dropdown)

### Sidebar (Desktop ≥ 1024px)
```
📊 Início (Dashboard)
🎯 Leads
👥 Clientes
📋 Apólices/Planos
🔄 Renovações
📄 Propostas/Cotações
💬 Conversas
📁 Documentos
🏥 Autorizações/Reembolsos
💰 Financeiro/Comissões
📈 Relatórios
⚙️ Configurações
```

### Bottom Navigation (Mobile < 768px)
```
🏠 Início  |  👥 Clientes  |  🔄 Renovações  |  💬 Conversas  |  ⋯ Mais
```

**FAB "+"** flutuante para criação rápida

---

## 🏗️ Arquitetura

### Padrões de Código

#### Componentes
```vue
<script setup lang="ts">
/**
 * @file NomeDoComponente.vue
 * @description Breve descrição do componente
 * @author professional.andrefranceschini@proton.me
 */
import { ref, computed } from 'vue'
import type { PropType } from 'vue'

interface Props {
  title: string
  variant?: 'primary' | 'secondary'
}

const props = defineProps<Props>()

const isActive = ref(false)

const classes = computed(() => ({
  'active': isActive.value,
}))
</script>

<template>
  <div :class="classes">
    {{ title }}
  </div>
</template>
```

#### Nomenclatura
- **Componentes**: PascalCase (`ClientCard.vue`, `StatusBadge.vue`)
- **Composables**: camelCase com prefixo `use` (`useAuth.ts`, `useQuery.ts`)
- **Types/Interfaces**: PascalCase (`ClientData`, `PolicyStatus`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`, `MAX_FILE_SIZE`)

#### Commits (Conventional Commits - pt-BR)
```bash
feat: adiciona componente de busca global
fix: corrige filtro de renovações
chore: atualiza dependências
docs: adiciona documentação da API
refactor: reorganiza estrutura de stores
style: ajusta espaçamento no header
test: adiciona testes para ClientCard
```

---

## 🔧 Configuração de Desenvolvimento

### shadcn-vue

Para adicionar novos componentes do shadcn-vue:

```bash
npx shadcn-vue@latest add button
npx shadcn-vue@latest add card
npx shadcn-vue@latest add dialog
```

### ESLint & Prettier

O projeto já está configurado com ESLint e Prettier. Para verificar/corrigir:

```bash
# Lint e fix automático
npm run lint

# Formatação de código
npm run format
```

### Configuração do VSCode

Abra o workspace `CRM-Izarseg.code-workspace` para obter:
- Configurações otimizadas
- Extensions recomendadas
- Formatação automática ao salvar

---

## 🗺️ Roadmap

### ✅ MVP (Concluído)
- [x] Estrutura base do projeto
- [x] Sistema de autenticação mockada
- [x] Todas as 12 páginas principais
- [x] Layout responsivo completo
- [x] Dados mockados para desenvolvimento
- [x] Design system Izarseg

### 🚧 Em Desenvolvimento
- [ ] Integração com backend real
- [ ] Autenticação com Auth.js
- [ ] CRUD completo de clientes
- [ ] Sistema de notificações em tempo real
- [ ] Upload real de documentos

### 📅 Próximas Features
- [ ] Modo escuro
- [ ] PWA (instalável, offline-first)
- [ ] Notificações push (Web Push API)
- [ ] Integração com WhatsApp Business API
- [ ] OCR para extração de dados de documentos
- [ ] Dashboard de BI (gráficos avançados)
- [ ] Exportação de relatórios em PDF
- [ ] Gamificação (metas de renovação, rankings)
- [ ] Chatbot interno (FAQ, respostas rápidas)
- [ ] Integração com APIs de operadoras

---

## 👨‍💻 Autor

**André Franceschini**

- 📧 Email: professional.andrefranceschini@proton.me
- 🐙 GitHub: [@franceschinii](https://github.com/franceschinii)

---

## 📄 Licença

Este projeto é **privado** e de propriedade da **Izarseg**.

Todos os direitos reservados © 2025 Izarseg

---

<div align="center">

**Desenvolvido com** ❤️ **usando Vue 3 + TypeScript + Tailwind CSS**

</div>
