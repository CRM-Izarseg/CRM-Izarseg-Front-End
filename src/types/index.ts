/**
 * @author professional.andrefranceschini@proton.me
 */
export interface Client {
  id: string
  name: string
  email: string
  phone: string
  cpf: string
  status: 'active' | 'inactive'
  tags: string[]
}

export interface Policy {
  id: string
  clientId: string
  clientName: string
  product: string
  insurer: string
  policyNumber: string
  startDate: string
  endDate: string
  value: number
  status: 'active' | 'expiring' | 'expired'
}

export interface Renewal {
  id: string
  clientId: string
  clientName: string
  policyId: string
  product: string
  insurer: string
  endDate: string
  daysToExpire: number
  status: '60d' | '30d' | '15d' | '7d' | '1d' | 'expired'
}

export interface Proposal {
  id: string
  clientName: string
  product: string
  insurer: string
  value: number
  status: 'draft' | 'sent' | 'approved' | 'rejected'
  createdAt: string
}

export interface Conversation {
  id: string
  clientName: string
  channel: 'whatsapp' | 'email' | 'phone'
  lastMessage: string
  lastMessageDate: string
  unread: number
}

export interface Document {
  id: string
  clientName: string
  type: string
  name: string
  uploadDate: string
  status: 'pending' | 'approved' | 'expired'
}

export interface Authorization {
  id: string
  clientName: string
  insurer: string
  protocol: string
  type: 'authorization' | 'reimbursement'
  status: 'sent' | 'analyzing' | 'approved' | 'denied'
  date: string
}

export interface Commission {
  id: string
  policyNumber: string
  clientName: string
  insurer: string
  value: number
  status: 'paid' | 'pending' | 'overdue'
  dueDate: string
}

export interface DashboardKPI {
  renewals30d: number
  renewals15d: number
  renewals7d: number
  renewals1d: number
  overdueInvoices: number
  unreadMessages: number
  pendingDocuments: number
}
